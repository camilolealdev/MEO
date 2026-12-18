export const dimensions = ["strategy","visibility","acquisition","experience","conversion","retention","data","automation","ai","governance"] as const;
export type Dimension = typeof dimensions[number];
export type Profile = { sector: "b2b"|"ecommerce"|"services"|"startup"; goal: Dimension; budget: number; maturity: Record<Dimension,number> };
export type CatalogItem = { slug: string; title: string; tier: string; lastUpdated: string|null };
const weights = [10,10,10,10,10,10,15,10,5,10];
const rules: {slug:string; dimension:Dimension; minBudget:number; sectors?:Profile["sector"][]; prerequisite?:Dimension}[] = [
{slug:"sostac-framework",dimension:"strategy",minBudget:0},
{slug:"seo-search-engine-optimization",dimension:"visibility",minBudget:0},
{slug:"aeo-answer-engine-optimization",dimension:"visibility",minBudget:0},
{slug:"sem-search-engine-marketing",dimension:"acquisition",minBudget:100,prerequisite:"data"},
{slug:"uxo-user-experience-optimization",dimension:"experience",minBudget:0},
{slug:"cro-conversion-rate-optimization",dimension:"conversion",minBudget:0},
{slug:"customer-retention-framework",dimension:"retention",minBudget:0},
{slug:"data-analytics-frameworks",dimension:"data",minBudget:0},
{slug:"marketing-automation-maturity-model",dimension:"automation",minBudget:0,prerequisite:"data"},
{slug:"ai-visibility-measurement",dimension:"ai",minBudget:0},
{slug:"agentic-marketing-governance-evaluation",dimension:"governance",minBudget:0},
{slug:"account-based-marketing-abm",dimension:"acquisition",minBudget:0,sectors:["b2b"]},
{slug:"retail-media-network-optimization",dimension:"acquisition",minBudget:100,sectors:["ecommerce"],prerequisite:"data"},
{slug:"profit-and-ltv-value-optimization",dimension:"conversion",minBudget:0,prerequisite:"data"},
{slug:"marketing-governance-framework",dimension:"governance",minBudget:0},
{slug:"rice-prioritization",dimension:"strategy",minBudget:0}
];
export function recommend(profile:Profile,catalog:CatalogItem[]) {
 if(!Number.isFinite(profile.budget)||profile.budget<0||!dimensions.includes(profile.goal)||!["b2b","ecommerce","services","startup"].includes(profile.sector)||dimensions.some(d=>!Number.isFinite(profile.maturity[d])||profile.maturity[d]<0||profile.maturity[d]>5)) throw new Error("Perfil inválido");
 const maturity=Math.round(dimensions.reduce((sum,d,i)=>sum+profile.maturity[d]/5*weights[i],0));
 const bySlug=new Map(catalog.map(f=>[f.slug,f]));
 const results=rules.flatMap(r=>{
 const framework=bySlug.get(r.slug);
 if(!framework||profile.budget<r.minBudget||(r.sectors&&!r.sectors.includes(profile.sector))) return [];
 const blocked=Boolean(r.prerequisite&&profile.maturity[r.prerequisite]<2);
 const score=Math.round((profile.goal===r.dimension?35:0)+(5-profile.maturity[r.dimension])*10+(r.sectors?15:0));
 return [{...framework,dimension:r.dimension,score,blocked,reason:blocked?"Primero fortalecer "+r.prerequisite:"Brecha de "+r.dimension+"; prioridad según objetivo y madurez."}];
 }).sort((a,b)=>Number(a.blocked)-Number(b.blocked)||b.score-a.score||a.slug.localeCompare(b.slug));
 return {maturity,results};
}
