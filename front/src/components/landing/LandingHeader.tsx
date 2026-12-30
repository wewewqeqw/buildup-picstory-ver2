import { Link } from "react-router"
import Button from "../common/Button"
import Logo from "../common/Logo"
import { navItem } from "../../data/landing"
import './LandingHeader.css'
export default function LandingHeader() {
  return (
    <header className="landing-header">
      <div className="container landing-header__inner">
        <Logo />
        <nav className="landing-header__menu">
          {navItem.map((item) => (
            <a href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="landing-header__right">
          <Link to="/login">로그인</Link>
          <Button to="/signup" size="sm">
            무료로 시작하기
          </Button>
        </div>
      </div>
    </header>
  )
}