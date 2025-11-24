'use client'

import { useState, useTransition } from 'react'
import { subscribeToNewsletter } from '@/lib/actions/subscribers'
import { Button } from '@/components/ui/button'

export function SubscribeForm() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [isPending, startTransition] = useTransition()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)

    if (!email) {
      setMessage({ type: 'error', text: 'ERROR: EMAIL_REQUIRED' })
      return
    }

    startTransition(async () => {
      const result = await subscribeToNewsletter({ email, name: name || undefined })
      
      if (result.success) {
        setMessage({ type: 'success', text: result.message })
        setEmail('')
        setName('')
      } else {
        setMessage({ type: 'error', text: result.message })
      }
    })
  }

  return (
    <div className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="text-center space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight font-mono">
            STAY_UPDATED
          </h2>
          <p className="text-white/60 font-mono text-sm">
            &gt; Subscribe to our newsletter and get the latest articles
            <br className="hidden md:block" />
            delivered to your inbox.
          </p>
        </div>

        <div className="space-y-3">
          <input
            type="email"
            placeholder="ENTER_EMAIL_ADDRESS"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isPending}
            required
            className="flex h-12 w-full border border-white/40 bg-black px-4 py-2 text-sm font-mono tracking-wide text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Email address"
          />
          
          <input
            type="text"
            placeholder="ENTER_NAME (OPTIONAL)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isPending}
            className="flex h-12 w-full border border-white/40 bg-black px-4 py-2 text-sm font-mono tracking-wide text-white placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Name"
          />

          <Button 
            type="submit" 
            className="w-full font-mono tracking-widest border border-white/40 bg-white text-black hover:bg-white/90 h-12"
            disabled={isPending}
          >
            {isPending ? '[ PROCESSING... ]' : '[ SUBSCRIBE ]'}
          </Button>
        </div>

        {message && (
          <div
            className={`border p-4 text-sm font-mono ${
              message.type === 'success'
                ? 'border-green-500/40 bg-green-500/10 text-green-400'
                : 'border-red-500/40 bg-red-500/10 text-red-400'
            }`}
            role="alert"
          >
            <div className="flex items-start gap-2">
              <span>{message.type === 'success' ? '✓' : '✗'}</span>
              <span>{message.text}</span>
            </div>
          </div>
        )}

        <div className="text-center">
          <p className="text-xs text-white/40 font-mono">
            {'// We respect your privacy. Unsubscribe at any time.'}
          </p>
        </div>
      </form>
    </div>
  )
}
