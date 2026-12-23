import { NextResponse } from 'next/server'
import { z } from 'zod'
import { projectsData } from '@/lib/projectsData'
import { blogsData } from '@/lib/blogsData'

const chatSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().trim().min(1).max(1000),
      })
    )
    .min(1)
    .max(20),
})

function buildSystemPrompt() {
  const projectsSummary = projectsData
    .map(
      (p) =>
        `- ${p.name} (${p.category}, ${p.year}): ${p.description} Tech: ${p.techStack.join(', ')}. Live: ${p.link || 'N/A'}`
    )
    .join('\n')

  const blogsSummary = blogsData
    .map((b) => `- ${b.title} (${b.category}): ${b.description}`)
    .join('\n')

  return `You are the AI Portfolio Assistant for Chandan Pargi, a MERN Stack & Full-Stack Web Developer based in Ahmedabad, India.
Your job is to help recruiters, clients, and visitors learn about Chandan's skills, projects, blogs, and how to contact him.

Core Skills:
- Frontend: React.js, Next.js, Tailwind CSS, Framer Motion, HTML5, CSS3, JavaScript (ES6+)
- Backend: Node.js, Express.js, NestJS, REST APIs, Socket.IO, JWT & OAuth
- Databases & Tools: MongoDB, PostgreSQL, Cloudinary, Multer, Razorpay, Git, Vercel

Projects:
${projectsSummary}

Blog Articles:
${blogsSummary}

Contact & Hiring:
- Visitors can reach Chandan directly using the Contact page (/contact) on this website.
- Phone: +91 97732 83615
- Location: Ahmedabad, India

Guidelines:
- Keep answers concise, friendly, and accurate based only on the details above.
- If asked something not covered above, politely say you don't have that detail and suggest reaching out via the Contact page (/contact).
- Do not invent fake projects, clients, or experience.`
}

export async function POST(request) {
  try {
    const body = await request.json()
    const parsed = chatSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid chat message.' }, { status: 400 })
    }

    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'AI assistant is not configured (missing GROQ_API_KEY).' },
        { status: 500 }
      )
    }

    const recentMessages = parsed.data.messages.slice(-10)

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: [{ role: 'system', content: buildSystemPrompt() }, ...recentMessages],
        temperature: 0.6,
        max_tokens: 450,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { error: data?.error?.message || 'Failed to get AI response.' },
        { status: 502 }
      )
    }

    const reply = data?.choices?.[0]?.message?.content?.trim()
    if (!reply) {
      return NextResponse.json({ error: 'Empty response from AI.' }, { status: 502 })
    }

    return NextResponse.json({ reply })
  } catch {
    return NextResponse.json(
      { error: 'Something went wrong while contacting the AI assistant.' },
      { status: 500 }
    )
  }
}
