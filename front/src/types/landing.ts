import type { LucideIcon } from "lucide-react";
import type { Pastel } from "./ui";


export interface NavItem {
    label: string
    href: string
}

export interface Feature {
    icon: LucideIcon
    title: string
    desc: string
    memo: string // 손글씨 메모
    tape: Pastel
}
export interface PreviewStat {
    label: string
    value: string
    memo?: string // 있을 때만 손글씨로 (선택 속성)
}

export interface PreviewDay {
    day: number
    color?: Pastel
}

export interface Step {
    no: string // '01'
    icon: LucideIcon
    title: string
    desc: string
}
export interface FooterLinkGroup {
    title: string
    links: { label: string; to: string }[]
}