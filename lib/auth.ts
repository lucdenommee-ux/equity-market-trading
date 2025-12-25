import { supabase } from './supabase'

export interface AuthUser {
  id: string
  email: string
  fullName?: string
  kycStatus: 'pending' | 'submitted' | 'approved' | 'rejected'
}

export async function signUp(email: string, password: string, fullName: string) {
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  })

  if (authError) throw authError
  if (!authData.user) throw new Error('No user returned')

  const { error: profileError } = await supabase
    .from('profiles')
    .insert({
      id: authData.user.id,
      email: authData.user.email!,
      full_name: fullName,
      kyc_status: 'pending',
    })

  if (profileError) throw profileError

  const { error: walletError } = await supabase
    .from('wallets')
    .insert({
      user_id: authData.user.id,
      neural_balance: 1000,
      usd_balance: 100,
    })

  if (walletError) throw walletError

  return authData.user
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) throw error
  return data.user
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle()

  if (!profile) return null

  return {
    id: user.id,
    email: user.email!,
    fullName: profile.full_name,
    kycStatus: profile.kyc_status,
  }
}
