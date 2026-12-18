import { beforeEach, describe, expect, it, vi } from "vitest";

const { authMock, templateMock } = vi.hoisted(() => ({
  authMock: vi.fn(),
  templateMock: vi.fn(),
}));
vi.mock("@/lib/auth", () => ({ auth: authMock }));
vi.mock("@/lib/framework-tools", () => ({ getFrameworkTemplate: templateMock }));

import { GET } from "@/app/api/frameworks/[slug]/template/route";

const request = new Request("https://example.test/api/frameworks/example/template");
const context = { params: Promise.resolve({ slug: "example" }) };
const setTier = (tier: string) => templateMock.mockReturnValue({
  framework: { slug: "example", tier }, markdown: "# Example",
});

describe("template entitlement", () => {
  beforeEach(() => { authMock.mockReset(); templateMock.mockReset(); });
  it("permits an anonymous visitor to download a free template without shared caching", async () => {
    authMock.mockResolvedValue(null);
    setTier("free");
    const res = await GET(request, context);
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toBe("private, no-store");
  });
  it("blocks anonymous premium downloads", async () => {
    authMock.mockResolvedValue(null);
    setTier("pro");
    expect((await GET(request, context)).status).toBe(401);
  });
  it("blocks practitioner from agency downloads", async () => {
    authMock.mockResolvedValue({ user: { id: "test", tier: "pro" } });
    setTier("agency");
    expect((await GET(request, context)).status).toBe(403);
  });
  it("permits agency to download premium templates", async () => {
    authMock.mockResolvedValue({ user: { id: "test", tier: "agency" } });
    setTier("pro");
    expect((await GET(request, context)).status).toBe(200);
  });
  it("returns 404 for nonexistent frameworks", async () => {
    templateMock.mockReturnValue(null);
    expect((await GET(request, context)).status).toBe(404);
  });
});
