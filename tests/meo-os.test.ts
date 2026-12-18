import {describe,it,expect} from "vitest";
import {calculate} from "@/lib/meo-calculators";
import {dimensions,recommend,type Profile} from "@/lib/meo-intelligence";
import {evidenceInventory} from "@/lib/meo-evidence";
import {getAllFrameworks} from "@/lib/content";
describe("MEO OS",()=>{
 it("calcula y protege divisiones",()=>{expect(calculate("cac",[100,5])).toBe(20);expect(calculate("roas",[10,0])).toBeNull();expect(calculate("rice",[100,2,80,4])).toBe(40);expect(calculate("break-even",[100,5,3])).toBe(50);expect(calculate("churn",[20,10])).toBeNull();expect(calculate("iroas",[-10,5])).toBe(-2)});
 it("bloquea prerrequisitos y filtra presupuesto",()=>{const profile:Profile={sector:"ecommerce",goal:"conversion",budget:0,maturity:Object.fromEntries(dimensions.map(d=>[d,0])) as Profile["maturity"]};const result=recommend(profile,getAllFrameworks());expect(result.maturity).toBe(0);expect(result.results.find(r=>r.slug==="profit-and-ltv-value-optimization")?.blocked).toBe(true);expect(result.results.some(r=>r.slug==="sem-search-engine-marketing")).toBe(false)});
 it("no confunde inventario con verificación",()=>{const rows=evidenceInventory(getAllFrameworks(),"2026-12-17");expect(rows.length).toBeGreaterThan(0);expect(rows.every(r=>r.claimStatus==="unverified")).toBe(true)});
});
