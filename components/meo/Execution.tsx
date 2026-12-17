"use client";
import {useState} from "react";
import {calculators,calculate,type CalculatorId} from "@/lib/meo-calculators";
export default function Execution(){
 const [id,setId]=useState<CalculatorId>("cac");
 const [values,setValues]=useState<string[]>([]);
 const spec=calculators.find(c=>c.id===id)!;
 const result=spec.fields.every((_,i)=>values[i]?.trim())?calculate(id,spec.fields.map((_,i)=>Number(values[i]))):null;
 return <section className="space-y-4 max-w-xl"><p>Calculadoras determinísticas. Usa unidades, periodos y cohortes consistentes. No constituyen pronósticos.</p><label>Herramienta <select className="border p-2" value={id} onChange={e=>{setId(e.target.value as CalculatorId);setValues([])}}>{calculators.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>{spec.fields.map((f,i)=><label key={id+i} className="block">{f}<input className="block border rounded p-2" type="number" step="any" value={values[i]??""} onChange={e=>setValues(old=>{const next=[...old];next[i]=e.target.value;return next})}/></label>)}<output className="block font-bold text-xl">{result===null?"Completa valores válidos":result.toLocaleString("es-CO",{maximumFractionDigits:3})+" "+spec.unit}</output><button className="border rounded p-2" disabled={result===null} onClick={()=>{const blob=new Blob([JSON.stringify({tool:id,inputs:spec.fields.map((field,i)=>({field,value:Number(values[i])})),result,unit:spec.unit},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=id+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}}>Exportar JSON</button></section>
}
