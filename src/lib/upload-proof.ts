import { supabase } from "@/integrations/supabase/client";

export interface ProofUploadResult {
  path: string;
}

/**
 * Uploads a proof-of-ownership file to the private claim-proofs bucket.
 * Files are organized in a random folder so paths are unguessable.
 */
export async function uploadProof(file: File): Promise<ProofUploadResult> {
  const ext = file.name.split(".").pop()?.toLowerCase() || "dat";
  const folder =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const path = `${folder}/${Date.now()}.${ext}`;

  const { error } = await supabase.storage
    .from("claim-proofs")
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type || undefined,
    });

  if (error) {
    throw new Error(error.message || "Upload failed. Please try again.");
  }

  return { path };
}
