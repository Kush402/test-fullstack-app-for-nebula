import { NextRequest, NextResponse } from 'next/server'

// In-memory storage (replace with a database in production)
let messages: Array<{ id: number; text: string; timestamp: string }> = []
let nextId = 1

export async function GET() {
  return NextResponse.json({ messages })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { text } = body

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Message text is required' },
        { status: 400 }
      )
    }

    const message = {
      id: nextId++,
      text: text.trim(),
      timestamp: new Date().toISOString(),
    }

    messages.push(message)

    return NextResponse.json({ message }, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    )
  }
}

