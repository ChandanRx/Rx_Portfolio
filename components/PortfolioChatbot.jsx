'use client'

import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Sparkles, Loader2 } from 'lucide-react'

const QUICK_PROMPTS = [
  'What are your top projects?',
  'What tech stack do you use?',
  'How can I contact or hire you?',
]

const INITIAL_MESSAGE = {
  role: 'assistant',
  content:
    "Hi! I'm Chandan's AI assistant. Ask me anything about his projects, tech stack, or how to get in touch.",
}

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen, isLoading])

  const sendMessage = async (text) => {
    const trimmed = text.trim()
    if (!trimmed || isLoading) return

    const updatedMessages = [...messages, { role: 'user', content: trimmed }]
    setMessages(updatedMessages)
    setInput('')
    setIsLoading(true)

    try {
      const apiMessages = updatedMessages.filter(
        (m, idx) => !(idx === 0 && m.role === 'assistant')
      )

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      })

      const data = await res.json()

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: data.error || 'Sorry, I could not respond right now. Please try again.',
          },
        ])
        return
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Network error. Please check your connection and try again.',
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[370px] h-[480px] rounded-2xl border border-border bg-background/95 backdrop-blur-md shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/50 dark:bg-[#141414]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-primary text-black flex items-center justify-center shadow-sm">
                <Sparkles size={16} />
              </div>
              <div>
                <div className="text-sm font-bold leading-none">Chandan&apos;s AI</div>
                <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground mt-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Online</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close AI chat"
              className="p-1.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-primary text-black font-medium rounded-br-sm'
                      : 'bg-muted dark:bg-[#1c1c1c] text-foreground border border-border/60 rounded-bl-sm'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {messages.length === 1 && !isLoading && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="text-xs px-3 py-1.5 rounded-full border border-border bg-muted/60 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted dark:bg-[#1c1c1c] border border-border/60 rounded-2xl rounded-bl-sm px-3.5 py-2.5 flex items-center gap-2 text-xs text-muted-foreground">
                  <Loader2 size={14} className="animate-spin text-primary" />
                  <span>Thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-border bg-background flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills..."
              disabled={isLoading}
              className="flex-1 h-10 rounded-full border border-border bg-muted/40 px-4 text-sm outline-none focus:border-primary transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="w-10 h-10 rounded-full bg-primary text-black flex items-center justify-center hover:opacity-90 disabled:opacity-40 transition-opacity cursor-pointer shrink-0"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle AI assistant"
          className="h-13 px-4 rounded-full bg-primary text-black font-semibold shadow-2xl hover:scale-105 transition-transform flex items-center gap-2 cursor-pointer"
        >
          {isOpen ? <X size={20} /> : <MessageCircle size={20} />}
          <span className="text-sm hidden sm:inline">{isOpen ? 'Close' : 'Ask AI'}</span>
        </button>
      </div>
    </div>
  )
}
