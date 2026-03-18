import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function LeaguePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: league, error } = await supabase
    .from('leagues')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !league) {
    return <main className="p-8">League not found.</main>
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{league.name}</h1>
      <p className="mt-2">Invite Code: {league.invite_code}</p>
    </main>
  )
}
