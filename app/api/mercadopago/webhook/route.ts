import { NextRequest, NextResponse } from "next/server";
import { handleMPWebhook } from "@/lib/mercadopago";
import { isNewWebhookEvent } from "@/lib/webhook-events";
import { verifyMPManifest } from "@/lib/mp-signature";

function verifyMPSignature(req: NextRequest): boolean {
  const secret = process.env.MERCADOPAGO_WEBHOOK_SECRET;
  if (!secret) {
    // Fail-closed en producción: sin secreto configurado no se puede verificar
    // la autenticidad, así que se rechaza. En desarrollo se permite para poder
    // probar localmente sin secreto.
    if (process.env.NODE_ENV === "production") {
      console.error("MERCADOPAGO_WEBHOOK_SECRET no está configurado — webhook rechazado");
      return false;
    }
    return true;
  }
  return verifyMPManifest({
    signature: req.headers.get("x-signature"),
    requestId: req.headers.get("x-request-id"),
    dataId: req.nextUrl.searchParams.get("data.id"),
    secret,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    if (!verifyMPSignature(req)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }
    const parsed = JSON.parse(body);
    if (parsed.type !== "preapproval" || !parsed.data?.id) {
      return NextResponse.json({ received: true });
    }
    // Idempotencia por id de NOTIFICACIÓN (no por data.id): MP envía varias
    // notificaciones para el mismo preapproval (alta, cambio, cancelación) con
    // el mismo data.id, así que usarlo colapsaría eventos distintos y podría
    // descartar un cambio de estado real. Sin id de notificación no se deduplica.
    const signedId = req.nextUrl.searchParams.get("data.id");
    if (!signedId || signedId.toLowerCase() !== String(parsed.data.id).toLowerCase()) {
      return NextResponse.json({ error: "Resource ID mismatch" }, { status: 401 });
    }
    const eventId = parsed.id ? String(parsed.id) : "";
    if (!(await isNewWebhookEvent("mercadopago", eventId))) {
      return NextResponse.json({ received: true, duplicate: true });
    }
    await handleMPWebhook(signedId);
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("MercadoPago webhook error:", error);
    return NextResponse.json({ error: "Webhook failed" }, { status: 500 });
  }
}
