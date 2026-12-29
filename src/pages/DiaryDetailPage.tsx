import { useParams } from "react-router"

export default function DiaryDetailPage(){
    const {date}=useParams<{date:string}>()
    return <h1>{date}의 기록</h1>
}