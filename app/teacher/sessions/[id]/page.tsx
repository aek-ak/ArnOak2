import { SessionReview } from "@/components/teacher/session-review";
export default async function SessionPage({params}:{params:Promise<{id:string}>}){const{id}=await params;return <SessionReview id={id}/>}
