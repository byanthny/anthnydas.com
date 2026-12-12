'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"

const NavBar = () => {
  const pathname = usePathname()
  const isLogPage = pathname === '/log'

  return (
    <nav className={`fixed top-0 w-full p-6 px-5 sm:px-[10%] md:px-[16%] lg:px-[20%] pt-3 z-50`}>
      <div className="bg-wash backdrop-blur-md rounded-lg w-full flex flex-row justify-between items-center border border-tint-edge px-6 py-3">
        <div className="text-lg">
          <Link href="/" className="text-white font-bold">
            anthony das
          </Link>
          {isLogPage && ' - log'}
        </div>
        <div className="flex flex-row items-center gap-3">
          <Link href="/" className="text-muted hover:text-fg transition-colors duration-150 motion-reduce:transition-none">
            index
          </Link>
          <Link href="/log" className="text-muted hover:text-fg transition-colors duration-150 motion-reduce:transition-none">
            log
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
