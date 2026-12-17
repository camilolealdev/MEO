import {getAllFrameworks} from "@/lib/content";
import Intelligence from "@/components/meo/Intelligence";
export default function Page(){return <div className="p-8 max-w-5xl"><h1 className="text-3xl font-bold mb-4">MEO Intelligence</h1><Intelligence catalog={getAllFrameworks().map(({slug,title,tier,lastUpdated})=>({slug,title,tier,lastUpdated}))}/></div>}
