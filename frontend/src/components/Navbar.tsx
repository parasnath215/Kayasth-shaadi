'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User, Heart } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const isAuthPage = pathname === '/login' || pathname === '/register';

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-crimson-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <Heart className="h-8 w-8 text-crimson-600 fill-crimson-600" />
            <Link href="/" className="text-2xl font-bold tracking-tight text-crimson-800">
              Kayastha<span className="text-gold-500">Shaadi</span>
            </Link>
          </div>

          {!isAuthPage && (
            <div className="hidden md:flex space-x-8 items-center">
              <Link href="/search" className="text-slate-600 hover:text-crimson-700 transition-colors font-medium">Search</Link>
              <Link href="/dashboard" className="text-slate-600 hover:text-crimson-700 transition-colors font-medium">Dashboard</Link>
              <div className="flex items-center space-x-4 ml-4">
                <Link href="/login" className="text-crimson-700 font-semibold hover:text-crimson-800">Login</Link>
                <Link href="/register" className="bg-crimson-700 hover:bg-crimson-800 text-white px-5 py-2.5 rounded-full shadow-md shadow-crimson-200 transition-all font-medium flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Sign Up Free
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
