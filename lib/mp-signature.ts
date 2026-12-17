import { createHmac, timingSafeEqual } from "node:crypto";

interface MPManifestInput {
  signature: string | null;
  requestId: string | null;
  dataId: string | null;
  secret: string;
}

/** Mercado Pago signs the manifest, not the raw JSON body. */
export function verifyMPManifest({ signature, requestId, dataId, secret }: MPManifestInput): boolean {
  if (!signature || !secret) return false;
  const fields = signature.split(",").map(part => part.trim());
  const timestamps = fields.filter(part => part.startsWith("ts="));
  const hashes = fields.filter(part => part.startsWith("v1="));
  if (timestamps.length !== 1 || hashes.length !== 1) return false;
  const ts = timestamps[0].slice(3);
  const v1 = hashes[0].slice(3);
  if (!/^\d+$/.test(ts) || !/^[a-fA-F0-9]{64}$/.test(v1)) return false;
  const manifest = (dataId ? `id:${dataId.toLowerCase()};` : "") +
    (requestId ? `request-id:${requestId};` : "") + `ts:${ts};`;
  const expected = createHmac("sha256", secret).update(manifest).digest();
  return timingSafeEqual(expected, Buffer.from(v1, "hex"));
}
