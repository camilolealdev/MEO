import type { FrameworkMeta } from "@/lib/content";
export type ClaimReview = { frameworkSlug:string; claim:string; sourceUrl:string; status:"unverified"|"supported"|"contested"; reviewedAt:string|null; rationale:string };
export function evidenceInventory(frameworks:FrameworkMeta[], today:string) {
 const now=Date.parse(today);
 if(!Number.isFinite(now)) throw new Error("Fecha inválida");
 return frameworks.map(f=>{
 const date=f.lastUpdated?Date.parse(f.lastUpdated):NaN;
 const interval=f.category==="emergente"?30:365;
 const freshness=!Number.isFinite(date)||date>now?"unknown":now-date>interval*86400000?"review-due":"within-window";
 const sources=f.resources.filter(r=>{try{return new URL(r.url).protocol==="https:"}catch{return false}});
 return {slug:f.slug,title:f.title,tier:f.tier,lastUpdated:f.lastUpdated,freshness,sources:sources.map(r=>({title:r.title,url:r.url})),claimStatus:"unverified" as const};
 });
}
