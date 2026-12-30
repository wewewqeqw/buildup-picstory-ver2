export type Mood='HAPPY'|'CALM'|'SAD'|'ANGRY'|'TIRED'

export interface Diary{
    id:number
    diaryDate:string
    title:string
    content:string
    mood:Mood
    imageUrl:string[]
    tags:string[]
}
export type DiaryForm=Omit<Diary,'id'>

export interface Member {
    id:number
    email:string
    nickname:string
}