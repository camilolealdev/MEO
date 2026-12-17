export type CalculatorId = "cac"|"roas"|"iroas"|"margin"|"ltv"|"payback"|"rice"|"ice"|"wsjf"|"conversion"|"churn"|"break-even";
export const calculators: {id:CalculatorId; name:string; fields:string[]; unit:string}[]=[
{id:"cac",name:"CAC",fields:["Gasto de adquisición","Clientes nuevos"],unit:"moneda/cliente"},
{id:"roas",name:"ROAS atribuido",fields:["Ingresos atribuidos","Gasto publicitario"],unit:"×"},
{id:"iroas",name:"iROAS",fields:["Ingresos incrementales","Gasto incremental"],unit:"×"},
{id:"margin",name:"Margen de contribución",fields:["Ingresos netos","Costos variables"],unit:"%"},
{id:"ltv",name:"LTV de contribución (horizonte fijo)",fields:["Margen mensual por cliente","Meses esperados"],unit:"moneda"},
{id:"payback",name:"Payback CAC",fields:["CAC","Margen mensual por cliente"],unit:"meses"},
{id:"rice",name:"RICE",fields:["Alcance","Impacto","Confianza (0–100)","Esfuerzo"],unit:"puntos"},
{id:"ice",name:"ICE (producto)",fields:["Impacto (0–10)","Confianza (0–10)","Facilidad (0–10)"],unit:"puntos"},
{id:"wsjf",name:"WSJF",fields:["Valor","Urgencia","Reducción de riesgo","Tamaño"],unit:"puntos"},
{id:"conversion",name:"Conversión",fields:["Conversiones","Sesiones elegibles"],unit:"%"},
{id:"churn",name:"Churn de clientes",fields:["Clientes perdidos de cohorte inicial","Clientes al inicio"],unit:"%"},
{id:"break-even",name:"Punto de equilibrio",fields:["Costos fijos","Precio unitario","Costo variable unitario"],unit:"unidades"}
];
export function calculate(id:CalculatorId,values:number[]):number|null {
 const spec=calculators.find(c=>c.id===id);
 if(!spec||values.length!==spec.fields.length||values.some((v,i)=>!Number.isFinite(v)||(v<0&&!(id==="iroas"&&i===0)))) return null;
 const [a,b,c,d]=values;
 let result:number;
 switch(id){
 case "cac":case "roas":case "iroas":case "payback":result=b>0?a/b:NaN;break;
 case "margin":result=a>0?(a-b)/a*100:NaN;break;
 case "ltv":result=a*b;break;
 case "rice":result=c<=100&&d>0?a*b*c/100/d:NaN;break;
 case "ice":result=a<=10&&b<=10&&c<=10?a*b*c:NaN;break;
 case "wsjf":result=d>0?(a+b+c)/d:NaN;break;
 case "conversion":result=b>0?a/b*100:NaN;break;
 case "churn":result=b>0&&a<=b?a/b*100:NaN;break;
 case "break-even":result=b>c?Math.ceil(a/(b-c)):NaN;break;
 default:return null;
 }
 return Number.isFinite(result)?result:null;
}
