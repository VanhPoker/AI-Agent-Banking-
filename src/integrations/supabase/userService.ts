import { supabase } from '@/integrations/supabase/client'

export interface UserProfile {
  id: string
  email: string
  full_name?: string | null
  phone?: string | null
  date_of_birth?: string | null
  address?: string | null
  status?: string | null
  created_at?: string | null
  updated_at?: string | null
}

export async function getCurrentUserProfile(): Promise<UserProfile | null> {
  try {
    // Get current authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      console.error('Auth error:', authError)
      return null
    }

    // Get user profile from users table
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single()

    if (profileError) {
      console.error('Profile fetch error:', profileError)
      return null
    }

    return profile
  } catch (error) {
    console.error('Error getting user profile:', error)
    return null
  }
}

export async function updateUserProfile(updates: Partial<UserProfile>): Promise<{ success: boolean; error?: string }> {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      return { success: false, error: 'User not authenticated' }
    }

    const { error } = await supabase
      .from('users')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      } as any)
      .eq('id', user.id)

    if (error) {
      console.error('Profile update error:', error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error) {
    console.error('Error updating user profile:', error)
    return { success: false, error: 'An unexpected error occurred' }
  }
}

export interface SavedRecipient {
  id: string
  user_id: string | null
  nickname: string
  account_number: string
  bank_code?: string | null
  bank_name?: string | null
  recipient_name: string
  is_favorite?: boolean | null
  created_at?: string | null
  updated_at?: string | null
}

// Lấy danh sách người nhận đã lưu cho user hiện tại
export async function getSavedRecipients(): Promise<SavedRecipient[]> {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) return []

    const { data, error } = await supabase
      .from('saved_recipients')
      .select('*')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false })

    if (error) {
      console.error('Fetch saved_recipients error:', error)
      return []
    }
    return data || []
  } catch (err) {
    console.error('Error fetching saved_recipients:', err)
    return []
  }
}
