import { NavLink, Outlet } from "react-router"
export default function AppLayout() {
    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <aside style={{ width: 248, padding: 24, background: '#f7f9fe' }}>
                <nav style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

                    <NavLink to="/diary">달력</NavLink>
                    <NavLink to="/diary/timeline">타임라인</NavLink>
                    <NavLink to="/diary/new">기록쓰기</NavLink>
                    <NavLink to="/profile">프로필</NavLink>
                </nav>
            </aside>
            <main>
                <Outlet />
            </main>
        </div>)
}