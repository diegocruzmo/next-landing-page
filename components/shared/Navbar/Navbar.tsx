import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList
} from '@/components/ui/navigation-menu'
import Link from 'next/link'
import { navbarData } from './Navbar.data'
import { ModeToggle } from '../ModeToggle'

export const Navbar = () => {
  return (
    <nav
      className='flex fixed z-20 h-max left-1/2 -translate-x-1/2 bottom-10 items-center 
      justify-between rounded-sm bg-slate-800/10 dark:bg-white/20 '
    >
      <NavigationMenu>
        <NavigationMenuList>
          {navbarData.map((item) => (
            <NavigationMenuItem key={item.id}>
              <NavigationMenuLink asChild>
                <Link href={item.href}>{item.icon}</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}
          <NavigationMenuItem>
            <NavigationMenuLink>
              <ModeToggle />
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </nav>
  )
}
