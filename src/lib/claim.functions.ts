import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const deviceSchema = z.object({
  deviceType: z.string().trim().min(1).max(60),
  deviceModel: z.string().trim().min(1, "Device model is required").max(120),
  serialNumber: z.string().trim().max(120).optional().default(""),
  purchaseYear: z.string().trim().max(10).optional().default(""),
  proofPath: z.string().trim().max(300).optional().default(""),
});

const claimSchema = z.object({
  claimType: z.enum(["standard", "documented", "family"]),
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("A valid email is required").max(255),
  age: z.coerce.number().int().min(18, "You must be at least 18").max(120).optional(),
  phone: z.string().trim().max(40).optional().default(""),
  addressLine1: z.string().trim().max(200).optional().default(""),
  addressLine2: z.string().trim().max(200).optional().default(""),
  city: z.string().trim().max(120).optional().default(""),
  state: z.string().trim().max(120).optional().default(""),
  postalCode: z.string().trim().max(20).optional().default(""),
  country: z.string().trim().max(120).optional().default("United States"),
  devices: z.array(deviceSchema).min(1, "At least one device is required").max(6, "You can file for up to 6 devices"),
});

const TIER_AMOUNTS: Record<string, number> = {
  standard: 1980,
  documented: 12980,
  family: 20980,
};

function generateClaimNumber(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000000 + Math.random() * 899999999);
  return `AIS-${year}-${rand}`;
}

export const submitClaim = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => claimSchema.parse(data))
  .handler(async ({ data }) => {
    // Any claim covering more than one device — or a Documented claim —
    // must include proof of ownership for every device.
    const proofRequired = data.claimType === "documented" || data.devices.length > 1;
    if (proofRequired) {
      const missing = data.devices.some((d) => !d.proofPath);
      if (missing) {
        throw new Error(
          "Proof of ownership is required for every device when filing for more than one device.",
        );
      }
    }

    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );

    const amount = TIER_AMOUNTS[data.claimType] * data.devices.length;
    let claimNumber = generateClaimNumber();

    // Retry a couple of times in the unlikely event of a claim number collision.
    let inserted: { id: string; claim_number: string } | null = null;
    for (let attempt = 0; attempt < 3 && !inserted; attempt++) {
      const { data: claimRow, error } = await supabaseAdmin
        .from("claims")
        .insert({
          claim_number: claimNumber,
          claim_type: data.claimType,
          amount,
          full_name: data.fullName,
          email: data.email,
          age: data.age ?? null,
          phone: data.phone || null,
          address_line1: data.addressLine1 || null,
          address_line2: data.addressLine2 || null,
          city: data.city || null,
          state: data.state || null,
          postal_code: data.postalCode || null,
          country: data.country || "United States",
        })
        .select("id, claim_number")
        .single();

      if (error) {
        if (error.code === "23505") {
          claimNumber = generateClaimNumber();
          continue;
        }
        console.error("Claim insert failed:", error);
        throw new Error("We could not save your claim. Please try again.");
      }
      inserted = claimRow;
    }

    if (!inserted) {
      throw new Error("We could not save your claim. Please try again.");
    }

    const deviceRows = data.devices.map((d) => ({
      claim_id: inserted!.id,
      device_type: d.deviceType,
      device_model: d.deviceModel,
      serial_number: d.serialNumber || null,
      purchase_year: d.purchaseYear || null,
      proof_path: d.proofPath || null,
    }));

    const { error: deviceError } = await supabaseAdmin
      .from("claim_devices")
      .insert(deviceRows);

    if (deviceError) {
      console.error("Device insert failed:", deviceError);
      throw new Error("We could not save your devices. Please try again.");
    }

    return {
      claimNumber: inserted.claim_number,
      amount,
      deviceCount: data.devices.length,
      email: data.email,
    };
  });
