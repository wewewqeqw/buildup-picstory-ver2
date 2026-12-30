import { Camera, CalendarDays, ChartColumn, Lock, UserRound, ImagePlus } from "lucide-react";
import type {
    NavItem,
    Feature,
    Step,
    PreviewStat,
    PreviewDay,
    FooterLinkGroup
} from '../types/landing'
import type { Pastel } from "../types/ui";


export const navItem: NavItem[] = [
    { label: '기능', href: '#features' },
    { label: '사용 방법', href: '#how' },
    { label: '자주 묻는 질문', href: '#faq' },
]


export const features: Feature[] = [
    {
        icon: Camera,
        title: '하루 한 장 기록',
        desc: '사진 1장 + 제목 + 기분 + 태그.\n하루에 하나만, 부담 없이.',
        memo: '부담 0%',
        tape: 'pink',
    },
    {
        icon: CalendarDays,
        title: '달력으로 한눈에',
        desc: '기록한 날엔 사진이 채워져요.\n타임라인으로 모아 보기도 OK.',
        memo: '한 달이 한눈에',
        tape: 'yellow',
    },
    {
        icon: ChartColumn,
        title: '나만의 통계',
        desc: '연속 기록, 기분 분포,\n많이 쓴 태그를 프로필에서.',
        memo: '7일 연속!',
        tape: 'mint',
    },
    {
        icon: Lock,
        title: '나만 보는 다이어리',
        desc: '내 기록은 로그인한 나만 봐요.\n다른 사람에게 공개되지 않아요.',
        memo: '비밀 일기장',
        tape: 'blue',
    },
]


export const steps: Step[] = [
    { no: '01', icon: UserRound, title: '회원가입', desc: '이메일·카카오로 1분 만에' },
    { no: '02', icon: ImagePlus, title: '오늘 기록하기', desc: '사진 한 장이면 오늘이 남아요' },
    { no: '03', icon: CalendarDays, title: '달력에서 모아 보기', desc: '기록한 날마다 사진이 채워져요' },
]

export const previewStats: PreviewStat[] = [
    { label: '이번 달 기록', value: '19일' },
    { label: '연속 기록', value: '7일', memo: '불타는 중!' },
    { label: '많이 쓴 태그', value: '#산책' },
]

// 기록한 날 → 색 (나머지 날은 빈 칸)
const filled: Record<number, Pastel> = {
    2: 'purple', 4: 'orange', 5: 'mint',
    9: 'pink', 10: 'blue', 12: 'peach', 13: 'purple',
    16: 'orange', 18: 'mint', 19: 'pink',
    23: 'blue', 24: 'peach', 26: 'purple',
}
export const previewDays: PreviewDay[] = Array.from({ length: 28 }, (_, i) => ({
    day: i + 1,
    color: filled[i + 1],
}))

export const footerLinks: FooterLinkGroup[] = [
    {
        title: '서비스',
        links: [
            { label: '기능 소개', to: '#features' },
            { label: '사용 방법', to: '#how' },
            { label: '자주 묻는 질문', to: '#faq' },
        ],
    },
    {
        title: '시작하기',
        links: [
            { label: '무료로 시작하기', to: '/signup' },
            { label: '로그인', to: '/login' },
            { label: '비밀번호 찾기', to: '/login' },
        ],
    },
    {
        title: '프로젝트',
        links: [
            { label: '빌드업 프로젝트', to: '#' },
            { label: '만든 사람들', to: '#' },
            { label: '문의하기', to: '#' },
        ],
    },
]