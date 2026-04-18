// components/Navbar.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth, UserButton } from '@clerk/nextjs';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const { isSignedIn, isLoaded } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home', href: '/dashboard' },
    { id: 'stories', label: 'Stories', href: '/dashboard/stories' },
    { id: 'wisdom', label: 'Daily Wisdom', href: '/dashboard/wisdom' },
    { id: 'about', label: 'About', href: '/dashboard/about' },
  ];

  function getActiveId() {
    if (pathname === '/dashboard') return 'home';
    if (pathname.startsWith('/dashboard/stories')) return 'stories';
    if (pathname.startsWith('/dashboard/wisdom')) return 'wisdom';
    if (pathname.startsWith('/dashboard/about')) return 'about';
    return null;
  }

  const activeId = getActiveId();

  const userButtonAppearance = {
    elements: {
      userButtonAvatarBox: {
        width: '40px',
        height: '40px',
        border: '2px solid rgba(212, 160, 23, 0.5)',
        borderRadius: '50%',
      },
    },
  };

  return (
    <>
      <nav 
        className="fixed top-0 left-0 right-0 z-50 bg-[#0f0500]/95 backdrop-blur-xl border-b border-[#d4a017]/30"
      >
        <div className="max-w-[1200px] mx-auto flex items-center justify-between h-[70px] px-4 md:px-6">
          <Link 
            href="/" 
            className="flex items-center gap-3 no-underline text-[#d4a017]"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#d4a017] to-[#8b1a1a] rounded-full flex items-center justify-center text-xl shadow-[0_0_20px_rgba(212,160,23,0.3)]">
              ॐ
            </div>
            <span className="font-['Cormorant_Garamond',serif] text-xl md:text-2xl font-semibold tracking-wide hidden sm:block">
              Ancient Katha
            </span>
          </Link>

          <ul className="hidden lg:flex gap-8 list-none m-0 p-0">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className={`text-sm font-medium transition-colors duration-300 relative font-['Poppins',sans-serif] no-underline ${
                      isActive ? 'text-[#d4a017]' : 'text-[#c9b896]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#d4a017] rounded" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex gap-4 items-center">
            {isLoaded && (
              <>
                {isSignedIn ? (
                  <UserButton appearance={userButtonAppearance} />
                ) : (
                  <Link 
                    href="/sign-in"
                    className="hidden md:inline-flex px-6 py-2.5 bg-gradient-to-br from-[#8b1a1a] to-[#a52a2a] text-white no-underline rounded-lg text-sm font-semibold transition-all duration-300 shadow-[0_4px_15px_rgba(139,26,26,0.3)] font-['Poppins',sans-serif] hover:translate-y-[-2px] hover:shadow-[0_6px_20px_rgba(139,26,26,0.4)]"
                  >
                    Sign In
                  </Link>
                )}
              </>
            )}

            {!isLoaded && (
              <div className="w-10 h-10 rounded-full bg-[#2a1500] border border-[#d4a017]/30 flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-[#d4a017]/30 border-t-[#d4a017] rounded-full animate-spin" />
              </div>
            )}

            <button
              className="lg:hidden p-2 text-[#d4a017] hover:bg-[#d4a017]/10 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <div 
        className={`fixed inset-0 z-50 lg:hidden ${mobileMenuOpen ? 'visible' : 'invisible'}`}
      >
        <div 
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
            mobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileMenuOpen(false)}
        />
        
        <div 
          className={`absolute top-0 right-0 h-full w-[280px] bg-[#0f0500]/98 backdrop-blur-xl border-l border-[#d4a017]/30 shadow-2xl transform transition-transform duration-300 ease-out ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between p-4 border-b border-[#d4a017]/20">
            <span className="font-['Cormorant_Garamond',serif] text-xl font-semibold text-[#d4a017]">
              Menu
            </span>
            <button
              className="p-2 text-[#d4a017] hover:bg-[#d4a017]/10 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <ul className="list-none m-0 p-4">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-4 px-4 text-base font-medium font-['Poppins',sans-serif] no-underline transition-colors duration-300 border-b border-[#d4a017]/10 ${
                      isActive 
                        ? 'text-[#d4a017] bg-[#d4a017]/5' 
                        : 'text-[#c9b896] hover:text-[#d4a017] hover:bg-[#d4a017]/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="p-4 mt-4">
            {isLoaded && !isSignedIn && (
              <Link 
                href="/sign-in"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full px-6 py-3 bg-gradient-to-br from-[#8b1a1a] to-[#a52a2a] text-white text-center no-underline rounded-lg text-sm font-semibold font-['Poppins',sans-serif]"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}