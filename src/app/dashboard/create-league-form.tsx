'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createLeague } from '@/app/actions/create-league'

export default function CreateLeagueForm() {
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleCreateLeague = async () => {
    try {
      setLoading(true)
      setError('')

      const league = await createLeague(name)

      router.push(`/league/${league.id}`)
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('Something went wrong')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mt-6 rounded-xl border p-4">
      <h2 className="text-lg font-semibold">Create a League</h2>

      <input
        type="text"
        placeholder="Enter league name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="mt-3 w-full rounded-lg border p-2"
      />

      <button
        onClick={handleCreateLeague}
        disabled={loading}
        className="mt-3 rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? 'Creating...' : 'Create League'}
      </button>

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  )
}
