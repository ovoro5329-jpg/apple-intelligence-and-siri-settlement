import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createHash, timingSafeEqual } from "node:crypto";

const passwordSchema = z.object({
  password: z.string().min(1).max(200),
});

// Timing-safe comparison of the submitted password against the stored one.
function passwordMatches(input: string, expected: string): boolean {
  const a = createHash("sha256").update(input, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b);
}

export interface AdminDevice {
  id: string;
  deviceType: string;
  deviceModel: string;
  serialNumber: string | null;
  purchaseYear: string | null;
  proofUrl: string | null;
}

export interface AdminClaim {
  id: string;
  claimNumber: string;
  claimType: string;
  amount: number;
  fullName: string;
  email: string;
  age: number | null;
  phone: string | null;
  addressLine1: string | null;
  addressLine2: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string;
  status: string;
  createdAt: string;
  devices: AdminDevice[];
}

/**
 * Password-protected admin folder. Returns every claimant's full record —
 * claim number, contact details, age, address, and all registered devices
 * (with signed download links for proof files) — sorted newest first.
 */
export const getAdminClaims = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => passwordSchema.parse(data))
  .handler(async ({ data }) => {
    const expected = process.env.ADMIN_PASSWORD;
    if (!expected) {
      throw new Error("The admin folder is not configured.");
    }
    if (!passwordMatches(data.password, expected)) {
      throw new Error("Incorrect password.");
    }

    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );

    const { data: claims, error } = await supabaseAdmin
      .from("claims")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Admin claims fetch failed:", error);
      throw new Error("Could not load claims. Please try again.");
    }

    const claimIds = (claims ?? []).map((c) => c.id);
    const { data: devices, error: deviceError } = claimIds.length
      ? await supabaseAdmin
          .from("claim_devices")
          .select("*")
          .in("claim_id", claimIds)
      : { data: [], error: null };

    if (deviceError) {
      console.error("Admin devices fetch failed:", deviceError);
      throw new Error("Could not load devices. Please try again.");
    }

    // Generate short-lived signed URLs for every proof file.
    const devicesByClaim = new Map<string, AdminDevice[]>();
    for (const d of devices ?? []) {
      let proofUrl: string | null = null;
      if (d.proof_path) {
        const { data: signed } = await supabaseAdmin.storage
          .from("claim-proofs")
          .createSignedUrl(d.proof_path, 60 * 60);
        proofUrl = signed?.signedUrl ?? null;
      }
      const list = devicesByClaim.get(d.claim_id) ?? [];
      list.push({
        id: d.id,
        deviceType: d.device_type,
        deviceModel: d.device_model,
        serialNumber: d.serial_number,
        purchaseYear: d.purchase_year,
        proofUrl,
      });
      devicesByClaim.set(d.claim_id, list);
    }

    const result: AdminClaim[] = (claims ?? []).map((c) => ({
      id: c.id,
      claimNumber: c.claim_number,
      claimType: c.claim_type,
      amount: c.amount,
      fullName: c.full_name,
      email: c.email,
      age: c.age,
      phone: c.phone,
      addressLine1: c.address_line1,
      addressLine2: c.address_line2,
      city: c.city,
      state: c.state,
      postalCode: c.postal_code,
      country: c.country,
      status: c.status,
      createdAt: c.created_at,
      devices: devicesByClaim.get(c.id) ?? [],
    }));

    return { claims: result };
  });
