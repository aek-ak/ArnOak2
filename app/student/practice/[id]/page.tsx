import { PracticeView } from "@/components/student/practice-view";
import { StudentTopbar } from "@/components/topbar";
export default async function PracticePage({params,searchParams}:{params:Promise<{id:string}>;searchParams:Promise<{word?:string}>}){const{id}=await params;const{word="ผีเสื้อ"}=await searchParams;return <><StudentTopbar backHref={`/student/result/${id}`} backLabel="ผลการอ่าน"/><PracticeView id={id} word={word}/></>}
