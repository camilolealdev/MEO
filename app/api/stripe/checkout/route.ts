import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createCheckoutSession } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const { tier, priceId: legacyPriceId } = await req.json();
    if (tier !== undefined && tier !== "pro" && tier !== "agency") {
      return NextResponse.json({ error: "Invalid tier" }, { status: 400 });
    }
    const priceId = tier === "pro" ? process.env.STRIPE_PRICE_PRO
      : tier === "agency" ? process.env.STRIPE_PRICE_AGENCY : legacyPriceId;
    // Solo se aceptan los price IDs conocidos. Un priceId arbitrario del cliente
    // no debe poder disparar un checkout (ni terminar otorgando un tier por defecto).
    const allowedPriceIds = [
      process.env.STRIPE_PRICE_PRO,
      process.env.STRIPE_PRICE_AGENCY,
    ].filter(Boolean);
    if (typeof priceId !== "string" || !priceId || !allowedPriceIds.includes(priceId)) {
      return NextResponse.json({ error: "Invalid priceId" }, { status: 400 });
    }
    const checkoutSession = await createCheckoutSession(session.user.id, priceId, session.user.email!);
    return NextResponse.json({ url: checkoutSession.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}
