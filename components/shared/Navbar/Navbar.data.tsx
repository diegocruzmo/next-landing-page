import { BookText, CodeSquare, Home, UserRound } from 'lucide-react'
import { NavbarItemProps } from './Navbar.types'

export const navbarData: NavbarItemProps[] = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
    icon: <Home />
  },
  {
    id: 2,
    name: 'User',
    href: '#about',
    icon: <UserRound />
  },
  {
    id: 3,
    name: 'Services',
    href: '#services',
    icon: <BookText />
  },
  {
    id: 4,
    name: 'Portfolio',
    href: '#portfolio',
    icon: <CodeSquare />
  }
]
