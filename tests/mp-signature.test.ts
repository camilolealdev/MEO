import { describe, expect, it } from "vitest";
import { createHmac } from "node:crypto";
import { verifyMPManifest } from "@/lib/mp-signature";

const secret = "test-secret";
const ts = "1742505638683";
const requestId = "request-123";
const dataId = "AbC123";
const v1 = createHmac("sha256", secret).update(`id:abc123;request-id:${requestId};ts:${ts};`).digest("hex");
const input = { secret, requestId, dataId, signature: `ts=${ts},v1=${v1}` };

describe("Mercado Pago signed manifest", () => {
  it("accepts a valid signature", () => expect(verifyMPManifest(input)).toBe(true));
  it("rejects another resource", () => expect(verifyMPManifest({ ...input, dataId: "other" })).toBe(false));
  it("rejects another request", () => expect(verifyMPManifest({ ...input, requestId: "other" })).toBe(false));
  it("rejects malformed or missing signatures", () => {
    expect(verifyMPManifest({ ...input, signature: "ts=1,v1=a" })).toBe(false);
    expect(verifyMPManifest({ ...input, signature: null })).toBe(false);
    expect(verifyMPManifest({ ...input, signature: input.signature + ",ts=1" })).toBe(false);
  });
});
