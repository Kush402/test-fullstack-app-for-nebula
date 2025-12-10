'use client'

import { useState } from 'react'

interface Message {
  id: number
  text: string
  timestamp: string
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchMessages = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/messages')
      const data = await res.json()
      setMessages(data.messages || [])
    } catch (error) {
      console.error('Error fetching messages:', error)
    } finally {
      setLoading(false)
    }
  }

  const addMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    setLoading(true)
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input }),
      })
      const data = await res.json()
      if (data.message) {
        setMessages([...messages, data.message])
        setInput('')
      }
    } catch (error) {
      console.error('Error adding message:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Simple Fullstack App
        </h1>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
          <form onSubmit={addMessage} className="mb-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter a message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add
              </button>
            </div>
          </form>

          <button
            onClick={fetchMessages}
            disabled={loading}
            className="w-full px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed mb-4"
          >
            {loading ? 'Loading...' : 'Refresh Messages'}
          </button>

          <div className="space-y-2">
            <h2 className="text-xl font-semibold mb-2">Messages:</h2>
            {messages.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No messages yet. Add one above!</p>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg"
                >
                  <p className="text-gray-800 dark:text-gray-200">{msg.text}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {new Date(msg.timestamp).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="text-center text-sm text-gray-600 dark:text-gray-400">
          <p>Built with Next.js • Ready for Vercel deployment</p>
        </div>
      </div>
    </main>
  )
}

