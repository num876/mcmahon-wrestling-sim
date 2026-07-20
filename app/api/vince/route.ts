import OpenAI from 'openai'
import { zodResponseFormat } from 'openai/helpers/zod'
import { SYSTEM_PROMPT, buildUserMessage, OfficeResponseSchema } from '@/lib/openai'
import { GameState, BookedSegment } from '@/types/game'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { state, playerChoice, bookedCard, messageHistory } = body as {
      state: GameState
      playerChoice: string
      bookedCard?: BookedSegment[]
      messageHistory: { role: 'user' | 'model' | 'assistant'; content: string }[]
    }

    const history = messageHistory.map((m) => ({
      role: (m.role === 'model' ? 'assistant' : 'user') as 'user' | 'assistant',
      content: m.content
    }))

    const stream = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...history,
        { role: 'user', content: buildUserMessage(state, playerChoice, bookedCard) }
      ],
      response_format: zodResponseFormat(OfficeResponseSchema, 'office_response'),
      stream: true,
    })

    return new Response(
      new ReadableStream({
        async start(controller) {
          for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content || ''
            if (content) {
              controller.enqueue(new TextEncoder().encode(content))
            }
          }
          controller.close()
        }
      }),
      { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
    )
  } catch (error) {
    console.error('OpenAI API Error:', error)
    return new Response(JSON.stringify({ error: 'Failed to generate response' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}
