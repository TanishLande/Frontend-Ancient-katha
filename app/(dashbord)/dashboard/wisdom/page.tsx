"use client"

import { useState } from 'react';

const SHLOKAS = [
  {
    text: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन",
    translation: "You have the right to perform your duty, but you are not entitled to the fruits of action.",
    source: "Bhagavad Gita, Chapter 2, Verse 47",
    meaning: "Focus on your actions, not the outcomes. Do your best without attachment to results."
  },
  {
    text: "विद्या ददाति विनयं विनयाद्याति पात्रताम्",
    translation: "Knowledge bestows humility; from humility, one attains worthiness.",
    source: "Hitopadesha",
    meaning: "True wisdom makes you humble. Humility opens doors to greater understanding."
  },
  {
    text: "अहिंसा परमो धर्मः",
    translation: "Non-violence is the highest duty.",
    source: "Mahabharata",
    meaning: "Ahimsa (non-violence) is not just avoiding physical harm, but also speech and thoughts."
  },
  {
    text: "सत्यं शिवं सुन्दरम्",
    translation: "Truth, goodness, and beauty are one.",
    source: "Upanishads",
    meaning: "In the ultimate reality, truth, righteousness, and beauty are inseparable."
  },
  {
    text: "दुःखं तथा सुखं चैव तुल्ये मत्वा सुखेचर",
    translation: "Considering pain and pleasure alike, engage in your prescribed duties.",
    source: "Bhagavad Gita, Chapter 2, Verse 38",
    meaning: "Rise above dualities like pleasure and pain to perform your dharma."
  },
  {
    text: "योगस्थः कुरु कर्माणि",
    translation: "Established in Yoga, perform actions.",
    source: "Bhagavad Gita, Chapter 2, Verse 48",
    meaning: "Be steadfast in yoga (union with the divine) while performing your worldly duties."
  },
  {
    text: "प्रजहाति यदा कामान् सर्वान् शीमतः पृथक्",
    translation: "When the wise cast off all desires, they attain the supreme goal of life.",
    source: "Bhagavad Gita, Chapter 2, Verse 51",
    meaning: "Detachment from worldly desires leads to spiritual liberation."
  },
  {
    text: "यत्र धर्मस्तत्र जयः",
    translation: "Where there is dharma, there is victory.",
    source: "Mahabharata",
    meaning: "Righteousness always prevails. Truth and justice are ultimately triumphant."
  }
];

function getDailyShloka(): typeof SHLOKAS[0] {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  return SHLOKAS[dayOfYear % SHLOKAS.length];
}

export default function WisdomPage() {
  const dailyShloka = getDailyShloka();
  const [copied, setCopied] = useState(false);

  function copyShloka() {
    navigator.clipboard.writeText(`${dailyShloka.text}\n\n"${dailyShloka.translation}"\n— ${dailyShloka.source}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="wisdom-page">
      <div className="container">
        <div className="hero">
          <span className="hero-icon">🪔</span>
          <h1>Daily Wisdom</h1>
          <p>Receive your daily shloka and timeless teachings from the ancient texts.</p>
        </div>

        <div className="wisdom-card">
          <div className="card-date">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>

          <div className="divider">
            <span>✦</span>
          </div>

          <div className="shloka-section">
            <div className="sanskrit-label">Sanskrit</div>
            <div className="shloka-text">{dailyShloka.text}</div>
          </div>

          <div className="translation-section">
            <div className="translation-label">English Translation</div>
            <div className="translation-text">"{dailyShloka.translation}"</div>
          </div>

          <div className="source-tag">
            <span>📜</span>
            <span>{dailyShloka.source}</span>
          </div>

          <div className="meaning-section">
            <div className="meaning-label">Contemporary Wisdom</div>
            <p className="meaning-text">{dailyShloka.meaning}</p>
          </div>

          <button className="share-btn" onClick={copyShloka}>
            {copied ? '✓ Copied!' : '📋 Copy Wisdom'}
          </button>
        </div>

        <div className="reflection-section">
          <h2>Ponder Upon</h2>
          <div className="reflection-cards">
            <div className="reflection-card">
              <div className="reflection-icon">🤔</div>
              <div className="reflection-q">How does this wisdom apply to your life today?</div>
            </div>
            <div className="reflection-card">
              <div className="reflection-icon">💭</div>
              <div className="reflection-q">What attachment is this teaching helping you release?</div>
            </div>
            <div className="reflection-card">
              <div className="reflection-icon">🛤️</div>
              <div className="reflection-q">What action does this truth call you to take?</div>
            </div>
          </div>
        </div>

        <div className="more-wisdom">
          <h2>More Ancient Wisdom</h2>
          <div className="wisdom-grid">
            {SHLOKAS.filter(s => s.text !== dailyShloka.text).slice(0, 3).map((shloka, i) => (
              <div key={i} className="wisdom-mini-card">
                <div className="mini-sanskrit">{shloka.text}</div>
                <div className="mini-translation">"{shloka.translation}"</div>
                <div className="mini-source">{shloka.source}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .wisdom-page {
          min-height: 100vh;
          padding: 90px 24px 80px;
          background: 
            radial-gradient(ellipse 80% 50% at 50% -10%, rgba(212,160,23,0.08) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 90%, rgba(139,26,26,0.07) 0%, transparent 55%),
            #0a0400;
        }
        .container {
          max-width: 800px;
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
          font-size: 16px;
          color: #c9b896;
          margin: 0;
          font-weight: 300;
        }
        
        .wisdom-card {
          background: linear-gradient(180deg, rgba(212,160,23,0.08) 0%, rgba(139,26,26,0.06) 100%);
          border: 1px solid rgba(212,160,23,0.3);
          border-radius: 24px;
          padding: 48px;
          text-align: center;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3), 0 0 40px rgba(212,160,23,0.05);
        }
        .card-date {
          font-size: 13px;
          color: #6b5c3e;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 16px;
        }
        .divider {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin: 24px 0;
          color: rgba(212,160,23,0.4);
        }
        .divider::before, .divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(212,160,23,0.3), transparent);
        }
        
        .shloka-section {
          margin-bottom: 32px;
        }
        .sanskrit-label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(212,160,23,0.6);
          margin-bottom: 12px;
        }
        .shloka-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(24px, 4vw, 36px);
          font-weight: 500;
          color: #fde68a;
          line-height: 1.5;
          text-shadow: 0 0 30px rgba(245,158,11,0.2);
        }
        
        .translation-section {
          background: rgba(212,160,23,0.06);
          border: 1px solid rgba(212,160,23,0.15);
          border-radius: 16px;
          padding: 28px 32px;
          margin-bottom: 24px;
        }
        .translation-label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(212,160,23,0.6);
          margin-bottom: 12px;
        }
        .translation-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          font-style: italic;
          color: #fdf6e3;
          line-height: 1.6;
        }
        
        .source-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(139,92,246,0.1);
          border: 1px solid rgba(139,92,246,0.2);
          border-radius: 999px;
          padding: 8px 16px;
          font-size: 12px;
          color: #a78bfa;
          margin-bottom: 32px;
        }
        
        .meaning-section {
          background: linear-gradient(135deg, rgba(52,211,153,0.08) 0%, rgba(52,211,153,0.02) 100%);
          border: 1px solid rgba(52,211,153,0.2);
          border-radius: 16px;
          padding: 28px 32px;
          margin-bottom: 28px;
        }
        .meaning-label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #34d399;
          margin-bottom: 12px;
        }
        .meaning-text {
          font-size: 15px;
          line-height: 1.8;
          color: #c9b896;
          margin: 0;
        }
        
        .share-btn {
          background: linear-gradient(135deg, rgba(212,160,23,0.15) 0%, rgba(212,160,23,0.08) 100%);
          border: 1px solid rgba(212,160,23,0.3);
          border-radius: 12px;
          padding: 14px 28px;
          color: #d4a017;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s;
        }
        .share-btn:hover {
          background: rgba(212,160,23,0.2);
          transform: translateY(-2px);
        }
        
        .reflection-section {
          margin-top: 64px;
          text-align: center;
        }
        .reflection-section h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 32px;
          color: #d4a017;
          margin-bottom: 32px;
        }
        .reflection-cards {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .reflection-card {
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(212,160,23,0.04);
          border: 1px solid rgba(212,160,23,0.15);
          border-radius: 16px;
          padding: 24px;
          text-align: left;
        }
        .reflection-icon {
          font-size: 28px;
          flex-shrink: 0;
        }
        .reflection-q {
          font-size: 15px;
          color: #c9b896;
          line-height: 1.6;
        }
        
        .more-wisdom {
          margin-top: 64px;
          text-align: center;
        }
        .more-wisdom h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 28px;
          color: #d4a017;
          margin-bottom: 24px;
        }
        .wisdom-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }
        .wisdom-mini-card {
          background: rgba(26,10,0,0.6);
          border: 1px solid rgba(212,160,23,0.15);
          border-radius: 16px;
          padding: 24px;
          text-align: left;
        }
        .mini-sanskrit {
          font-family: 'Cormorant Garamond', serif;
          font-size: 16px;
          color: #fde68a;
          margin-bottom: 12px;
          line-height: 1.4;
        }
        .mini-translation {
          font-size: 12px;
          color: #9b8b6a;
          font-style: italic;
          line-height: 1.5;
          margin-bottom: 12px;
        }
        .mini-source {
          font-size: 10px;
          color: rgba(212,160,23,0.5);
          letter-spacing: 1px;
        }
        
        @media (max-width: 640px) {
          .wisdom-page { padding: 80px 16px 60px; }
          .wisdom-card { padding: 32px 24px; }
          .translation-section, .meaning-section { padding: 20px; }
        }
      `}</style>
    </div>
  );
}
