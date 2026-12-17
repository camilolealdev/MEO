"use client";
import {useState} from "react";
import Link from "next/link";
import {dimensions,recommend,type Profile,type CatalogItem,type Dimension} from "@/lib/meo-intelligence";
const labels:Record<Dimension,string>={strategy:"Estrategia",visibility:"Visibilidad",acquisition:"Adquisición",experience:"Experiencia",conversion:"Conversión",retention:"Retención",data:"Datos",automation:"Automatización",ai:"IA",governance:"Gobernanza"};
export default function Intelligence({catalog}:{catalog:CatalogItem[]}){
 const [profile,setProfile]=useState<Profile>({sector:"services",goal:"strategy",budget:0,maturity:Object.fromEntries(dimensions.map(d=>[d,0])) as Profile["maturity"]});
 const [result,setResult]=useState<ReturnType<typeof recommend>|null>(null);
 return <div className="space-y-6"><p>Diagnóstico orientativo por autoevaluación. No predice ROI. Presupuesto mensual en USD; los mínimos son supuestos de diseño, no cotizaciones.</p>
 <form className="grid gap-4 max-w-xl" onSubmit={e=>{e.preventDefault();setResult(recommend(profile,catalog));}}>
 <label>Sector <select className="border p-2 ml-2" value={profile.sector} onChange={e=>setProfile({...profile,sector:e.target.value as Profile["sector"]})}><option value="services">Servicios</option><option value="b2b">B2B</option><option value="ecommerce">Ecommerce</option><option value="startup">Startup</option></select></label>
 <label>Objetivo <select className="border p-2 ml-2" value={profile.goal} onChange={e=>setProfile({...profile,goal:e.target.value as Dimension})}>{dimensions.map(d=><option key={d} value={d}>{labels[d]}</option>)}</select></label>
 <label>Presupuesto mensual USD <input className="border p-2" type="number" min="0" required value={profile.budget} onChange={e=>setProfile({...profile,budget:Number(e.target.value)})}/></label>
 <p>Madurez: 0 inexistente · 5 optimizada</p>{dimensions.map(d=><label key={d} className="flex justify-between gap-3">{labels[d]}<input aria-label={labels[d]} type="range" min="0" max="5" value={profile.maturity[d]} onChange={e=>setProfile({...profile,maturity:{...profile.maturity,[d]:Number(e.target.value)}})}/>{profile.maturity[d]}</label>)}
 <button className="rounded bg-violet-700 text-white p-3">Generar diagnóstico</button></form>
 {result&&<section><h2 className="text-xl font-bold">Madurez: {result.maturity}/100</h2><p className="text-sm">Reglas iniciales curadas; no cubren todo el catálogo. Resultado de la última evaluación.</p>{result.results.map(f=><article className="border rounded p-3 my-2" key={f.slug}><Link className="font-semibold text-violet-700" href={"/learn/"+f.slug}>{f.title}</Link><p>{f.reason} · {f.blocked?"Prerrequisito pendiente":f.score+" puntos"} · plan {f.tier}</p></article>)}</section>}</div>
}
