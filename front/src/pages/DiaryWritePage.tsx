import { useParams } from "react-router"
export default function DiaryWritePage() {
    const { date } = useParams<{ date: string }>()
    const idEdit = date !== undefined
    return (
        <h1>
            {idEdit ? `${date}기록 수정 ` : '기록쓰기'}
        </h1>)
}