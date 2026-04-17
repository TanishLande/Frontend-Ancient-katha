// app/page.tsx (Landing Page - Public)
'use client';

import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/navabr';

export default function LandingPage() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

 
  return (
    <div className="landing-page">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span>✦</span>
            <span>Timeless Wisdom</span>
            <span>✦</span>
          </div>
          <h1>Ancient Stories for the Modern Soul</h1>
          <p className="hero-subtitle">
            Discover sacred tales from the Vedas, Upanishads, and epics that illuminate 
            your path through life's challenges. Let the ancients speak to your present moment.
          </p>
          <div className="hero-cta">
            <Link href="/sign-up" className="btn-hero-primary">
              <span>🪔</span>
              <span>Start Your Journey</span>
            </Link>
            <Link href="#features" className="btn-hero-secondary">
              Explore Wisdom
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="mandala">
            <div className="mandala-ring ring-1"></div>
            <div className="mandala-ring ring-2"></div>
            <div className="mandala-ring ring-3"></div>
            <div className="mandala-center">ॐ</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎭</div>
              <h3>Choose Your Mood</h3>
              <p>Select how you're feeling—anxious, lost, inspired, or curious. The ancient texts respond to your state of mind.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📜</div>
              <h3>Receive Your Katha</h3>
              <p>Our AI draws from thousands of years of wisdom to find the perfect story for your moment.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎙️</div>
              <h3>Listen & Reflect</h3>
              <p>Hear your story narrated with sacred verses (shlokas) and contemplate the eternal wisdom.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🪔</div>
              <h3>Find Your Dharma</h3>
              <p>Each tale reveals a moral—your dharma for the day—to guide your actions with clarity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Moods Preview */}
      <section className="moods-preview">
        <div className="container">
          <h2 className="section-title">Whatever You Feel, There's a Story</h2>
          <div className="moods-showcase">
            <div className="mood-tag">😢 Feeling Sad?</div>
            <div className="mood-tag">😰 Anxious?</div>
            <div className="mood-tag">😤 Angry?</div>
            <div className="mood-tag">🌫️ Lost?</div>
            <div className="mood-tag">💪 Need Motivation?</div>
            <div className="mood-tag">🤔 Curious?</div>
            <div className="mood-tag">😑 Bored?</div>
            <div className="mood-tag">😊 Happy?</div>
          </div>
          <p className="moods-description">
            From the battlefield wisdom of the Gita to the compassion of the Jatakas, 
            find the teaching that speaks to your heart's current calling.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">Voices from the Sangha</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="quote">❝</div>
              <p>"When anxiety overwhelmed me, the story of Arjuna's trembling hands reminded me that even warriors feel fear. This app has become my daily anchor."</p>
              <div className="author">— Priya M.</div>
            </div>
            <div className="testimonial-card">
              <div className="quote">❝</div>
              <p>"I asked about Karna's generosity while feeling selfish. The katha I received changed how I see my own capacity to give."</p>
              <div className="author">— Rahul K.</div>
            </div>
            <div className="testimonial-card">
              <div className="quote">❝</div>
              <p>"The shlokas, the narration, the ancient voices speaking to my modern struggles—this is not an app, it's a sanctuary."</p>
              <div className="author">— Ananya S.</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Begin Your Journey Today</h2>
          <p>Join thousands seeking ancient wisdom for modern living. The stories are waiting.</p>
          <Link href="/sign-up" className="btn-cta">
            <span>✦</span>
            <span>Enter the Sacred Space</span>
            <span>✦</span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo-icon small">ॐ</div>
            <span className="logo-text">Ancient Katha</span>
          </div>
          <div className="footer-links">
            <Link href="/about">About</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <p className="footer-tagline">ॐ May these ancient tales illuminate your path</p>
        </div>
      </footer>

      <style jsx>{`
        .landing-page {
          min-height: 100vh;
          background: #0f0500;
          color: #fdf6e3;
          font-family: 'Poppins', sans-serif;
          background-image: 
            radial-gradient(circle at 20% 50%, rgba(212, 160, 23, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(139, 26, 26, 0.05) 0%, transparent 50%);
        }

        /* Navigation */
        .landing-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(15, 5, 0, 0.9);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(212, 160, 23, 0.2);
          padding: 0 24px;
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 70px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #d4a017, #8b1a1a);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          box-shadow: 0 0 20px rgba(212, 160, 23, 0.3);
        }

        .logo-icon.small {
          width: 32px;
          height: 32px;
          font-size: 16px;
        }

        .logo-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          font-weight: 600;
          color: #d4a017;
          letter-spacing: 1px;
        }

        .nav-actions {
          display: flex;
          gap: 16px;
        }

        .btn-outline {
          padding: 10px 24px;
          border: 1px solid #d4a017;
          color: #d4a017;
          text-decoration: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.3s;
        }

        .btn-outline:hover {
          background: rgba(212, 160, 23, 0.1);
        }

        .btn-primary {
          padding: 10px 24px;
          background: linear-gradient(135deg, #8b1a1a, #a52a2a);
          color: white;
          text-decoration: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          transition: all 0.3s;
          box-shadow: 0 4px 15px rgba(139, 26, 26, 0.3);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(139, 26, 26, 0.4);
        }

        /* Hero Section */
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 100px 24px 60px;
          gap: 60px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .hero-content {
          flex: 1;
          max-width: 600px;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background: rgba(212, 160, 23, 0.1);
          border: 1px solid rgba(212, 160, 23, 0.3);
          border-radius: 50px;
          font-size: 12px;
          color: #d4a017;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 24px;
        }

        .hero h1 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(40px, 5vw, 64px);
          font-weight: 700;
          color: #d4a017;
          margin-bottom: 24px;
          line-height: 1.2;
          text-shadow: 0 0 60px rgba(212, 160, 23, 0.3);
        }

        .hero-subtitle {
          font-size: 18px;
          color: #c9b896;
          line-height: 1.8;
          margin-bottom: 40px;
        }

        .hero-cta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .btn-hero-primary {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 18px 32px;
          background: linear-gradient(135deg, #8b1a1a, #a52a2a);
          color: white;
          text-decoration: none;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          transition: all 0.3s;
          box-shadow: 0 4px 20px rgba(139, 26, 26, 0.3);
        }

        .btn-hero-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 30px rgba(139, 26, 26, 0.4);
        }

        .btn-hero-secondary {
          padding: 18px 32px;
          border: 1px solid rgba(212, 160, 23, 0.5);
          color: #d4a017;
          text-decoration: none;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 500;
          transition: all 0.3s;
        }

        .btn-hero-secondary:hover {
          background: rgba(212, 160, 23, 0.1);
          border-color: #d4a017;
        }

        /* Mandala Visual */
        .hero-visual {
          flex: 0 0 400px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mandala {
          position: relative;
          width: 350px;
          height: 350px;
        }

        .mandala-ring {
          position: absolute;
          border: 2px solid rgba(212, 160, 23, 0.3);
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .ring-1 {
          width: 100%;
          height: 100%;
          border-color: rgba(212, 160, 23, 0.2);
          animation: rotate 30s linear infinite;
        }

        .ring-2 {
          width: 70%;
          height: 70%;
          border-color: rgba(212, 160, 23, 0.4);
          border-style: dashed;
          animation: rotate-reverse 20s linear infinite;
        }

        .ring-3 {
          width: 40%;
          height: 40%;
          border-color: rgba(139, 26, 26, 0.5);
          animation: rotate 15s linear infinite;
        }

        .mandala-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 48px;
          color: #d4a017;
          text-shadow: 0 0 30px rgba(212, 160, 23, 0.5);
        }

        @keyframes rotate {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @keyframes rotate-reverse {
          from { transform: translate(-50%, -50%) rotate(360deg); }
          to { transform: translate(-50%, -50%) rotate(0deg); }
        }

        /* Sections Common */
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .section-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 42px;
          color: #d4a017;
          text-align: center;
          margin-bottom: 60px;
        }

        /* Features Section */
        .features {
          padding: 100px 0;
          background: linear-gradient(180deg, transparent 0%, rgba(212, 160, 23, 0.03) 50%, transparent 100%);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 32px;
        }

        .feature-card {
          background: rgba(26, 10, 0, 0.8);
          border: 1px solid rgba(212, 160, 23, 0.2);
          border-radius: 16px;
          padding: 40px 32px;
          text-align: center;
          transition: all 0.3s;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          border-color: rgba(212, 160, 23, 0.4);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        }

        .feature-icon {
          font-size: 48px;
          margin-bottom: 20px;
        }

        .feature-card h3 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          color: #fdf6e3;
          margin-bottom: 12px;
        }

        .feature-card p {
          color: #8b7355;
          font-size: 15px;
          line-height: 1.6;
        }

        /* Moods Preview */
        .moods-preview {
          padding: 100px 0;
        }

        .moods-showcase {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 16px;
          margin-bottom: 40px;
        }

        .mood-tag {
          padding: 16px 24px;
          background: rgba(139, 26, 26, 0.2);
          border: 1px solid rgba(139, 26, 26, 0.4);
          border-radius: 50px;
          font-size: 16px;
          color: #c9b896;
          transition: all 0.3s;
        }

        .mood-tag:hover {
          background: rgba(139, 26, 26, 0.4);
          transform: scale(1.05);
        }

        .moods-description {
          text-align: center;
          color: #8b7355;
          font-size: 18px;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.8;
        }

        /* Testimonials */
        .testimonials {
          padding: 100px 0;
          background: linear-gradient(180deg, transparent 0%, rgba(139, 26, 26, 0.03) 50%, transparent 100%);
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 32px;
        }

        .testimonial-card {
          background: rgba(26, 10, 0, 0.8);
          border: 1px solid rgba(212, 160, 23, 0.2);
          border-radius: 16px;
          padding: 40px;
          position: relative;
        }

        .quote {
          font-size: 60px;
          color: rgba(212, 160, 23, 0.2);
          line-height: 1;
          margin-bottom: 20px;
        }

        .testimonial-card p {
          color: #c9b896;
          font-size: 16px;
          line-height: 1.8;
          font-style: italic;
          margin-bottom: 20px;
        }

        .author {
          color: #d4a017;
          font-weight: 600;
          font-size: 14px;
        }

        /* CTA Section */
        .cta-section {
          padding: 120px 0;
          text-align: center;
          background: radial-gradient(circle at center, rgba(212, 160, 23, 0.1) 0%, transparent 70%);
        }

        .cta-section h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 48px;
          color: #d4a017;
          margin-bottom: 20px;
        }

        .cta-section p {
          color: #8b7355;
          font-size: 18px;
          margin-bottom: 40px;
        }

        .btn-cta {
          display: inline-flex;
          align-items: center;
          gap: 16px;
          padding: 20px 48px;
          background: linear-gradient(135deg, #d4a017, #b8860b);
          color: #0f0500;
          text-decoration: none;
          border-radius: 50px;
          font-size: 18px;
          font-weight: 700;
          transition: all 0.3s;
          box-shadow: 0 10px 40px rgba(212, 160, 23, 0.3);
        }

        .btn-cta:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 50px rgba(212, 160, 23, 0.4);
        }

        /* Footer */
        .landing-footer {
          border-top: 1px solid rgba(212, 160, 23, 0.2);
          padding: 60px 24px;
          background: rgba(15, 5, 0, 0.8);
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .footer-brand .logo-text {
          font-size: 20px;
        }

        .footer-links {
          display: flex;
          gap: 32px;
        }

        .footer-links a {
          color: #8b7355;
          text-decoration: none;
          font-size: 14px;
          transition: color 0.3s;
        }

        .footer-links a:hover {
          color: #d4a017;
        }

        .footer-tagline {
          color: #8b7355;
          font-size: 13px;
          font-style: italic;
        }

        /* Responsive */
        @media (max-width: 968px) {
          .hero {
            flex-direction: column;
            text-align: center;
            gap: 40px;
          }

          .hero-visual {
            flex: 0 0 auto;
          }

          .mandala {
            width: 250px;
            height: 250px;
          }

          .hero-cta {
            justify-content: center;
          }

          .features-grid,
          .testimonials-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .nav-actions {
            gap: 8px;
          }

          .btn-outline,
          .btn-primary {
            padding: 8px 16px;
            font-size: 13px;
          }

          .hero h1 {
            font-size: 32px;
          }

          .section-title {
            font-size: 32px;
          }

          .mood-tag {
            padding: 12px 20px;
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
}