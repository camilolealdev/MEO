import PricingClient from "@/components/marketing/PricingClient";
import { getAllFrameworks } from "@/lib/content";
import { hasAccess, type Tier } from "@/lib/tiers";

export default function PreciosPage() {
  const frameworks = getAllFrameworks();
  const count = (tier: Tier) => frameworks.filter(fw => hasAccess(tier, fw.tier)).length;
  return <PricingClient counts={{ free: count("free"), pro: count("pro"), agency: count("agency") }} />;
}
