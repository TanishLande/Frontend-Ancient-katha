import { NextRequest, NextResponse } from 'next/server'

const FASTAPI = 'http://localhost:8000'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const res = await fetch(`${FASTAPI}/story`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: `FastAPI error ${res.status}` }))
      return NextResponse.json(err, { status: res.status })
    }

    const data = await res.json()
    return NextResponse.json(data)

  } catch (err: any) {
    return NextResponse.json(
      { detail: err.message || 'Could not reach FastAPI server' },
      { status: 502 }
    )
  }
}