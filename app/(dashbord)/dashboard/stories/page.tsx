"use client"

import { useState, useEffect, useRef } from 'react';
import { useUser } from '@clerk/nextjs';

interface SavedStory {
  id: string;
  mood: string;
  userText: string | null;
  title: string | null;
  shloka: string | null;
  story: string;
  situationMirror: string | null;
  howToHandle: string;
  moral: string | null;
  createdAt: string;
}

interface StoryStep {
  step: number;
  title: string;
  description: string;
}

interface StorySection {
  title: string;
  shloka: string;
  story: string;
  situation_mirror: string;
  how_to_handle: StoryStep[];
  moral: string;
}

interface TranslatedStory {
  title: string;
  shloka: string;
  story: string;
  situation_mirror: string;
  how_to_handle: StoryStep[];
  moral: string;
}

const MOODS = [
  { id: 'happy', emoji: '😊', label: 'Happy' },
  { id: 'sad', emoji: '😢', label: 'Sad' },
  { id: 'anxious', emoji: '😰', label: 'Anxious' },
  { id: 'angry', emoji: '😤', label: 'Angry' },
  { id: 'motivated', emoji: '🔥', label: 'Motivated' },
  { id: 'neutral', emoji: '🌫️', label: 'Neutral' },
  { id: 'bored', emoji: '😴', label: 'Bored' },
  { id: 'curious', emoji: '🔮', label: 'Curious' },
] as const;

const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'Hindi', flag: '🇮🇳' },
  { code: 'ta', label: 'Tamil', flag: '🇮🇳' },
  { code: 'te', label: 'Telugu', flag: '🇮🇳' },
  { code: 'kn', label: 'Kannada', flag: '🇮🇳' },
  { code: 'ml', label: 'Malayalam', flag: '🇮🇳' },
  { code: 'mr', label: 'Marathi', flag: '🇮🇳' },
  { code: 'bn', label: 'Bengali', flag: '🇮🇳' },
  { code: 'gu', label: 'Gujarati', flag: '🇮🇳' },
  { code: 'pa', label: 'Punjabi', flag: '🇮🇳' },
  { code: 'es', label: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', label: 'French', flag: '🇫🇷' },
  { code: 'de', label: 'German', flag: '🇩🇪' },
  { code: 'zh', label: 'Chinese', flag: '🇨🇳' },
  { code: 'ja', label: 'Japanese', flag: '🇯🇵' },
  { code: 'ko', label: 'Korean', flag: '🇰🇷' },
  { code: 'ar', label: 'Arabic', flag: '🇸🇦' },
  { code: 'pt', label: 'Portuguese', flag: '🇵🇹' },
  { code: 'ru', label: 'Russian', flag: '🇷🇺' },
  { code: 'id', label: 'Indonesian', flag: '🇮🇩' },
];

function buildNarration(story: StorySection): string {
  const steps = story.how_to_handle
    .map(s => `Step ${s.step}${s.title ? ': ' + s.title : ''}. ${s.description}`)
    .join(' ... ');
  return [
    story.title ? `${story.title}.` : '',
    story.shloka ? `Shloka. ${story.shloka}` : '',
    story.story ? `The Story. ${story.story}` : '',
    story.situation_mirror ? `Your Situation Mirror. ${story.situation_mirror}` : '',
    steps ? `How to Handle It. ${steps}` : '',
    story.moral ? `Dharma — the timeless lesson. ${story.moral}` : '',
  ].filter(Boolean).join(' ... ');
}

export default function StoriesPage() {
  const { isSignedIn, isLoaded } = useUser();
  const [stories, setStories] = useState<SavedStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStory, setSelectedStory] = useState<StorySection | null>(null);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [selectedUserText, setSelectedUserText] = useState<string>('');

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceIdx, setSelectedVoiceIdx] = useState(0);
  const [rate, setRate] = useState(0.88);
  const [pitch, setPitch] = useState(1.0);
  const [voiceReady, setVoiceReady] = useState(false);
  const uttRef = useRef<SpeechSynthesisUtterance | null>(null);

  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [translatedStory, setTranslatedStory] = useState<TranslatedStory | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const [translateProgress, setTranslateProgress] = useState(0);
  const [translateError, setTranslateError] = useState<string | null>(null);

  useEffect(() => {
    if (isSignedIn) {
      fetchStories();
    }
  }, [isSignedIn]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    const load = () => {
      const v = window.speechSynthesis.getVoices();
      if (v.length) {
        const en = v.filter(x => x.lang.startsWith('en'));
        setVoices(en.length ? en : v);
        setVoiceReady(true);
      }
    };
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => { window.speechSynthesis.onvoiceschanged = null; };
  }, []);

  useEffect(() => {
    return () => { window.speechSynthesis?.cancel(); };
  }, []);

  async function fetchStories() {
    try {
      const res = await fetch('/api/stories');
      if (res.ok) {
        const data = await res.json();
        setStories(data);
      }
    } catch (e) {
      console.error('Error fetching stories:', e);
    } finally {
      setLoading(false);
    }
  }

  function getMoodInfo(moodId: string) {
    return MOODS.find(m => m.id === moodId) || { emoji: '📖', label: moodId };
  }

  function loadStory(saved: SavedStory) {
    const howToHandle = typeof saved.howToHandle === 'string'
      ? JSON.parse(saved.howToHandle)
      : saved.howToHandle;

    setSelectedStory({
      title: saved.title || '',
      shloka: saved.shloka || '',
      story: saved.story,
      situation_mirror: saved.situationMirror || '',
      how_to_handle: howToHandle,
      moral: saved.moral || '',
    });
    setSelectedMood(saved.mood);
    setSelectedUserText(saved.userText || '');
    setSelectedLanguage('en');
    setTranslatedStory(null);
    setShowOriginal(false);
    window.speechSynthesis?.cancel();
  }

  function closeStory() {
    window.speechSynthesis?.cancel();
    setSelectedStory(null);
    setSelectedMood(null);
    setSelectedUserText('');
    setTranslatedStory(null);
    setSelectedLanguage('en');
    setShowOriginal(false);
  }

  function stopSpeech() {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
  }

  function startSpeech() {
    if (!selectedStory) return;
    stopSpeech();
    const displayStory = selectedLanguage !== 'en' && translatedStory && !showOriginal ? translatedStory : selectedStory;
    const narration = buildNarration(displayStory);
    const utt = new SpeechSynthesisUtterance(narration);
    utt.rate = rate;
    utt.pitch = pitch;
    utt.volume = 1;
    if (voices[selectedVoiceIdx]) utt.voice = voices[selectedVoiceIdx];
    utt.onstart = () => { setIsPlaying(true); setIsPaused(false); };
    utt.onpause = () => { setIsPaused(true); };
    utt.onresume = () => { setIsPaused(false); };
    utt.onend = () => { setIsPlaying(false); setIsPaused(false); };
    utt.onerror = () => { setIsPlaying(false); setIsPaused(false); };
    uttRef.current = utt;
    window.speechSynthesis.speak(utt);
  }

  function togglePause() {
    if (!isPlaying) return;
    if (isPaused) { window.speechSynthesis.resume(); setIsPaused(false); }
    else { window.speechSynthesis.pause(); setIsPaused(true); }
  }

  async function translateText(text: string, targetLang: string): Promise<string> {
    if (!text || targetLang === 'en') return text;
    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, source: 'en', target: targetLang }),
      });
      if (res.ok) {
        const data = await res.json();
        return data.translatedText || text;
      }
    } catch (err) {
      console.error('Translation fetch error:', err);
    }
    return text;
  }

  async function translateStory(targetLang: string) {
    if (!selectedStory || targetLang === 'en') {
      setTranslatedStory(null);
      setTranslateProgress(0);
      return;
    }
    setIsTranslating(true);
    setTranslateProgress(0);
    setTranslateError(null);
    setShowOriginal(false);
    
    try {
      const totalParts = 5 + selectedStory.how_to_handle.length;
      let completedParts = 0;
      const updateProgress = () => {
        completedParts++;
        setTranslateProgress(Math.round((completedParts / totalParts) * 100));
      };

      const [title, shloka, storyText, situationMirror, moral] = await Promise.all([
        translateText(selectedStory.title, targetLang).then(r => { updateProgress(); return r; }),
        translateText(selectedStory.shloka, targetLang).then(r => { updateProgress(); return r; }),
        translateText(selectedStory.story, targetLang).then(r => { updateProgress(); return r; }),
        translateText(selectedStory.situation_mirror, targetLang).then(r => { updateProgress(); return r; }),
        translateText(selectedStory.moral, targetLang).then(r => { updateProgress(); return r; }),
      ]);
      const translatedSteps = await Promise.all(
        selectedStory.how_to_handle.map(async (step) => {
          const [title, description] = await Promise.all([
            translateText(step.title, targetLang).then(r => { updateProgress(); return r; }),
            translateText(step.description, targetLang).then(r => { updateProgress(); return r; }),
          ]);
          return { ...step, title, description };
        })
      );
      setTranslatedStory({
        title, shloka, story: storyText, situation_mirror: situationMirror,
        how_to_handle: translatedSteps, moral,
      });
    } catch (error) {
      console.error('Translation error:', error);
      setTranslateError('Translation failed. Please try again.');
    } finally {
      setIsTranslating(false);
    }
  }

  function handleLanguageChange(lang: string) {
    setSelectedLanguage(lang);
    if (lang === 'en') {
      setTranslatedStory(null);
      setShowOriginal(false);
    } else {
      translateStory(lang);
      setShowOriginal(false);
    }
  }

  if (!isLoaded) {
    return (
      <div className="stories-page">
        <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
          <p style={{ color: '#c9b896' }}>Loading...</p>
        </div>
      </div>
    );
  }

  if (!isSignedIn) {
    return (
      <div className="stories-page">
        <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '32px', color: '#d4a017', marginBottom: '16px' }}>
            Please Sign In
          </h1>
          <p style={{ color: '#c9b896' }}>Sign in to view your saved stories.</p>
        </div>
      </div>
    );
  }

  if (selectedStory) {
    const displayStory = selectedLanguage !== 'en' && translatedStory && !showOriginal ? translatedStory : selectedStory;
    const activeMood = getMoodInfo(selectedMood || '');

    return (
      <div className="story-detail-page">
        <div className="story-detail-container">
          <button className="back-btn" onClick={closeStory}>← Back to Stories</button>

          <div className="voice-player">
            <div className="voice-top">
              <div className="voice-title">🎙️ Story Narration</div>
              <div className="voice-controls">
                <button className="v-btn v-play" onClick={startSpeech} disabled={!voiceReady} title={isPlaying ? 'Restart' : 'Play'}>
                  {isPlaying ? '↺' : '▶'}
                </button>
                <button className="v-btn v-sec" onClick={togglePause} disabled={!isPlaying} title={isPaused ? 'Resume' : 'Pause'}>
                  {isPaused ? '▶' : '⏸'}
                </button>
                <button className="v-btn v-sec" onClick={stopSpeech} disabled={!isPlaying && !isPaused} title="Stop">⏹</button>
              </div>
            </div>
            <div className="voice-settings">
              {voices.length > 0 && (
                <div className="v-setting" style={{ minWidth: '190px' }}>
                  <span className="v-setting-label">Voice</span>
                  <select className="voice-select" value={selectedVoiceIdx} onChange={e => setSelectedVoiceIdx(Number(e.target.value))}>
                    {voices.map((v, i) => <option key={i} value={i}>{v.name.replace(/Microsoft |Google /, '')}</option>)}
                  </select>
                </div>
              )}
              <div className="v-setting">
                <span className="v-setting-label">Speed</span>
                <div className="range-row">
                  <input type="range" className="v-range" min={0.5} max={1.8} step={0.05} value={rate}
                    style={{ '--pct': `${((rate - 0.5) / 1.3) * 100}%` } as React.CSSProperties}
                    onChange={e => setRate(Number(e.target.value))} />
                  <span className="range-val">{rate.toFixed(1)}×</span>
                </div>
              </div>
              <div className="v-setting">
                <span className="v-setting-label">Pitch</span>
                <div className="range-row">
                  <input type="range" className="v-range" min={0.5} max={1.8} step={0.05} value={pitch}
                    style={{ '--pct': `${((pitch - 0.5) / 1.3) * 100}%` } as React.CSSProperties}
                    onChange={e => setPitch(Number(e.target.value))} />
                  <span className="range-val">{pitch.toFixed(1)}</span>
                </div>
              </div>
            </div>
            {!voiceReady && <p style={{ fontSize: '11px', color: '#6b5c3e' }}>Loading voices…</p>}
          </div>

          <div className="translation-panel">
            <div className="translation-header">
              <div className="translation-title">🌐 Read in Your Language</div>
              <select className="language-select" value={selectedLanguage} onChange={e => handleLanguageChange(e.target.value)} disabled={isTranslating}>
                {LANGUAGES.map(lang => <option key={lang.code} value={lang.code}>{lang.flag} {lang.label}</option>)}
              </select>
              {selectedLanguage !== 'en' && translatedStory && !isTranslating && (
                <button className={`toggle-original-btn ${showOriginal ? 'active' : ''}`} onClick={() => setShowOriginal(!showOriginal)}>
                  {showOriginal ? '📖 Show Translation' : '📜 Show Original'}
                </button>
              )}
            </div>
            
            {isTranslating && (
              <div className="translate-progress-container">
                <div className="translate-progress-bar">
                  <div className="translate-progress-fill" style={{ width: `${translateProgress}%` }} />
                </div>
                <div className="translate-progress-text">
                  <span className="translate-globe">🌐</span>
                  <span>Translating to {LANGUAGES.find(l => l.code === selectedLanguage)?.label}... {translateProgress}%</span>
                </div>
              </div>
            )}
            
            {translateError && (
              <div className="translate-error">
                <span>⚠️</span> {translateError}
                <button onClick={() => translateStory(selectedLanguage)}>Retry</button>
              </div>
            )}
            
            {!isTranslating && !translateError && selectedLanguage !== 'en' && !translatedStory && (
              <div className="translation-status"><span>💡</span> Select a language above to translate your story</div>
            )}
            
            {translatedStory && !isTranslating && (
              <div className="translation-status success"><span>✅</span> Translated to {LANGUAGES.find(l => l.code === selectedLanguage)?.label}</div>
            )}
          </div>

          <div className="story-card">
            <div className="story-header">
              <div className="story-mood-badge">
                {activeMood.emoji} {activeMood.label}
                {selectedLanguage !== 'en' && translatedStory && !showOriginal && (
                  <span style={{ marginLeft: '8px', opacity: 0.7 }}>
                    • {LANGUAGES.find(l => l.code === selectedLanguage)?.flag} {LANGUAGES.find(l => l.code === selectedLanguage)?.label}
                  </span>
                )}
              </div>
              <h2 className="story-title">{displayStory.title || 'Ancient Tale'}</h2>
              {selectedUserText && <p className="user-context">&ldquo;{selectedUserText}&rdquo;</p>}
            </div>

            <div className="story-body">
              {displayStory.shloka && (
                <div className="story-section">
                  <div className="section-icon">✦</div>
                  <div className="section-label shloka-tag">Shloka</div>
                  <div className="shloka-box"><p className="shloka-text">{displayStory.shloka}</p></div>
                </div>
              )}
              {displayStory.story && (
                <div className="story-section">
                  <div className="section-icon">📖</div>
                  <div className="section-label story-tag">The Story</div>
                  <p className="story-text">{displayStory.story}</p>
                </div>
              )}
              {displayStory.situation_mirror && (
                <div className="story-section">
                  <div className="section-icon">🪞</div>
                  <div className="section-label mirror-tag">Your Situation Mirror</div>
                  <div className="mirror-box"><p className="mirror-text">{displayStory.situation_mirror}</p></div>
                </div>
              )}
              {displayStory.how_to_handle?.length > 0 && (
                <div className="story-section">
                  <div className="section-icon">🌿</div>
                  <div className="section-label steps-tag">How to Handle It</div>
                  <div className="steps-list">
                    {displayStory.how_to_handle.map((step) => (
                      <div key={step.step} className="step-item">
                        <div className="step-num">{step.step}</div>
                        <div>
                          {step.title && <div className="step-title">{step.title}</div>}
                          <div className="step-desc">{step.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {displayStory.moral && (
              <div className="moral-section">
                <div className="moral-icon">🪔</div>
                <div className="moral-tag">Dharma — The Timeless Lesson</div>
                <p className="moral-text">&ldquo;{displayStory.moral}&rdquo;</p>
              </div>
            )}
          </div>
        </div>

        <style>{`
          .story-detail-page {
            min-height: 100vh;
            padding: 90px 24px 80px;
            background: 
              radial-gradient(ellipse 80% 50% at 50% -10%, rgba(212,160,23,0.08) 0%, transparent 60%),
              radial-gradient(ellipse 60% 40% at 80% 90%, rgba(139,26,26,0.07) 0%, transparent 55%),
              #0a0400;
          }
          .story-detail-container { max-width: 720px; margin: 0 auto; }
          .back-btn {
            background: transparent; border: 1px solid rgba(212,160,23,0.3); border-radius: 12px;
            padding: 12px 24px; color: #c9b896; font-size: 14px; cursor: pointer; margin-bottom: 24px;
            transition: all 0.25s;
          }
          .back-btn:hover { border-color: rgba(212,160,23,0.6); color: #d4a017; background: rgba(212,160,23,0.05); }

          .voice-player {
            background: linear-gradient(135deg, rgba(212,160,23,0.06) 0%, rgba(139,26,26,0.06) 100%);
            border: 1px solid rgba(212,160,23,0.25); border-radius: 16px; padding: 20px 24px; margin-bottom: 20px;
            display: flex; flex-direction: column; gap: 16px;
          }
          .voice-top { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
          .voice-title {
            font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: rgba(212,160,23,0.7);
            flex: 1; display: flex; align-items: center; gap: 6px;
          }
          .voice-controls { display: flex; align-items: center; gap: 10px; }
          .v-btn { display: flex; align-items: center; justify-content: center; border: none; border-radius: 50%; cursor: pointer; transition: all 0.2s; }
          .v-play { width: 46px; height: 46px; font-size: 18px; background: linear-gradient(135deg, #8b1a1a, #d4a017); color: #fff; box-shadow: 0 4px 16px rgba(212,160,23,0.25); }
          .v-play:hover:not(:disabled) { transform: scale(1.08); }
          .v-play:disabled { opacity: 0.35; cursor: not-allowed; }
          .v-sec { width: 38px; height: 38px; font-size: 15px; background: rgba(212,160,23,0.08); border: 1px solid rgba(212,160,23,0.2); color: #c9b896; }
          .v-sec:hover:not(:disabled) { background: rgba(212,160,23,0.15); color: #d4a017; }
          .v-sec:disabled { opacity: 0.3; cursor: not-allowed; }
          .voice-settings { display: flex; gap: 16px; flex-wrap: wrap; align-items: center; padding-top: 14px; border-top: 1px solid rgba(212,160,23,0.1); }
          .v-setting { display: flex; flex-direction: column; gap: 5px; flex: 1; min-width: 120px; }
          .v-setting-label { font-size: 10px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: rgba(212,160,23,0.5); }
          .voice-select { background: rgba(212,160,23,0.06); border: 1px solid rgba(212,160,23,0.2); border-radius: 8px; padding: 7px 10px; color: #c9b896; font-family: 'Poppins', sans-serif; font-size: 12px; outline: none; cursor: pointer; width: 100%; }
          .voice-select option { background: #1a0a00; color: #fdf6e3; }
          .range-row { display: flex; align-items: center; gap: 8px; }
          .v-range { flex: 1; -webkit-appearance: none; height: 3px; border-radius: 2px; outline: none; cursor: pointer; background: linear-gradient(90deg, #d4a017 var(--pct,50%), rgba(212,160,23,0.15) var(--pct,50%)); }
          .v-range::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; border-radius: 50%; background: #d4a017; box-shadow: 0 0 8px rgba(212,160,23,0.5); cursor: pointer; }
          .range-val { font-size: 11px; color: #d4a017; font-weight: 600; min-width: 28px; text-align: right; }

          .translation-panel {
            background: linear-gradient(135deg, rgba(16,185,129,0.06) 0%, rgba(59,130,246,0.06) 100%);
            border: 1px solid rgba(16,185,129,0.25); border-radius: 16px; padding: 20px 24px; margin-bottom: 20px;
            display: flex; flex-direction: column; gap: 16px;
          }
          .translation-header { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
          .translation-title { font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: rgba(16,185,129,0.9); display: flex; align-items: center; gap: 6px; }
          .language-select {
            background: rgba(16,185,129,0.08); border: 1px solid rgba(16,185,129,0.3); border-radius: 10px;
            padding: 10px 14px; color: #fdf6e3; font-family: 'Poppins', sans-serif; font-size: 13px; font-weight: 500;
            cursor: pointer; outline: none; min-width: 180px; transition: all 0.2s;
          }
          .language-select option { background: #1a0a00; color: #fdf6e3; }
          .toggle-original-btn {
            padding: 10px 20px; background: rgba(212,160,23,0.1); border: 1px solid rgba(212,160,23,0.3);
            border-radius: 10px; color: #d4a017; font-family: 'Poppins', sans-serif; font-size: 13px; font-weight: 500;
            cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 8px;
          }
          .toggle-original-btn:hover { background: rgba(212,160,23,0.15); }
          .toggle-original-btn.active { background: rgba(212,160,23,0.2); border-color: #d4a017; }
          .translation-status { font-size: 12px; color: #9ca3af; display: flex; align-items: center; gap: 8px; }
          .translation-status.translating { color: #10b981; }
          .translation-status.success { color: #34d399; }
          
          .translate-progress-container {
            display: flex; flex-direction: column; gap: 10px;
            padding: 16px; background: rgba(16,185,129,0.08); border-radius: 12px;
            animation: slideIn 0.3s ease;
          }
          @keyframes slideIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
          .translate-progress-bar {
            width: 100%; height: 8px; background: rgba(16,185,129,0.15); border-radius: 4px; overflow: hidden;
          }
          .translate-progress-fill {
            height: 100%; background: linear-gradient(90deg, #10b981, #34d399, #10b981);
            background-size: 200% 100%; border-radius: 4px;
            transition: width 0.3s ease; animation: shimmer 1.5s ease-in-out infinite;
          }
          @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
          .translate-progress-text {
            display: flex; align-items: center; gap: 10px; font-size: 13px; color: #10b981; font-weight: 500;
          }
          .translate-globe {
            font-size: 18px; animation: spin 2s linear infinite;
          }
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          
          .translate-error {
            display: flex; align-items: center; gap: 10px; padding: 12px 16px;
            background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3);
            border-radius: 10px; font-size: 13px; color: #fca5a5;
          }
          .translate-error button {
            margin-left: auto; padding: 6px 14px; background: rgba(239,68,68,0.2);
            border: 1px solid rgba(239,68,68,0.4); border-radius: 6px; color: #fca5a5;
            font-size: 12px; cursor: pointer; transition: all 0.2s;
          }
          .translate-error button:hover { background: rgba(239,68,68,0.3); }
          
          .language-select:disabled { opacity: 0.6; cursor: not-allowed; }

          .story-card {
            background: linear-gradient(180deg, rgba(212,160,23,0.06) 0%, rgba(139,26,26,0.04) 50%, rgba(212,160,23,0.02) 100%);
            border: 1px solid rgba(212,160,23,0.25); border-radius: 24px; overflow: hidden;
            box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(212,160,23,0.05);
          }
          .story-header {
            background: linear-gradient(135deg, rgba(139,26,26,0.5) 0%, rgba(212,160,23,0.2) 50%, rgba(139,26,26,0.3) 100%);
            padding: 40px 48px; text-align: center; position: relative;
          }
          .story-header::after {
            content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%);
            width: 100px; height: 1px; background: linear-gradient(90deg, transparent, rgba(212,160,23,0.5), transparent);
          }
          .story-mood-badge {
            display: inline-flex; align-items: center; gap: 8px; background: rgba(212,160,23,0.15);
            border: 1px solid rgba(212,160,23,0.4); border-radius: 999px; padding: 6px 16px; font-size: 11px;
            font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #d4a017; margin-bottom: 16px;
          }
          .story-title {
            font-family: 'Cormorant Garamond', serif; font-size: clamp(28px, 5vw, 40px); font-weight: 600;
            color: #fdf6e3; margin: 0 0 12px; line-height: 1.2; text-shadow: 0 2px 20px rgba(0,0,0,0.3);
          }
          .user-context { font-size: 14px; color: rgba(212,160,23,0.8); font-style: italic; margin: 0; max-width: 500px; margin: 0 auto; }
          .story-body { padding: 40px 48px; }
          .story-section { margin-bottom: 36px; text-align: center; }
          .story-section:last-child { margin-bottom: 0; }
          .section-icon { font-size: 28px; margin-bottom: 8px; }
          .section-label { font-size: 11px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 16px; }
          .shloka-tag { color: #f59e0b; }
          .story-tag { color: #c9b896; }
          .mirror-tag { color: #a78bfa; }
          .steps-tag { color: #34d399; }
          .shloka-box { background: linear-gradient(135deg, rgba(245,158,11,0.08) 0%, rgba(245,158,11,0.04) 100%); border: 1px solid rgba(245,158,11,0.3); border-radius: 16px; padding: 24px 32px; max-width: 600px; margin: 0 auto; }
          .shloka-text { font-family: 'Cormorant Garamond', serif; font-size: 18px; font-style: italic; color: #fde68a; line-height: 1.8; white-space: pre-wrap; margin: 0; }
          .story-text { font-size: 16px; line-height: 1.9; color: #e8ddc8; font-weight: 300; white-space: pre-wrap; margin: 0; max-width: 600px; margin: 0 auto; }
          .mirror-box { background: linear-gradient(135deg, rgba(139,92,246,0.1) 0%, rgba(139,92,246,0.05) 100%); border: 1px solid rgba(139,92,246,0.25); border-radius: 16px; padding: 24px 32px; max-width: 600px; margin: 0 auto; }
          .mirror-text { font-size: 15px; line-height: 1.8; color: #c4b5fd; font-weight: 300; margin: 0; }
          .steps-list { display: flex; flex-direction: column; gap: 16px; max-width: 500px; margin: 0 auto; }
          .step-item { display: flex; gap: 16px; background: linear-gradient(135deg, rgba(52,211,153,0.06) 0%, rgba(52,211,153,0.02) 100%); border: 1px solid rgba(52,211,153,0.2); border-radius: 16px; padding: 20px 24px; text-align: left; }
          .step-num { flex-shrink: 0; width: 32px; height: 32px; border-radius: 50%; background: rgba(52,211,153,0.15); border: 1px solid rgba(52,211,153,0.4); display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 700; color: #34d399; }
          .step-title { font-size: 15px; font-weight: 600; color: #fdf6e3; margin-bottom: 6px; }
          .step-desc { font-size: 14px; color: #9b8b6a; font-weight: 300; line-height: 1.7; }
          .moral-section { background: linear-gradient(180deg, rgba(212,160,23,0.05) 0%, rgba(212,160,23,0.1) 100%); border-top: 1px solid rgba(212,160,23,0.2); padding: 48px; text-align: center; }
          .moral-icon { font-size: 36px; margin-bottom: 12px; }
          .moral-tag { font-size: 11px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase; color: rgba(212,160,23,0.7); margin-bottom: 16px; }
          .moral-text { font-family: 'Cormorant Garamond', serif; font-size: clamp(20px, 3vw, 26px); font-style: italic; color: #d4a017; line-height: 1.6; margin: 0; max-width: 550px; margin: 0 auto; text-shadow: 0 0 30px rgba(212,160,23,0.2); }

          @media (max-width: 640px) {
            .story-detail-page { padding: 80px 16px 60px; }
            .story-header { padding: 32px 24px; }
            .story-body { padding: 32px 24px; }
            .moral-section { padding: 32px 24px; }
            .shloka-box, .mirror-box { padding: 20px; }
            .story-text { font-size: 15px; }
            .step-item { padding: 16px; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="stories-page">
      <div className="container">
        <div className="hero">
          <span className="hero-lamp">📚</span>
          <h1>Your Story Collection</h1>
          <p>All your ancient wisdom stories in one place.</p>
        </div>

        {loading ? (
          <div className="loading-state">
            <span className="loading-om">📚</span>
            <p className="loading-text">Loading your stories…</p>
          </div>
        ) : stories.length === 0 ? (
          <div className="empty-state">
            <span style={{ fontSize: '64px' }}>🪔</span>
            <h2>No Stories Yet</h2>
            <p>Generate your first story and it will appear here.</p>
          </div>
        ) : (
          <div className="stories-grid">
            {stories.map((story) => {
              const moodInfo = getMoodInfo(story.mood);
              return (
                <button
                  key={story.id}
                  className="story-card-btn"
                  onClick={() => loadStory(story)}
                >
                  <div className="card-header">
                    <span className="mood-emoji">{moodInfo.emoji}</span>
                    <span className="mood-label">{moodInfo.label}</span>
                  </div>
                  <h3 className="card-title">{story.title || `${moodInfo.label} Story`}</h3>
                  {story.userText && (
                    <p className="card-preview">&ldquo;{story.userText.substring(0, 60)}{story.userText.length > 60 ? '…' : ''}&rdquo;</p>
                  )}
                  <div className="card-story">{story.story.substring(0, 100)}…</div>
                  <div className="card-footer">
                    <span className="card-date">
                      {new Date(story.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="read-more">Read Story →</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        .stories-page {
          min-height: 100vh; padding: 90px 24px 80px;
          background: radial-gradient(ellipse 80% 50% at 50% -10%, rgba(212,160,23,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 90%, rgba(139,26,26,0.05) 0%, transparent 55%), #0a0400;
        }
        .container { max-width: 1000px; margin: 0 auto; }
        .hero { text-align: center; padding: 48px 0 40px; }
        .hero-lamp { font-size: 56px; display: block; margin-bottom: 16px; filter: drop-shadow(0 0 20px rgba(212,160,23,0.4)); }
        .hero h1 { font-family: 'Cormorant Garamond', serif; font-size: clamp(36px, 6vw, 52px); font-weight: 600; color: #d4a017; margin: 0 0 12px; letter-spacing: 1px; }
        .hero p { font-size: 16px; color: #c9b896; margin: 0; font-weight: 300; letter-spacing: 0.3px; }
        .loading-state { text-align: center; padding: 80px 24px; }
        .loading-om { font-size: 56px; display: block; margin-bottom: 20px; animation: pulse 2s ease-in-out infinite; }
        @keyframes pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.05); } }
        .loading-text { font-family: 'Cormorant Garamond', serif; font-size: 24px; color: #d4a017; font-style: italic; }
        .empty-state { text-align: center; padding: 80px 24px; }
        .empty-state h2 { font-family: 'Cormorant Garamond', serif; font-size: 32px; color: #d4a017; margin: 20px 0 12px; }
        .empty-state p { font-size: 15px; color: #9b8b6a; }
        .stories-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px; padding-bottom: 60px; }
        .story-card-btn {
          background: linear-gradient(180deg, rgba(212,160,23,0.06) 0%, rgba(139,26,26,0.04) 100%);
          border: 1px solid rgba(212,160,23,0.2); border-radius: 20px; padding: 28px; cursor: pointer;
          transition: all 0.3s; text-align: left; width: 100%; position: relative; overflow: hidden;
        }
        .story-card-btn::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, #8b1a1a, #d4a017, #8b1a1a); opacity: 0; transition: opacity 0.3s;
        }
        .story-card-btn:hover { border-color: rgba(212,160,23,0.4); transform: translateY(-6px); box-shadow: 0 16px 40px rgba(139,26,26,0.25), 0 0 30px rgba(212,160,23,0.08); }
        .story-card-btn:hover::before { opacity: 1; }
        .card-header { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
        .mood-emoji { font-size: 28px; }
        .mood-label { font-size: 10px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #d4a017; background: rgba(212,160,23,0.12); padding: 5px 12px; border-radius: 999px; border: 1px solid rgba(212,160,23,0.2); }
        .card-title { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 600; color: #fdf6e3; margin: 0 0 10px; line-height: 1.3; }
        .card-preview { font-size: 12px; color: #f59e0b; font-style: italic; margin: 0 0 12px; line-height: 1.5; }
        .card-story { font-size: 13px; color: #9b8b6a; line-height: 1.7; margin: 0 0 20px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
        .card-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 16px; border-top: 1px solid rgba(212,160,23,0.1); }
        .card-date { font-size: 11px; color: #6b5c3e; }
        .read-more { font-size: 12px; color: #d4a017; font-weight: 500; }
        @media (max-width: 640px) { .stories-page { padding: 80px 16px 60px; } .stories-grid { grid-template-columns: 1fr; gap: 16px; } }
      `}</style>
    </div>
  );
}
