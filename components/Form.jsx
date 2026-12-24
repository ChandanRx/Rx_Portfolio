'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import {
  User,
  MailIcon,
  ArrowRightIcon,
  MessageSquare,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

const Form = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'loading' | 'success' | 'error'
  const [feedback, setFeedback] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (status === 'error' || status === 'success') {
      setStatus('idle')
      setFeedback('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setFeedback('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) {
        setStatus('error')
        setFeedback(data.error || 'Failed to send message. Please try again.')
        return
      }

      setStatus('success')
      setFeedback("Message sent! Thanks for reaching out — I'll get back to you soon.")
      setFormData({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
      setFeedback('Network error. Please check your connection and try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-y-4">
      <div className="relative flex items-center">
        <Input
          type="text"
          id="name"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
          minLength={2}
          disabled={status === 'loading'}
        />
        <User className="absolute right-6 text-muted-foreground pointer-events-none" size={20} />
      </div>

      <div className="relative flex items-center">
        <Input
          type="email"
          id="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          disabled={status === 'loading'}
        />
        <MailIcon className="absolute right-6 text-muted-foreground pointer-events-none" size={20} />
      </div>

      <div className="relative flex items-center">
        <Textarea
          id="message"
          name="message"
          placeholder="Type Your Message Here (Optional)..."
          value={formData.message}
          onChange={handleChange}
          disabled={status === 'loading'}
        />
        <MessageSquare className="absolute top-4 right-6 text-muted-foreground pointer-events-none" size={20} />
      </div>

      {status === 'success' && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 size={18} className="shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {status === 'error' && (
        <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          <AlertCircle size={18} className="shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <Button
        type="submit"
        disabled={status === 'loading'}
        className="flex items-center gap-x-2 max-w-[180px]"
      >
        {status === 'loading' ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <span>Let&apos;s Talk</span>
            <ArrowRightIcon size={20} />
          </>
        )}
      </Button>
    </form>
  )
}

export default Form
