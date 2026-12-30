import './Logo.css'
import { Link } from 'react-router'
import { BookImage } from 'lucide-react'

interface LogoProps{
    to?:string
}
export default function Logo({to='/'}:LogoProps) {
  return (
  <Link to={to} className='logo'>
    <span className="logo__icon">
        <BookImage size={22} strokeWidth={2.2}/>
    </span>
    <span className="logo__text">
        <b>Pic</b>story
    </span>
  </Link>
)
}