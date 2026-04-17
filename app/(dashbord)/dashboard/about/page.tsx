"use client"

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="container">
        <div className="hero">
          <span className="hero-icon">🪔</span>
          <h1>About Ancient Katha</h1>
          <p>Reviving timeless wisdom for the modern seeker</p>
        </div>

        <div className="intro-section">
          <p className="intro-text">
            Ancient Katha is a sanctuary where the profound teachings of Indian scriptures 
            meet the challenges of contemporary life. We believe that the wisdom of the 
            Vedas, Upanishads, and epics is not confined to ancient texts—it lives, 
            breathes, and guides us today.
          </p>
        </div>

        <div className="divider">
          <span>✦</span>
        </div>

        <div className="philosophy-grid">
          <div className="philosophy-card">
            <div className="philosophy-icon">📿</div>
            <h3>Our Purpose</h3>
            <p>
              We bridge the gap between ancient wisdom and modern challenges. Every story 
              (katha), every shloka, every teaching is carefully selected to address the 
              real struggles of today's seeker.
            </p>
          </div>
          <div className="philosophy-card">
            <div className="philosophy-icon">🕉️</div>
            <h3>Our Sources</h3>
            <p>
              Our wisdom draws from the vast ocean of Hindu scriptures—the Bhagavad Gita, 
              Upanishads, Mahabharata, Ramayana, Puranas, and the wisdom of ancient rishis 
              who understood the eternal nature of dharma.
            </p>
          </div>
          <div className="philosophy-card">
            <div className="philosophy-icon">🔥</div>
            <h3>Our Mission</h3>
            <p>
              To make ancient wisdom accessible, relevant, and transformative. We believe 
              that within every story lies the seed of transformation—that by hearing the 
              ancients, we can find clarity for our present journey.
            </p>
          </div>
        </div>

        <div className="features-section">
          <h2>What We Offer</h2>
          
          <div className="feature-item">
            <div className="feature-number">01</div>
            <div className="feature-content">
              <h3>Personalized Katha</h3>
              <p>
                Share your mood and current situation. Receive a story crafted from thousands 
                of years of wisdom that speaks directly to your heart's need.
              </p>
            </div>
          </div>
          
          <div className="feature-item">
            <div className="feature-number">02</div>
            <div className="feature-content">
              <h3>Guided Narration</h3>
              <p>
                Listen to your story with sacred shlokas beautifully narrated. Let the 
                ancient voices guide your meditation and reflection.
              </p>
            </div>
          </div>
          
          <div className="feature-item">
            <div className="feature-number">03</div>
            <div className="feature-content">
              <h3>Daily Wisdom</h3>
              <p>
                Receive a fresh shloka each day with its translation and contemporary 
                meaning. Start your day anchored in eternal truth.
              </p>
            </div>
          </div>
          
          <div className="feature-item">
            <div className="feature-number">04</div>
            <div className="feature-content">
              <h3>Story Archive</h3>
              <p>
                Your personal collection of wisdom. Every katha you receive is saved, 
                allowing you to revisit and reflect on the teachings that moved you.
              </p>
            </div>
          </div>
        </div>

        <div className="values-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🙏</div>
              <div className="value-title">Dharma</div>
              <div className="value-desc">Righteousness in action, speech, and thought</div>
            </div>
            <div className="value-card">
              <div className="value-icon">🕊️</div>
              <div className="value-title">Ahimsa</div>
              <div className="value-desc">Non-violence in every interaction</div>
            </div>
            <div className="value-card">
              <div className="value-icon">📖</div>
              <div className="value-title">Satya</div>
              <div className="value-desc">Truthfulness in our words and work</div>
            </div>
            <div className="value-card">
              <div className="value-icon">🌟</div>
              <div className="value-title">Sadhana</div>
              <div className="value-desc">Dedicated practice leading to self-realization</div>
            </div>
          </div>
        </div>

        <div className="quote-section">
          <div className="quote-mark">❝</div>
          <blockquote>
            The soul is neither born nor does it die. It is eternal, everlasting, and ancient. 
            It is not destroyed when the body is destroyed.
          </blockquote>
          <div className="quote-source">— Bhagavad Gita, Chapter 2, Verse 20</div>
        </div>

        <div className="team-section">
          <h2>The Team</h2>
          <p className="team-intro">
            We are seekers, students, and storytellers united by a passion to share the 
            timeless wisdom of our ancestors with the modern world.
          </p>
          <div className="team-note">
            <span>🪔</span>
            <p>
              Ancient Katha is more than an app—it's a practice. Every story shared, every 
              shloka contemplated, every moment of reflection brings us closer to the wisdom 
              that has guided humanity for millennia.
            </p>
          </div>
        </div>

        <div className="contact-section">
          <h2>Connect With Us</h2>
          <p>
            Have questions, suggestions, or stories to share? We'd love to hear from you.
          </p>
          <div className="contact-info">
            <div className="contact-item">
              <span>📧</span>
              <span>wisdom@ancientkatha.com</span>
            </div>
            <div className="contact-item">
              <span>🌐</span>
              <span>@ancientkatha</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-page {
          min-height: 100vh;
          padding: 90px 24px 80px;
          background: 
            radial-gradient(ellipse 80% 50% at 50% -10%, rgba(212,160,23,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 90%, rgba(139,26,26,0.05) 0%, transparent 55%),
            #0a0400;
        }
        .container {
          max-width: 900px;
          margin: 0 auto;
        }
        
        .hero {
          text-align: center;
          padding: 48px 0 40px;
        }
        .hero-icon {
          font-size: 56px;
          display: block;
          margin-bottom: 16px;
          filter: drop-shadow(0 0 20px rgba(212,160,23,0.4));
        }
        .hero h1 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(36px, 6vw, 52px);
          font-weight: 600;
          color: #d4a017;
          margin: 0 0 12px;
          letter-spacing: 1px;
        }
        .hero p {
          font-size: 18px;
          color: #c9b896;
          margin: 0;
          font-weight: 300;
          font-style: italic;
        }
        
        .intro-section {
          max-width: 700px;
          margin: 0 auto;
          text-align: center;
        }
        .intro-text {
          font-size: 17px;
          line-height: 1.9;
          color: #c9b896;
          font-weight: 300;
        }
        
        .divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin: 48px 0;
          color: rgba(212,160,23,0.4);
        }
        .divider::before, .divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(212,160,23,0.3), transparent);
        }
        
        .philosophy-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 24px;
          margin-bottom: 64px;
        }
        .philosophy-card {
          background: linear-gradient(180deg, rgba(212,160,23,0.06) 0%, rgba(139,26,26,0.04) 100%);
          border: 1px solid rgba(212,160,23,0.2);
          border-radius: 20px;
          padding: 32px;
          text-align: center;
          transition: all 0.3s;
        }
        .philosophy-card:hover {
          transform: translateY(-4px);
          border-color: rgba(212,160,23,0.4);
          box-shadow: 0 12px 40px rgba(0,0,0,0.2);
        }
        .philosophy-icon {
          font-size: 40px;
          margin-bottom: 16px;
        }
        .philosophy-card h3 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          color: #d4a017;
          margin: 0 0 12px;
        }
        .philosophy-card p {
          font-size: 14px;
          color: #9b8b6a;
          line-height: 1.7;
          margin: 0;
        }
        
        .features-section {
          margin-bottom: 64px;
        }
        .features-section h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 32px;
          color: #d4a017;
          text-align: center;
          margin-bottom: 40px;
        }
        .feature-item {
          display: flex;
          gap: 24px;
          margin-bottom: 32px;
          padding: 24px;
          background: rgba(26,10,0,0.4);
          border: 1px solid rgba(212,160,23,0.1);
          border-radius: 16px;
        }
        .feature-number {
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, rgba(212,160,23,0.2), rgba(212,160,23,0.1));
          border: 1px solid rgba(212,160,23,0.3);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Cormorant Garamond', serif;
          font-size: 20px;
          font-weight: 600;
          color: #d4a017;
        }
        .feature-content h3 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 20px;
          color: #fdf6e3;
          margin: 0 0 8px;
        }
        .feature-content p {
          font-size: 14px;
          color: #9b8b6a;
          line-height: 1.7;
          margin: 0;
        }
        
        .values-section {
          margin-bottom: 64px;
          text-align: center;
        }
        .values-section h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 32px;
          color: #d4a017;
          margin-bottom: 32px;
        }
        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 20px;
        }
        .value-card {
          background: linear-gradient(135deg, rgba(139,92,246,0.08) 0%, rgba(139,92,246,0.02) 100%);
          border: 1px solid rgba(139,92,246,0.2);
          border-radius: 16px;
          padding: 28px 20px;
          transition: all 0.3s;
        }
        .value-card:hover {
          transform: translateY(-4px);
          border-color: rgba(139,92,246,0.4);
        }
        .value-icon {
          font-size: 32px;
          margin-bottom: 12px;
        }
        .value-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          color: #a78bfa;
          margin-bottom: 8px;
        }
        .value-desc {
          font-size: 13px;
          color: #9b8b6a;
          line-height: 1.5;
        }
        
        .quote-section {
          background: linear-gradient(180deg, rgba(212,160,23,0.08) 0%, rgba(212,160,23,0.03) 100%);
          border: 1px solid rgba(212,160,23,0.2);
          border-radius: 24px;
          padding: 48px;
          text-align: center;
          margin-bottom: 64px;
          position: relative;
        }
        .quote-mark {
          font-size: 60px;
          color: rgba(212,160,23,0.2);
          line-height: 1;
          margin-bottom: 16px;
        }
        .quote-section blockquote {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          font-style: italic;
          color: #fdf6e3;
          line-height: 1.6;
          margin: 0 0 20px;
        }
        .quote-source {
          font-size: 13px;
          color: #d4a017;
          letter-spacing: 1px;
        }
        
        .team-section {
          margin-bottom: 64px;
          text-align: center;
        }
        .team-section h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 32px;
          color: #d4a017;
          margin-bottom: 16px;
        }
        .team-intro {
          font-size: 16px;
          color: #9b8b6a;
          line-height: 1.7;
          max-width: 600px;
          margin: 0 auto 32px;
        }
        .team-note {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          background: rgba(139,26,26,0.1);
          border: 1px solid rgba(139,26,26,0.2);
          border-radius: 16px;
          padding: 28px;
          text-align: left;
          max-width: 600px;
          margin: 0 auto;
        }
        .team-note span {
          font-size: 28px;
          flex-shrink: 0;
        }
        .team-note p {
          font-size: 14px;
          color: #c9b896;
          line-height: 1.7;
          margin: 0;
        }
        
        .contact-section {
          text-align: center;
          padding-top: 32px;
          border-top: 1px solid rgba(212,160,23,0.1);
        }
        .contact-section h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 28px;
          color: #d4a017;
          margin-bottom: 12px;
        }
        .contact-section > p {
          font-size: 15px;
          color: #9b8b6a;
          margin-bottom: 24px;
        }
        .contact-info {
          display: flex;
          justify-content: center;
          gap: 32px;
          flex-wrap: wrap;
        }
        .contact-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #c9b896;
          font-size: 14px;
        }
        
        @media (max-width: 640px) {
          .about-page { padding: 80px 16px 60px; }
          .feature-item { flex-direction: column; gap: 16px; }
          .quote-section { padding: 32px 24px; }
          .quote-section blockquote { font-size: 20px; }
        }
      `}</style>
    </div>
  );
}
