import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import SignOutButton from './sign-out-button'
import CreateLeagueForm from './create-league-form'

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-2">Logged in as: {user.email}</p>

      <CreateLeagueForm />

      <div className="mt-6">
        <SignOutButton />
      </div>
    </main>
  )
}
