import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { zodResponseFormat } from 'openai/helpers/zod'
import { getCareerSystemPrompt, buildCareerUserMessage, CareerResponseSchema } from '@/lib/career-prompt'
import { CareerState } from '@/types/career'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { state, playerChoice, matchMomentChoice, matchMomentStep, messageHistory } = await request.json() as {
      state: CareerState
      playerChoice: string
      matchMomentChoice?: string
      matchMomentStep?: number
      messageHistory?: { role: 'user' | 'model' | 'assistant'; content: string }[]
    }

    const history = (messageHistory || []).map(m => ({
      role: (m.role === 'model' ? 'assistant' : 'user') as 'user' | 'assistant',
      content: m.content
    }))

    const userMessage = buildCareerUserMessage(state, playerChoice, matchMomentChoice, matchMomentStep)

    const stream = await openai.chat.completions.create({
      model: 'gpt-4o',
      stream: true,
      response_format: zodResponseFormat(CareerResponseSchema, "career_response"),
      messages: [
        { role: 'system', content: getCareerSystemPrompt(state) },
        ...history,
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

  } catch (error: unknown) {
    console.error('Career API Error:', error)
    return NextResponse.json(
      { error: (error as Error).message || 'Career API failed' },
      { status: 500 }
    )
  }
}
