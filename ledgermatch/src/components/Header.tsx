'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
// import { cn } from '@/lib/utils' // optional helper for conditional classes if you use one

// ✅ Local cn utility (combines class names conditionally)
function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

export default function Header() {
  const pathname = usePathname()
  const isDashboard = pathname?.startsWith('/dashboard')

  return (
    <header className={cn(
      'w-full fixed top-0 left-0 z-50 transition-all duration-300',
      pathname === '/' ? 'bg-white/80 backdrop-blur-md' : 'bg-white shadow-sm'
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold tracking-tight text-blue-700 hover:opacity-90">
          LedgerMatch.ai
        </Link>

        {/* Navigation */}
        <nav className="flex items-center space-x-6 text-sm font-medium text-gray-700">
          <Link href="/pricing" className="hover:text-blue-600 transition">Pricing</Link>
          <Link href="/features" className="hover:text-blue-600 transition">Features</Link>
          <Link href="/faq" className="hover:text-blue-600 transition">FAQ</Link>
          <Link href="/docs" className="hover:text-blue-600 transition">Docs</Link>
          <Link href="/support" className="hover:text-blue-600 transition">Support</Link>

          {isDashboard ? (
            <Link href="/logout" className="text-red-600 hover:underline">Logout</Link>
          ) : (
            <>
              <Link href="/login" className="text-blue-700 hover:underline">Login</Link>
              <Link
                href="/signup"
                className="bg-blue-600 text-white px-4 py-2 rounded-md shadow hover:bg-blue-700 transition"
              >
                Get Started
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
