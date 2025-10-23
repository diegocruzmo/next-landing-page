'use client'

import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ModeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <Sun />
  }

  const isDark = theme === 'dark'

  return (
    <>
      {isDark ? (
        <Sun onClick={() => setTheme('light')} className='cursor-pointer' />
      ) : (
        <Moon onClick={() => setTheme('dark')} className='cursor-pointer' />
      )}
    </>
  )
}
