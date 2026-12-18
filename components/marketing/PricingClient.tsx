"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { PricingCard, type Plan } from "@/components/marketing/PricingCard";

function buildPlans(counts: Record<Plan["tier"], number>): Plan[] {
  return [
  {
    tier: "free",
    name: "Explorer",
    price: "$0",
    period: "/mes",
    description: "Comienza a explorar el sistema MEO sin costo.",
    cta: "Comenzar gratis",
    features: [
      `${counts.free} frameworks gratuitos`,
      "Consulta de rutas de aprendizaje",
      "Seguimiento de progreso",
    ],
  },
  {
    tier: "pro",
    name: "Practitioner",
    price: "$29",
    period: "/mes",
    description: "Aprendizaje y aplicación para profesionales.",
    cta: "Activar Practitioner",
    highlighted: true,
    features: [
      `${counts.pro} frameworks disponibles`,
      "Rutas temáticas",
      "Plantillas de trabajo Markdown",
      "Seguimiento de progreso",
    ],
  },
  {
    tier: "agency",
    name: "Orchestrator",
    price: "$79",
    period: "/mes",
    description: "Para agencias y consultores que ofrecen MEO como servicio.",
    cta: "Activar Orchestrator",
    features: [
      `${counts.agency} frameworks disponibles`,
      "Todo el contenido de Practitioner",
      "Frameworks avanzados exclusivos",
      "Plantillas de trabajo Markdown",
    ],
  },
];
}

type Provider = "stripe" | "mercadopago" | "paypal";

const PROVIDERS: { id: Provider; label: string; icon: string }[] = [
  { id: "stripe", label: "Stripe", icon: "💳" },
  { id: "mercadopago", label: "MercadoPago", icon: "🏦" },
  { id: "paypal", label: "PayPal", icon: "🅿" },
];

export default function PricingClient({ counts }: { counts: Record<Plan["tier"], number> }) {
  const plans = buildPlans(counts);
  const { data: session } = useSession();
  const router = useRouter();
  const [provider, setProvider] = useState<Provider>("stripe");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleUpgrade(tier: Plan["tier"]) {
    if (loading) return;
    if (tier === "free") {
      router.push(session ? "/dashboard" : "/register");
      return;
    }
    if (!session) { router.push("/login?callbackUrl=/precios"); return; }
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`/api/${provider}/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tier }),
      });
      const data = await res.json();
      if (!res.ok || typeof data.url !== "string" || new URL(data.url).protocol !== "https:") {
        throw new Error("Checkout unavailable");
      }
      window.location.assign(data.url);
    } catch {
      setError("No pudimos iniciar el pago. Intenta nuevamente o selecciona otro medio.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      <div className="text-center mb-12">
        <h1 className="font-display font-bold text-5xl text-gray-900 mb-4">
          Elige tu <span className="gradient-text">nivel MEO</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-xl mx-auto">
          Desde explorar los fundamentos hasta dominar los {counts.agency} frameworks.
        </p>
      </div>

      {/* Payment method selector */}
      <div className="flex justify-center gap-3 mb-12">
        <p className="text-sm text-gray-500 self-center mr-2">Pagar con:</p>
        {PROVIDERS.map((p) => (
          <button
            key={p.id}
            disabled={loading}
            aria-pressed={provider === p.id}
            onClick={() => setProvider(p.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
              provider === p.id
                ? "bg-violet-600 text-white border-violet-600 shadow-md"
                : "bg-white text-gray-600 border-gray-200 hover:border-violet-300"
            }`}
          >
            {p.icon} {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {plans.map((plan, i) => (
          <PricingCard
            key={plan.tier}
            plan={plan}
            index={i}
            onUpgrade={handleUpgrade}
            disabled={loading}
          />
        ))}
      </div>

      {error && <p role="alert" className="mt-6 text-center text-red-700">{error}</p>}
      <p className="text-center text-gray-400 text-sm mt-8">
        Pago gestionado por{" "}
        {provider === "stripe"
          ? "Stripe"
          : provider === "mercadopago"
          ? "MercadoPago"
          : "PayPal"}
        .
      </p>
    </div>
  );
}
