'use server'

import { createClient } from '@/lib/supabase/server'

function generateInviteCode(length = 8): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  return Array.from({ length }, () =>
    chars.charAt(Math.floor(Math.random() * chars.length))
  ).join('')
}

export async function createLeague(name: string) {
  if (!name.trim()) {
    throw new Error('League name is required')
  }

  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('You must be logged in to create a league')
  }

  const invite_code = generateInviteCode()

  const { data: league, error: leagueError } = await supabase
    .from('leagues')
    .insert({
      name: name.trim(),
      owner_id: user.id,
      invite_code,
    })
    .select()
    .single()

  if (leagueError) {
    throw new Error(leagueError.message)
  }

  const { error: memberError } = await supabase
    .from('league_members')
    .insert({ league_id: league.id, user_id: user.id })

  if (memberError) {
    throw new Error(memberError.message)
  }

  return league
}
