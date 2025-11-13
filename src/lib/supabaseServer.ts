// src/lib/supabaseServer.ts
import { cookies } from 'next/headers'
import { createClient } from '@supabase/supabase-js'

export const createClientServer = () => {
    const cookieStore = cookies()
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll().map(c => ({ name: c.name, value: c.value }))
                },
                set(name, value, options) {
                    cookieStore.set({ name, value, ...options })
                },
                remove(name, options) {
                    cookieStore.set({ name, value: '', ...options })
                }
            }
        }
    )
}

