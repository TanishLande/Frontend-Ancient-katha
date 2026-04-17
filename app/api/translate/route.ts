import { NextRequest, NextResponse } from 'next/server'

interface TranslateRequest {
  text: string
  source: string
  target: string
}

const LANGUAGES: Record<string, string> = {
  en: 'English',
  hi: 'हिंदी (Hindi)',
  ta: 'தமிழ் (Tamil)',
  te: 'తెలుగు (Telugu)',
  kn: 'ಕನ್ನಡ (Kannada)',
  ml: 'മലയാളം (Malayalam)',
  mr: 'मराठी (Marathi)',
  bn: 'বাংলা (Bengali)',
  gu: 'ગુજરાતી (Gujarati)',
  pa: 'ਪੰਜਾਬੀ (Punjabi)',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  zh: '中文 (Chinese)',
  ja: '日本語 (Japanese)',
  ko: '한국어 (Korean)',
  ar: 'العربية (Arabic)',
  pt: 'Português',
  ru: 'Русский (Russian)',
  id: 'Bahasa Indonesia',
}

async function translateWithGoogle(text: string, source: string, target: string): Promise<string> {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${source}&tl=${target}&dt=t&q=${encodeURIComponent(text)}`
  
  const response = await fetch(url, {
    headers: {
      'Accept': 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(`Google Translate failed: ${response.status}`)
  }

  const data = await response.json()
  
  if (data && data[0]) {
    return data[0].map((item: string[]) => item[0]).join('')
  }
  
  throw new Error('Invalid response from Google Translate')
}

async function translateWithMyMemory(text: string, source: string, target: string): Promise<string> {
  const langPair = `${source}|${target}`
  const response = await fetch(
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langPair}`
  )

  if (!response.ok) {
    throw new Error(`MyMemory failed: ${response.status}`)
  }

  const data = await response.json()
  if (data.responseStatus === 200 && data.responseData) {
    return data.responseData.translatedText
  }
  throw new Error('MyMemory invalid response')
}

export async function POST(req: NextRequest) {
  try {
    const body: TranslateRequest = await req.json()
    const { text, source = 'en', target } = body

    if (!text || !target) {
      return NextResponse.json(
        { error: 'Text and target language are required' },
        { status: 400 }
      )
    }

    if (source === target || target === 'en') {
      return NextResponse.json({ translatedText: text })
    }

    let translatedText: string = text

    try {
      translatedText = await translateWithGoogle(text, source, target)
    } catch (googleErr) {
      console.error('Google Translate failed, trying MyMemory:', googleErr)
      try {
        translatedText = await translateWithMyMemory(text, source, target)
      } catch (myMemoryErr) {
        console.error('MyMemory also failed:', myMemoryErr)
        return NextResponse.json(
          { error: 'Translation service unavailable', translatedText: text },
          { status: 503 }
        )
      }
    }

    return NextResponse.json({ translatedText })

  } catch (error: unknown) {
    console.error('Translation error:', error)
    const message = error instanceof Error ? error.message : 'Translation failed'
    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ languages: LANGUAGES })
}
