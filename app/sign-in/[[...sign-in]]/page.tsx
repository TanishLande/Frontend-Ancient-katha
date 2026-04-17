// app/sign-up/[[...sign-up]]/page.tsx
'use client';

import { SignIn, SignUp, useAuth } from '@clerk/nextjs';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function SignUpPage() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  // Redirect to dashboard if already logged in
  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.push('/dashboard');
    }
  }, [isSignedIn, isLoaded, router]);


  return (
    <div 
      className="min-h-screen relative overflow-hidden"
      style={{
        background: '#0f0500',
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap');
      `}</style>

      {/* Background gradients */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(212, 160, 23, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(139, 26, 26, 0.05) 0%, transparent 50%)
          `,
        }}
      />

      {/* Floating orbs */}
      <div 
        className="fixed pointer-events-none"
        style={{
          top: '10%',
          left: '20%',
          width: '400px',
          height: '400px',
          background: 'rgba(212, 160, 23, 0.03)',
          borderRadius: '50%',
          filter: 'blur(60px)',
        }}
      />
      <div 
        className="fixed pointer-events-none"
        style={{
          bottom: '10%',
          right: '20%',
          width: '400px',
          height: '400px',
          background: 'rgba(139, 26, 26, 0.03)',
          borderRadius: '50%',
          filter: 'blur(60px)',
        }}
      />

      {/* Navigation */}
      <nav 
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: 'rgba(15, 5, 0, 0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(212, 160, 23, 0.2)',
        }}
      >
        <div 
          className="mx-auto px-6 flex items-center justify-between"
          style={{ maxWidth: '1200px', height: '70px' }}
        >
          <Link 
            href="/" 
            className="flex items-center gap-3"
            style={{ textDecoration: 'none' }}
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
                color: '#d4a017',
                letterSpacing: '1px',
              }}
            >
              Ancient Katha
            </span>
          </Link>
          
          <div className="flex items-center gap-4">
            <span 
              className="hidden sm:block"
              style={{ color: 'rgba(201, 184, 150, 0.6)', fontSize: '14px' }}
            >
              Already on the path?
            </span>
            <Link 
              href="/sign-in" 
              style={{
                padding: '10px 24px',
                border: '1px solid rgba(212, 160, 23, 0.5)',
                color: '#d4a017',
                textDecoration: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 500,
                transition: 'all 0.3s',
              }}
            >
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main 
        className="relative z-10 flex items-center justify-center px-6"
        style={{ minHeight: '100vh', paddingTop: '70px', paddingBottom: '48px' }}
      >
        <div style={{ width: '100%', maxWidth: '420px' }}>
          {/* Decorative top element */}
          <div className="flex justify-center mb-8">
            <div style={{ position: 'relative' }}>
              <div 
                style={{
                  width: '80px',
                  height: '80px',
                  border: '2px solid rgba(212, 160, 23, 0.3)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  animation: 'pulse 3s ease-in-out infinite',
                }}
              >
                <div 
                  style={{
                    width: '56px',
                    height: '56px',
                    border: '1px solid rgba(212, 160, 23, 0.5)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontSize: '28px' }}>✨</span>
                </div>
              </div>
              <div 
                style={{
                  position: 'absolute',
                  top: '-16px',
                  left: '-16px',
                  right: '-16px',
                  bottom: '-16px',
                  background: 'rgba(212, 160, 23, 0.1)',
                  borderRadius: '50%',
                  filter: 'blur(20px)',
                  zIndex: -1,
                }}
              />
            </div>
          </div>

          {/* Welcome text */}
          <div className="text-center mb-8">
            <h1 
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(32px, 5vw, 40px)',
                fontWeight: 700,
                color: '#d4a017',
                marginBottom: '12px',
                textShadow: '0 0 40px rgba(212, 160, 23, 0.3)',
              }}
            >
              Begin Your Journey
            </h1>
            <p style={{ color: 'rgba(201, 184, 150, 0.6)', fontSize: '16px' }}>
              Create an account to receive your first katha
            </p>
          </div>

          {/* Clerk SignUp with custom styling */}
          <SignIn />

          {/* Trust indicators */}
          <div 
            className="flex items-center justify-center gap-6 mt-8"
            style={{ marginTop: '24px' }}
          >
            {[
              { icon: '🔒', text: 'Secure' },
              { icon: '✓', text: 'Free Forever' },
              { icon: '✉', text: 'No Spam' },
            ].map((item, idx) => (
              <div 
                key={idx}
                className="flex items-center gap-2"
                style={{ color: 'rgba(212, 160, 23, 0.4)', fontSize: '12px' }}
              >
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          {/* Bottom decorative element */}
          <div 
            className="flex items-center justify-center gap-4 mt-8"
            style={{ marginTop: '24px' }}
          >
            <div 
              style={{
                height: '1px',
                width: '64px',
                background: 'linear-gradient(to right, transparent, rgba(212, 160, 23, 0.3))',
              }}
            />
            <span 
              style={{
                color: 'rgba(212, 160, 23, 0.4)',
                fontSize: '12px',
                letterSpacing: '0.2em',
              }}
            >
              ॐ
            </span>
            <div 
              style={{
                height: '1px',
                width: '64px',
                background: 'linear-gradient(to left, transparent, rgba(212, 160, 23, 0.3))',
              }}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer 
        className="fixed bottom-0 left-0 right-0 text-center py-4"
        style={{ background: 'rgba(15, 5, 0, 0.8)' }}
      >
        <p 
          style={{
            color: 'rgba(212, 160, 23, 0.4)',
            fontSize: '12px',
            fontStyle: 'italic',
          }}
        >
          ॐ May these ancient tales illuminate your path
        </p>
      </footer>

      {/* Keyframes */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.02); }
        }
      `}</style>
    </div>
  );
}