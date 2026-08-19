import { ResultView } from "@/components/student/result-view";
import { StudentTopbar } from "@/components/topbar";
export default async function ResultPage({params}:{params:Promise<{id:string}>}){const{id}=await params;return <><StudentTopbar backHref="/student/home" backLabel="หน้าหลัก" teacher/><ResultView id={id}/></>}
