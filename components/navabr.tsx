// components/Navbar.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth, UserButton } from '@clerk/nextjs';

export default function Navbar() {
  const pathname = usePathname();
  const { isSignedIn, isLoaded } = useAuth();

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
    <nav 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: 'rgba(15, 5, 0, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(212, 160, 23, 0.3)',
        padding: '0 24px',
      }}
    >
      <div 
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '70px',
        }}
      >
        <Link 
          href="/" 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            textDecoration: 'none',
            color: '#d4a017',
          }}
        >
          <div 
            style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #d4a017, #8b1a1a)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              boxShadow: '0 0 20px rgba(212, 160, 23, 0.3)',
            }}
          >
            ॐ
          </div>
          <span 
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '24px',
              fontWeight: 600,
              letterSpacing: '1px',
            }}
          >
            Ancient Katha
          </span>
        </Link>

        <ul 
          style={{
            display: 'flex',
            gap: '32px',
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
        >
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <Link
                  href={link.href}
                  style={{
                    color: isActive ? '#d4a017' : '#c9b896',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: 500,
                    transition: 'color 0.3s',
                    position: 'relative',
                    fontFamily: "'Poppins', sans-serif",
                    paddingBottom: '4px',
                  }}
                >
                  {link.label}
                  {isActive && (
                    <span 
                      style={{
                        position: 'absolute',
                        bottom: '-1px',
                        left: 0,
                        right: 0,
                        height: '2px',
                        background: '#d4a017',
                        borderRadius: '1px',
                      }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div 
          style={{
            display: 'flex',
            gap: '16px',
            alignItems: 'center',
          }}
        >


          {isLoaded && (
            <>
              {isSignedIn ? (
                <UserButton 
                  appearance={userButtonAppearance}
                />
              ) : (
                <Link 
                  href="/sign-in"
                  style={{
                    padding: '10px 24px',
                    background: 'linear-gradient(135deg, #8b1a1a, #a52a2a)',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: 600,
                    transition: 'all 0.3s',
                    boxShadow: '0 4px 15px rgba(139, 26, 26, 0.3)',
                    fontFamily: "'Poppins', sans-serif",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(139, 26, 26, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(139, 26, 26, 0.3)';
                  }}
                >
                  Sign In
                </Link>
              )}
            </>
          )}

          {!isLoaded && (
            <div 
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#2a1500',
                border: '1px solid rgba(212, 160, 23, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div 
                style={{
                  width: '20px',
                  height: '20px',
                  border: '2px solid rgba(212, 160, 23, 0.3)',
                  borderTopColor: '#d4a017',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                }}
              />
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        @media (max-width: 768px) {
          ul {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
}
