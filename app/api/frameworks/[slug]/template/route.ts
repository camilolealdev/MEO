import { getFrameworkTemplate } from "@/lib/framework-tools";

import { auth } from "@/lib/auth";
import { hasAccess } from "@/lib/tiers";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const result = getFrameworkTemplate(slug);

  if (!result) {
    return new Response("Framework no encontrado", { status: 404 });
  }

  const session = await auth();
  if (!hasAccess(session?.user?.tier ?? "free", result.framework.tier)) {
    return new Response("Acceso restringido", {
      status: session?.user?.id ? 403 : 401,
      headers: { "Cache-Control": "private, no-store" },
    });
  }

  return new Response(result.markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="${result.framework.slug}-template.md"`,
      "Cache-Control": "private, no-store",
    },
  });
}
