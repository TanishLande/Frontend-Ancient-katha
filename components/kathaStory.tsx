'use client';

import { useState, useRef, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';

// ── Types matching the API exactly ───────────────────────────────────────────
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

// ── Supported Languages ─────────────────────────────────────────────────────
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

// ── Mood config matching API MOOD_CONFIG keys exactly ────────────────────────
const MOODS = [
  { id: 'happy',     emoji: '😊', label: 'Happy',     color: '#f59e0b', desc: 'Joyful & celebratory' },
  { id: 'sad',       emoji: '😢', label: 'Sad',        color: '#6366f1', desc: 'Comforting & healing' },
  { id: 'anxious',   emoji: '😰', label: 'Anxious',    color: '#10b981', desc: 'Calming & grounding' },
  { id: 'angry',     emoji: '😤', label: 'Angry',      color: '#ef4444', desc: 'Reflective & patient' },
  { id: 'motivated', emoji: '🔥', label: 'Motivated',  color: '#f97316', desc: 'Inspiring & courageous' },
  { id: 'neutral',      emoji: '🌫️', label: 'Neutral',       color: '#8b5cf6', desc: 'Simple and nothing' },
  { id: 'bored',     emoji: '😴', label: 'Bored',      color: '#ec4899', desc: 'Thrilling & suspenseful' },
  { id: 'curious',   emoji: '🔮', label: 'Curious',    color: '#06b6d4', desc: 'Mind-expanding & cosmic' },
] as const;

type MoodId = typeof MOODS[number]['id'];

const API_BASE = 'https://tllande-ancient-katha-api.hf.space';

// ── Build the full narration script from a story ─────────────────────────────
function buildNarration(story: StorySection): string {
  const steps = story.how_to_handle
    .map(s => `Step ${s.step}${s.title ? ': ' + s.title : ''}. ${s.description}`)
    .join(' ... ');

  return [
    story.title ? `${story.title}.` : '',
    story.shloka ? `Shloka. ${story.shloka}` : '',
    story.story  ? `The Story. ${story.story}` : '',
    story.situation_mirror ? `Your Situation Mirror. ${story.situation_mirror}` : '',
    steps ? `How to Handle It. ${steps}` : '',
    story.moral ? `Dharma — the timeless lesson. ${story.moral}` : '',
  ].filter(Boolean).join(' ... ');
}

export default function StoriesPage() {
  const { isSignedIn } = useUser();
  const [selectedMood, setSelectedMood] = useState<MoodId | null>(null);
  const [userText, setUserText]         = useState('');
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState<string | null>(null);
  const [story, setStory]               = useState<StorySection | null>(null);
  const [responseMood, setResponseMood] = useState<string | null>(null);
  const [showSaved, setShowSaved]       = useState(false);
  const [savedStories, setSavedStories]  = useState<SavedStory[]>([]);
  const [loadingSaved, setLoadingSaved] = useState(false);

  // ── Voiceover state ──────────────────────────────────────────────────────
  const [isPlaying, setIsPlaying]         = useState(false);
  const [isPaused, setIsPaused]           = useState(false);
  const [voiceReady, setVoiceReady]       = useState(false);
  const [voices, setVoices]               = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceIdx, setSelectedVoiceIdx] = useState(0);
  const [rate, setRate]   = useState(0.88);
  const [pitch, setPitch] = useState(1.0);
  const uttRef = useRef<SpeechSynthesisUtterance | null>(null);

  // ── Translation state ─────────────────────────────────────────────────────
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [translatedStory, setTranslatedStory] = useState<TranslatedStory | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const [translateProgress, setTranslateProgress] = useState(0);
  const [translateError, setTranslateError] = useState<string | null>(null);

  // Load available voices (Chrome loads them async)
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

  // Stop speech on unmount
  useEffect(() => {
    return () => { window.speechSynthesis?.cancel(); };
  }, []);

  function stopSpeech() {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
  }

  function startSpeech() {
    if (!story) return;
    stopSpeech();

    const narration = buildNarration(story);
    const utt = new SpeechSynthesisUtterance(narration);
    utt.rate   = rate;
    utt.pitch  = pitch;
    utt.volume = 1;
    if (voices[selectedVoiceIdx]) utt.voice = voices[selectedVoiceIdx];

    utt.onstart  = () => { setIsPlaying(true);  setIsPaused(false); };
    utt.onpause  = () => { setIsPaused(true); };
    utt.onresume = () => { setIsPaused(false); };
    utt.onend    = () => { setIsPlaying(false); setIsPaused(false); };
    utt.onerror  = () => { setIsPlaying(false); setIsPaused(false); };

    uttRef.current = utt;
    window.speechSynthesis.speak(utt);
  }

  function togglePause() {
    if (!isPlaying) return;
    if (isPaused) { window.speechSynthesis.resume(); setIsPaused(false); }
    else          { window.speechSynthesis.pause();  setIsPaused(true);  }
  }

  // ── Translation functions ──────────────────────────────────────────────────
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
    if (!story || targetLang === 'en') {
      setTranslatedStory(null);
      setTranslateProgress(0);
      return;
    }

    setIsTranslating(true);
    setTranslateProgress(0);
    setTranslateError(null);
    setShowOriginal(false);

    try {
      const totalParts = 5 + story.how_to_handle.length;
      let completedParts = 0;

      const updateProgress = () => {
        completedParts++;
        setTranslateProgress(Math.round((completedParts / totalParts) * 100));
      };

      const [title, shloka, storyText, situationMirror, moral] = await Promise.all([
        translateText(story.title, targetLang).then(r => { updateProgress(); return r; }),
        translateText(story.shloka, targetLang).then(r => { updateProgress(); return r; }),
        translateText(story.story, targetLang).then(r => { updateProgress(); return r; }),
        translateText(story.situation_mirror, targetLang).then(r => { updateProgress(); return r; }),
        translateText(story.moral, targetLang).then(r => { updateProgress(); return r; }),
      ]);

      const translatedSteps = await Promise.all(
        story.how_to_handle.map(async (step) => {
          const [title, description] = await Promise.all([
            translateText(step.title, targetLang).then(r => { updateProgress(); return r; }),
            translateText(step.description, targetLang).then(r => { updateProgress(); return r; }),
          ]);
          return { ...step, title, description };
        })
      );

      setTranslatedStory({
        title,
        shloka,
        story: storyText,
        situation_mirror: situationMirror,
        how_to_handle: translatedSteps,
        moral,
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

  function toggleOriginal() {
    setShowOriginal(!showOriginal);
  }

  // ── API call ─────────────────────────────────────────────────────────────
  async function fetchStory() {
    if (!selectedMood) return;
    setLoading(true);
    setError(null);
    setStory(null);
    stopSpeech();

    try {
      console.log("Started the Hugging face API")
      const res  = await fetch(`${API_BASE}/story`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mood: selectedMood, user_text: userText.trim() }),
      });
      console.log("done the Hugging face API")
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || `Error ${res.status}`);
      setStory(data.story);
      setResponseMood(data.mood);

      if (isSignedIn) {
        await fetch('/api/stories', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mood: data.mood,
            userText: userText.trim(),
            title: data.story.title,
            shloka: data.story.shloka,
            story: data.story.story,
            situationMirror: data.story.situation_mirror,
            howToHandle: data.story.how_to_handle,
            moral: data.story.moral,
          }),
        });
      }
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : 'Could not connect to the Ancient Katha API. Make sure it is running on port 8000.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  async function fetchSavedStories() {
    if (!isSignedIn) return;
    setLoadingSaved(true);
    try {
      const res = await fetch('/api/stories');
      if (res.ok) {
        const data = await res.json();
        setSavedStories(data);
      }
    } catch (e) {
      console.error('Error fetching saved stories:', e);
    } finally {
      setLoadingSaved(false);
    }
  }

  function toggleSaved() {
    if (!showSaved && savedStories.length === 0) {
      fetchSavedStories();
    }
    setShowSaved(!showSaved);
  }

  function loadSavedStory(savedStory: SavedStory) {
    const howToHandle = typeof savedStory.howToHandle === 'string' 
      ? JSON.parse(savedStory.howToHandle) 
      : savedStory.howToHandle;
    
    setStory({
      title: savedStory.title || '',
      shloka: savedStory.shloka || '',
      story: savedStory.story,
      situation_mirror: savedStory.situationMirror || '',
      how_to_handle: howToHandle,
      moral: savedStory.moral || '',
    });
    setResponseMood(savedStory.mood);
    setSelectedMood(savedStory.mood as MoodId);
    setUserText(savedStory.userText || '');
    setShowSaved(false);
  }

  function reset() {
    stopSpeech();
    setStory(null);
    setError(null);
    setResponseMood(null);
    setTranslatedStory(null);
    setSelectedLanguage('en');
    setShowOriginal(false);
  }

  const activeMood = MOODS.find(m => m.id === selectedMood);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Poppins:wght@300;400;500;600&display=swap');

        * { box-sizing: border-box; }
        body { background: #0a0400; color: #fdf6e3; font-family: 'Poppins', sans-serif; margin: 0; }

        .page {
          min-height: 100vh; padding-top: 90px; padding-bottom: 80px;
          background:
            radial-gradient(ellipse 80% 50% at 50% -10%, rgba(212,160,23,0.08) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 90%, rgba(139,26,26,0.07) 0%, transparent 55%),
            #0a0400;
        }
        .container { max-width: 820px; margin: 0 auto; padding: 0 24px; }

        .hero { text-align: center; padding: 48px 0 40px; }
        .hero-lamp { font-size: 48px; display: block; margin-bottom: 16px; filter: drop-shadow(0 0 20px rgba(212,160,23,0.5)); animation: flicker 3s ease-in-out infinite; }
        @keyframes flicker { 0%,100% { filter: drop-shadow(0 0 20px rgba(212,160,23,0.5)); } 50% { filter: drop-shadow(0 0 35px rgba(212,160,23,0.85)); } }
        .hero h1 { font-family: 'Cormorant Garamond', serif; font-size: clamp(36px, 6vw, 56px); font-weight: 600; color: #d4a017; margin: 0 0 12px; letter-spacing: 1px; line-height: 1.1; }
        .hero p { font-size: 15px; color: #c9b896; margin: 0; font-weight: 300; letter-spacing: 0.3px; }

        .divider { display: flex; align-items: center; gap: 16px; margin: 32px 0; color: rgba(212,160,23,0.3); font-size: 18px; }
        .divider::before, .divider::after { content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, transparent, rgba(212,160,23,0.3), transparent); }

        .section-label { font-size: 11px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase; color: rgba(212,160,23,0.6); margin-bottom: 16px; }

        .mood-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 32px; }
        @media (max-width: 600px) { .mood-grid { grid-template-columns: repeat(2, 1fr); } }

        .mood-btn { background: rgba(212,160,23,0.04); border: 1px solid rgba(212,160,23,0.15); border-radius: 14px; padding: 16px 12px; cursor: pointer; transition: all 0.25s; text-align: center; color: #c9b896; position: relative; overflow: hidden; }
        .mood-btn:hover { border-color: rgba(212,160,23,0.4); background: rgba(212,160,23,0.08); transform: translateY(-2px); }
        .mood-btn.active { border-color: var(--mood-color); background: color-mix(in srgb, var(--mood-color) 12%, transparent); box-shadow: 0 0 24px color-mix(in srgb, var(--mood-color) 25%, transparent), inset 0 0 12px color-mix(in srgb, var(--mood-color) 8%, transparent); transform: translateY(-2px); }
        .mood-btn.active::before { content: ''; position: absolute; inset: 0; border-radius: 14px; border: 1px solid var(--mood-color); opacity: 0.6; animation: pulse-border 2s ease-in-out infinite; }
        @keyframes pulse-border { 0%,100% { opacity: 0.6; transform: scale(1); } 50% { opacity: 0.2; transform: scale(1.02); } }
        .mood-emoji { font-size: 28px; margin-bottom: 6px; display: block; }
        .mood-label { font-size: 13px; font-weight: 600; color: #fdf6e3; margin-bottom: 3px; }
        .mood-desc { font-size: 10px; color: #9b8b6a; font-weight: 300; }

        .input-block { margin-bottom: 28px; }
        .story-textarea { width: 100%; background: rgba(212,160,23,0.04); border: 1px solid rgba(212,160,23,0.2); border-radius: 14px; padding: 16px 18px; color: #fdf6e3; font-family: 'Poppins', sans-serif; font-size: 14px; font-weight: 300; resize: vertical; min-height: 100px; outline: none; transition: border-color 0.2s, box-shadow 0.2s; line-height: 1.6; }
        .story-textarea::placeholder { color: #6b5c3e; }
        .story-textarea:focus { border-color: rgba(212,160,23,0.45); box-shadow: 0 0 0 3px rgba(212,160,23,0.08); }

        .cta-btn { width: 100%; padding: 16px; background: linear-gradient(135deg, #8b1a1a 0%, #a52a2a 50%, #d4a017 100%); border: none; border-radius: 14px; color: #fdf6e3; font-family: 'Cormorant Garamond', serif; font-size: 20px; font-weight: 600; letter-spacing: 1px; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 24px rgba(139,26,26,0.35); position: relative; overflow: hidden; }
        .cta-btn::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, #a52a2a 0%, #c0392b 50%, #e6b422 100%); opacity: 0; transition: opacity 0.3s; }
        .cta-btn:hover:not(:disabled)::before { opacity: 1; }
        .cta-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(139,26,26,0.45); }
        .cta-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .cta-btn span { position: relative; z-index: 1; }

        .loading-state { text-align: center; padding: 64px 24px; }
        .loading-om { font-size: 48px; display: block; margin-bottom: 20px; animation: spin-slow 4s linear infinite; }
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .loading-text { font-family: 'Cormorant Garamond', serif; font-size: 22px; color: #d4a017; font-style: italic; }
        .loading-sub { font-size: 12px; color: #6b5c3e; margin-top: 8px; letter-spacing: 1px; }

        .error-box { background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.3); border-radius: 12px; padding: 16px 20px; color: #fca5a5; font-size: 14px; margin-bottom: 24px; display: flex; align-items: flex-start; gap: 10px; }
        .error-box button { background: none; border: none; color: #fca5a5; cursor: pointer; margin-left: auto; font-size: 18px; line-height: 1; padding: 0; opacity: 0.6; }
        .error-box button:hover { opacity: 1; }

        /* ── Voiceover Player ── */
        .voice-player {
          background: linear-gradient(135deg, rgba(212,160,23,0.06) 0%, rgba(139,26,26,0.06) 100%);
          border: 1px solid rgba(212,160,23,0.25);
          border-radius: 16px;
          padding: 20px 24px;
          margin-bottom: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .voice-top {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }
        .voice-title {
          font-size: 11px; font-weight: 600; letter-spacing: 2px;
          text-transform: uppercase; color: rgba(212,160,23,0.7);
          flex: 1; display: flex; align-items: center; gap: 6px;
        }
        .voice-controls { display: flex; align-items: center; gap: 10px; }

        .v-btn {
          display: flex; align-items: center; justify-content: center;
          border: none; border-radius: 50%; cursor: pointer;
          transition: all 0.2s;
        }
        .v-play {
          width: 46px; height: 46px; font-size: 18px;
          background: linear-gradient(135deg, #8b1a1a, #d4a017);
          color: #fff;
          box-shadow: 0 4px 16px rgba(212,160,23,0.25);
        }
        .v-play:hover:not(:disabled) { transform: scale(1.08); box-shadow: 0 6px 20px rgba(212,160,23,0.4); }
        .v-play:disabled { opacity: 0.35; cursor: not-allowed; }

        .v-sec {
          width: 38px; height: 38px; font-size: 15px;
          background: rgba(212,160,23,0.08);
          border: 1px solid rgba(212,160,23,0.2);
          color: #c9b896;
        }
        .v-sec:hover:not(:disabled) { background: rgba(212,160,23,0.15); color: #d4a017; }
        .v-sec:disabled { opacity: 0.3; cursor: not-allowed; }

        /* Animated waveform */
        .waveform { display: flex; align-items: center; gap: 3px; height: 26px; }
        .wb { width: 3px; border-radius: 2px; background: #d4a017; animation: wave 1s ease-in-out infinite; }
        .wb:nth-child(1){animation-delay:0s;    height:8px; }
        .wb:nth-child(2){animation-delay:0.15s; height:18px;}
        .wb:nth-child(3){animation-delay:0.3s;  height:11px;}
        .wb:nth-child(4){animation-delay:0.45s; height:22px;}
        .wb:nth-child(5){animation-delay:0.6s;  height:9px; }
        .wb:nth-child(6){animation-delay:0.2s;  height:16px;}
        .wb:nth-child(7){animation-delay:0.38s; height:13px;}
        @keyframes wave { 0%,100%{transform:scaleY(1);opacity:0.7;} 50%{transform:scaleY(1.9);opacity:1;} }
        .waveform.paused .wb { animation-play-state: paused; opacity: 0.35; }

        /* Settings row */
        .voice-settings {
          display: flex; gap: 16px; flex-wrap: wrap; align-items: center;
          padding-top: 14px; border-top: 1px solid rgba(212,160,23,0.1);
        }
        .v-setting { display: flex; flex-direction: column; gap: 5px; flex: 1; min-width: 120px; }
        .v-setting-label { font-size: 10px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: rgba(212,160,23,0.5); }

        .voice-select { background: rgba(212,160,23,0.06); border: 1px solid rgba(212,160,23,0.2); border-radius: 8px; padding: 7px 10px; color: #c9b896; font-family: 'Poppins', sans-serif; font-size: 12px; outline: none; cursor: pointer; appearance: none; width: 100%; }
        .voice-select:focus { border-color: rgba(212,160,23,0.45); }
        .voice-select option { background: #1a0a00; color: #fdf6e3; }

        .range-row { display: flex; align-items: center; gap: 8px; }
        .v-range {
          flex: 1; -webkit-appearance: none; height: 3px; border-radius: 2px; outline: none; cursor: pointer;
          background: linear-gradient(90deg, #d4a017 var(--pct,50%), rgba(212,160,23,0.15) var(--pct,50%));
        }
        .v-range::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; border-radius: 50%; background: #d4a017; box-shadow: 0 0 8px rgba(212,160,23,0.5); cursor: pointer; }
        .range-val { font-size: 11px; color: #d4a017; font-weight: 600; min-width: 28px; text-align: right; }

        /* ── Translation Panel ── */
        .translation-panel {
          background: linear-gradient(135deg, rgba(16,185,129,0.06) 0%, rgba(59,130,246,0.06) 100%);
          border: 1px solid rgba(16,185,129,0.25);
          border-radius: 16px;
          padding: 20px 24px;
          margin-bottom: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .translation-header {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        .translation-title {
          font-size: 11px; font-weight: 600; letter-spacing: 2px;
          text-transform: uppercase; color: rgba(16,185,129,0.9);
          display: flex; align-items: center; gap: 6px;
        }
        .language-select {
          background: rgba(16,185,129,0.08);
          border: 1px solid rgba(16,185,129,0.3);
          border-radius: 10px;
          padding: 10px 14px;
          color: #fdf6e3;
          font-family: 'Poppins', sans-serif;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          outline: none;
          min-width: 180px;
          transition: all 0.2s;
        }
        .language-select:focus { border-color: rgba(16,185,129,0.6); }
        .language-select option { background: #1a0a00; color: #fdf6e3; }
        .translate-btn {
          padding: 10px 20px;
          background: linear-gradient(135deg, #10b981, #059669);
          border: none;
          border-radius: 10px;
          color: white;
          font-family: 'Poppins', sans-serif;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          display: flex; align-items: center; gap: 8px;
        }
        .translate-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 16px rgba(16,185,129,0.3); }
        .translate-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .toggle-original-btn {
          padding: 10px 20px;
          background: rgba(212,160,23,0.1);
          border: 1px solid rgba(212,160,23,0.3);
          border-radius: 10px;
          color: #d4a017;
          font-family: 'Poppins', sans-serif;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          display: flex; align-items: center; gap: 8px;
        }
        .toggle-original-btn:hover { background: rgba(212,160,23,0.15); }
        .toggle-original-btn.active { background: rgba(212,160,23,0.2); border-color: #d4a017; }
        .translation-status {
          font-size: 12px;
          color: #9ca3af;
          display: flex; align-items: center; gap: 8px;
        }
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

        /* Story card */
        .story-card { background: linear-gradient(135deg, rgba(212,160,23,0.04) 0%, rgba(139,26,26,0.04) 100%); border: 1px solid rgba(212,160,23,0.2); border-radius: 20px; overflow: hidden; animation: fadeUp 0.5s ease forwards; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        .story-header { background: linear-gradient(135deg, rgba(139,26,26,0.4) 0%, rgba(212,160,23,0.15) 100%); border-bottom: 1px solid rgba(212,160,23,0.2); padding: 28px 32px; }
        .story-mood-badge { display: inline-flex; align-items: center; gap: 6px; background: rgba(212,160,23,0.12); border: 1px solid rgba(212,160,23,0.3); border-radius: 999px; padding: 4px 14px; font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #d4a017; margin-bottom: 14px; }
        .story-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(22px, 4vw, 32px); font-weight: 600; color: #fdf6e3; margin: 0; line-height: 1.2; }
        .story-body { padding: 0 32px 32px; }
        .story-section { padding: 24px 0; border-bottom: 1px solid rgba(212,160,23,0.1); }
        .story-section:last-child { border-bottom: none; }
        .section-tag { display: flex; align-items: center; gap: 8px; font-size: 10px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 14px; }
        .shloka-tag { color: #f59e0b; }
        .shloka-box { background: rgba(245,158,11,0.06); border-left: 3px solid rgba(245,158,11,0.5); border-radius: 0 10px 10px 0; padding: 16px 20px; }
        .shloka-text { font-family: 'Cormorant Garamond', serif; font-size: 16px; font-style: italic; color: #fde68a; line-height: 1.7; white-space: pre-wrap; margin: 0; }
        .story-tag { color: #c9b896; }
        .story-text { font-size: 15px; line-height: 1.85; color: #e8ddc8; font-weight: 300; white-space: pre-wrap; margin: 0; }
        .mirror-tag { color: #a78bfa; }
        .mirror-box { background: rgba(139,92,246,0.07); border: 1px solid rgba(139,92,246,0.2); border-radius: 12px; padding: 18px 20px; }
        .mirror-text { font-size: 14px; line-height: 1.75; color: #c4b5fd; font-weight: 300; margin: 0; }
        .steps-tag { color: #34d399; }
        .steps-list { display: flex; flex-direction: column; gap: 12px; }
        .step-item { display: flex; gap: 14px; background: rgba(52,211,153,0.04); border: 1px solid rgba(52,211,153,0.12); border-radius: 12px; padding: 16px 18px; }
        .step-num { flex-shrink: 0; width: 28px; height: 28px; border-radius: 50%; background: rgba(52,211,153,0.15); border: 1px solid rgba(52,211,153,0.3); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: #34d399; margin-top: 1px; }
        .step-title { font-size: 13px; font-weight: 600; color: #fdf6e3; margin-bottom: 5px; }
        .step-desc { font-size: 13px; color: #9b8b6a; font-weight: 300; line-height: 1.65; }
        .moral-section { background: linear-gradient(135deg, rgba(212,160,23,0.08) 0%, rgba(139,26,26,0.06) 100%); border-top: 1px solid rgba(212,160,23,0.2); padding: 28px 32px; text-align: center; }
        .moral-tag { font-size: 11px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase; color: rgba(212,160,23,0.6); margin-bottom: 12px; }
        .moral-text { font-family: 'Cormorant Garamond', serif; font-size: 20px; font-style: italic; color: #d4a017; line-height: 1.5; margin: 0; }
        .new-story-btn { width: 100%; margin-top: 20px; padding: 14px; background: transparent; border: 1px solid rgba(212,160,23,0.3); border-radius: 12px; color: #c9b896; font-family: 'Poppins', sans-serif; font-size: 14px; cursor: pointer; transition: all 0.25s; letter-spacing: 0.5px; }
        .new-story-btn:hover { border-color: rgba(212,160,23,0.6); color: #d4a017; background: rgba(212,160,23,0.05); }

        @media (max-width: 600px) {
          .story-header, .story-body, .moral-section { padding-left: 20px; padding-right: 20px; }
          .voice-player { padding: 16px; }
        }
      `}</style>

      <div className="page">
        <div className="container">

          {/* Hero */}
          <div className="hero">
            <span className="hero-lamp">🪔</span>
            <h1>Ancient Wisdom<br />for Modern Souls</h1>
            <p>Choose your mood. Share your struggle. Receive a story from the ages.</p>
            {isSignedIn && (
              <button 
                className="new-story-btn" 
                onClick={toggleSaved}
                style={{ marginTop: '20px', maxWidth: '280px' }}
              >
                {showSaved ? '← Back to Generator' : '📚 View My Saved Stories'}
              </button>
            )}
          </div>

          {/* ── Saved Stories ── */}
          {showSaved && !story && !loading && (
            <div style={{ marginBottom: '32px' }}>
              <p className="section-label">Your Story Collection</p>
              {loadingSaved ? (
                <div className="loading-state" style={{ padding: '32px' }}>
                  <span className="loading-om" style={{ fontSize: '32px' }}>📚</span>
                  <p className="loading-text">Loading your stories…</p>
                </div>
              ) : savedStories.length === 0 ? (
                <div className="error-box" style={{ background: 'rgba(212,160,23,0.08)', border: '1px solid rgba(212,160,23,0.3)' }}>
                  <span>📚</span>
                  <span style={{ color: '#c9b896' }}>No saved stories yet. Generate your first story above!</span>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {savedStories.map((saved) => {
                    const moodInfo = MOODS.find(m => m.id === saved.mood);
                    return (
                      <button
                        key={saved.id}
                        className="mood-btn"
                        style={{ textAlign: 'left', padding: '16px 20px' }}
                        onClick={() => loadSavedStory(saved)}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span style={{ fontSize: '28px' }}>{moodInfo?.emoji || '📖'}</span>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '13px', fontWeight: '600', color: '#fdf6e3', marginBottom: '4px' }}>
                              {saved.title || `Story for ${saved.mood}`}
                            </div>
                            <div style={{ fontSize: '11px', color: '#9b8b6a' }}>
                              {new Date(saved.createdAt).toLocaleDateString('en-US', { 
                                year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                              })}
                            </div>
                            {saved.userText && (
                              <div style={{ fontSize: '11px', color: '#6b5c3e', marginTop: '4px', fontStyle: 'italic' }}>
                                &ldquo;{saved.userText.substring(0, 60)}{saved.userText.length > 60 ? '…' : ''}&rdquo;
                              </div>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ── Form ── */}
          {!story && !loading && !showSaved && (
            <>
              {error && (
                <div className="error-box">
                  <span>⚠️</span>
                  <span>{error}</span>
                  <button onClick={() => setError(null)}>✕</button>
                </div>
              )}

              <p className="section-label">How are you feeling?</p>
              <div className="mood-grid">
                {MOODS.map(m => (
                  <button
                    key={m.id}
                    className={`mood-btn${selectedMood === m.id ? ' active' : ''}`}
                    style={{ '--mood-color': m.color } as React.CSSProperties}
                    onClick={() => setSelectedMood(m.id)}
                  >
                    <span className="mood-emoji">{m.emoji}</span>
                    <div className="mood-label">{m.label}</div>
                    <div className="mood-desc">{m.desc}</div>
                  </button>
                ))}
              </div>

              <div className="divider">✦</div>

              <div className="input-block">
                <p className="section-label">
                  What are you going through?{' '}
                  <span style={{ color: '#6b5c3e', textTransform: 'none', letterSpacing: 0 }}>
                    (optional — makes the story more personal)
                  </span>
                </p>
                <textarea
                  className="story-textarea"
                  placeholder="e.g. I have a big interview tomorrow and I can't stop overthinking…"
                  value={userText}
                  onChange={e => setUserText(e.target.value)}
                  maxLength={500}
                />
                <div style={{ textAlign: 'right', fontSize: '11px', color: '#4a3c28', marginTop: '6px' }}>
                  {userText.length}/500
                </div>
              </div>

              <button className="cta-btn" disabled={!selectedMood} onClick={fetchStory}>
                <span>🪔 Seek Ancient Wisdom</span>
              </button>
            </>
          )}

          {/* Loading */}
          {loading && (
            <div className="loading-state">
              <span className="loading-om">ॐ</span>
              <p className="loading-text">Suta Goswami is weaving your story…</p>
              <p className="loading-sub">Searching the ages of scripture</p>
            </div>
          )}

          {/* ── Story + Voiceover ── */}
          {story && !loading && (
            <>
              {/* Voiceover Player */}
              <div className="voice-player">
                <div className="voice-top">
                  <div className="voice-title">
                    🎙️ &nbsp;Story Narration
                  </div>

                  {/* Live waveform */}
                  {isPlaying && (
                    <div className={`waveform${isPaused ? ' paused' : ''}`}>
                      {[...Array(7)].map((_, i) => <div key={i} className="wb" />)}
                    </div>
                  )}

                  {/* Transport controls */}
                  <div className="voice-controls">
                    <button
                      className="v-btn v-play"
                      onClick={startSpeech}
                      disabled={!voiceReady}
                      title={isPlaying ? 'Restart from beginning' : 'Play narration'}
                    >
                      {isPlaying ? '↺' : '▶'}
                    </button>
                    <button
                      className="v-btn v-sec"
                      onClick={togglePause}
                      disabled={!isPlaying}
                      title={isPaused ? 'Resume' : 'Pause'}
                    >
                      {isPaused ? '▶' : '⏸'}
                    </button>
                    <button
                      className="v-btn v-sec"
                      onClick={stopSpeech}
                      disabled={!isPlaying && !isPaused}
                      title="Stop"
                    >
                      ⏹
                    </button>
                  </div>
                </div>

                {/* Settings */}
                <div className="voice-settings">
                  {voices.length > 0 && (
                    <div className="v-setting" style={{ minWidth: '190px' }}>
                      <span className="v-setting-label">Voice</span>
                      <select
                        className="voice-select"
                        value={selectedVoiceIdx}
                        onChange={e => setSelectedVoiceIdx(Number(e.target.value))}
                      >
                        {voices.map((v, i) => (
                          <option key={i} value={i}>
                            {v.name.replace(/Microsoft |Google /, '')}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="v-setting">
                    <span className="v-setting-label">Speed</span>
                    <div className="range-row">
                      <input
                        type="range" className="v-range"
                        min={0.5} max={1.8} step={0.05} value={rate}
                        style={{ '--pct': `${((rate - 0.5) / 1.3) * 100}%` } as React.CSSProperties}
                        onChange={e => setRate(Number(e.target.value))}
                      />
                      <span className="range-val">{rate.toFixed(1)}×</span>
                    </div>
                  </div>

                  <div className="v-setting">
                    <span className="v-setting-label">Pitch</span>
                    <div className="range-row">
                      <input
                        type="range" className="v-range"
                        min={0.5} max={1.8} step={0.05} value={pitch}
                        style={{ '--pct': `${((pitch - 0.5) / 1.3) * 100}%` } as React.CSSProperties}
                        onChange={e => setPitch(Number(e.target.value))}
                      />
                      <span className="range-val">{pitch.toFixed(1)}</span>
                    </div>
                  </div>
                </div>

                {!voiceReady && (
                  <p style={{ fontSize: '11px', color: '#6b5c3e', margin: 0 }}>
                    Loading voices… your browser may take a moment the first time.
                  </p>
                )}
              </div>

              {/* Translation Panel */}
              <div className="translation-panel">
                <div className="translation-header">
                  <div className="translation-title">
                    🌐 Read in Your Language
                  </div>
                  <select
                    className="language-select"
                    value={selectedLanguage}
                    onChange={e => handleLanguageChange(e.target.value)}
                    disabled={isTranslating}
                  >
                    {LANGUAGES.map(lang => (
                      <option key={lang.code} value={lang.code}>
                        {lang.flag} {lang.label}
                      </option>
                    ))}
                  </select>
                  {selectedLanguage !== 'en' && translatedStory && !isTranslating && (
                    <button
                      className={`toggle-original-btn ${showOriginal ? 'active' : ''}`}
                      onClick={toggleOriginal}
                    >
                      {showOriginal ? '📖 Show Translation' : '📜 Show Original'}
                    </button>
                  )}
                </div>
                
                {isTranslating && (
                  <div className="translate-progress-container">
                    <div className="translate-progress-bar">
                      <div 
                        className="translate-progress-fill"
                        style={{ width: `${translateProgress}%` }}
                      />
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
                  <div className="translation-status">
                    <span>💡</span> Select a language above to translate your story
                  </div>
                )}
                
                {translatedStory && !isTranslating && (
                  <div className="translation-status success">
                    <span>✅</span> Translated to {LANGUAGES.find(l => l.code === selectedLanguage)?.label}
                  </div>
                )}
              </div>

              {/* Story card */}
              <div className="story-card">
                <div className="story-header">
                  <div className="story-mood-badge">
                    {activeMood?.emoji} {responseMood}
                    {selectedLanguage !== 'en' && translatedStory && !showOriginal && (
                      <span style={{ marginLeft: '8px', opacity: 0.7 }}>
                        • {LANGUAGES.find(l => l.code === selectedLanguage)?.flag} {LANGUAGES.find(l => l.code === selectedLanguage)?.label}
                      </span>
                    )}
                  </div>
                  <h2 className="story-title">
                    {(selectedLanguage !== 'en' && translatedStory && !showOriginal ? translatedStory : story).title || 'Ancient Tale'}
                  </h2>
                </div>

                <div className="story-body">
                  {(() => {
                    const displayStory = selectedLanguage !== 'en' && translatedStory && !showOriginal ? translatedStory : story;
                    return (
                      <>
                        {displayStory.shloka && (
                          <div className="story-section">
                            <div className="section-tag shloka-tag"><span>✦</span> Shloka</div>
                            <div className="shloka-box"><p className="shloka-text">{displayStory.shloka}</p></div>
                          </div>
                        )}
                        {displayStory.story && (
                          <div className="story-section">
                            <div className="section-tag story-tag"><span>📖</span> The Story</div>
                            <p className="story-text">{displayStory.story}</p>
                          </div>
                        )}
                        {displayStory.situation_mirror && (
                          <div className="story-section">
                            <div className="section-tag mirror-tag"><span>🪞</span> Your Situation Mirror</div>
                            <div className="mirror-box"><p className="mirror-text">{displayStory.situation_mirror}</p></div>
                          </div>
                        )}
                        {displayStory.how_to_handle?.length > 0 && (
                          <div className="story-section">
                            <div className="section-tag steps-tag"><span>🌿</span> How to Handle It</div>
                            <div className="steps-list">
                              {displayStory.how_to_handle.map(step => (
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
                      </>
                    );
                  })()}
                </div>

                {(() => {
                  const displayStory = selectedLanguage !== 'en' && translatedStory && !showOriginal ? translatedStory : story;
                  return displayStory.moral && (
                    <div className="moral-section">
                      <div className="moral-tag">🪔 Dharma — The Timeless Lesson</div>
                      <p className="moral-text">&ldquo;{displayStory.moral}&rdquo;</p>
                    </div>
                  );
                })()}
              </div>

              <button className="new-story-btn" onClick={reset}>← Seek Another Story</button>
            </>
          )}

        </div>
      </div>
    </>
  );
}