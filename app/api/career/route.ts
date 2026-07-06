import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { CAREER_SYSTEM_PROMPT, buildCareerUserMessage } from '@/lib/career-prompt'
import { CareerState } from '@/types/career'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { state, playerChoice, matchMomentChoice } = await request.json() as {
      state: CareerState
      playerChoice: string
      matchMomentChoice?: string
    }

    const userMessage = buildCareerUserMessage(state, playerChoice, matchMomentChoice)

    const stream = await openai.chat.completions.create({
      model: 'gpt-4o',
      stream: true,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: CAREER_SYSTEM_PROMPT },
        { role: 'user', content: userMessage }
      ],
      temperature: 0.9,
      max_tokens: 2000
    })

    const encoder = new TextEncoder()
    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content || ''
          controller.enqueue(encoder.encode(text))
        }
        controller.close()
      }
    })

    return new NextResponse(readable, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    })

  } catch (error: any) {
    console.error('Career API Error:', error)
    return NextResponse.json(
      { error: error.message || 'Career API failed' },
      { status: 500 }
    )
  }
}
