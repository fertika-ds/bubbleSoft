'use client'
import { useEffect } from 'react'
import { Capacitor } from '@capacitor/core'
import { Browser } from '@capacitor/browser'
import { App } from '@capacitor/app'

import { useState } from 'react'
import { Droplets, Loader2, WashingMachine } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'

function GoogleIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5"><path fill="#4285F4" d="M21.35 12.23c0-.74-.07-1.45-.21-2.13H12v4.03h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.69 2.91-4.18 2.91-7.29Z"/><path fill="#34A853" d="M12 21.99c2.63 0 4.84-.87 6.45-2.36l-3.14-2.45c-.87.58-1.98.92-3.31.92-2.54 0-4.69-1.72-5.46-4.03H3.3v2.53A9.74 9.74 0 0 0 12 21.99Z"/><path fill="#FBBC05" d="M6.54 14.07A5.86 5.86 0 0 1 6.23 12c0-.72.12-1.42.31-2.07V7.4H3.3A9.98 9.98 0 0 0 2.24 12c0 1.66.4 3.23 1.06 4.6l3.24-2.53Z"/><path fill="#EA4335" d="M12 5.9c1.43 0 2.71.49 3.72 1.45l2.79-2.79C16.84 2.88 14.63 2 12 2a9.74 9.74 0 0 0-8.7 5.4l3.24 2.53C7.31 7.62 9.46 5.9 12 5.9Z"/></svg>
}

export default function LoginPage() {
  const [isSigningIn, setIsSigningIn] = useState(false)
  const [error, setError] = useState('')

useEffect(() => {
  if (!Capacitor.isNativePlatform()) return
  const supabase = createClient()

  const listener = App.addListener('appUrlOpen', async ({ url }) => {
    const code = new URL(url).searchParams.get('code')
    if (!code) return
    await Browser.close().catch(() => {})
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (error) {
      setError('Proses login gagal. Coba lagi.')
      setIsSigningIn(false)
      return
    }
    window.location.href = '/dashboard'
  })

  return () => { listener.then((l) => l.remove()) }
}, [])

async function handleSignIn() {
  setError('')
  setIsSigningIn(true)
  const supabase = createClient()
  const native = Capacitor.isNativePlatform()

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: native ? 'com.bubblesoft.app://auth/callback' : `${location.origin}/auth/callback`,
      skipBrowserRedirect: native,
    },
  })

  if (error) {
    setError('Proses login gagal. Coba lagi.')
    setIsSigningIn(false)
    return
  }
  if (native && data?.url) await Browser.open({ url: data.url })
}

  return <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-sky-50 px-4 py-10 text-slate-950"><div aria-hidden="true" className="absolute -left-24 -top-24 size-72 rounded-full bg-sky-100/80 blur-3xl"/><div aria-hidden="true" className="absolute -bottom-32 -right-24 size-96 rounded-full bg-white/80 blur-3xl"/><div aria-hidden="true" className="absolute left-[12%] top-[18%] size-3 rounded-full border border-white/90 bg-white/50 shadow-[0_0_18px_rgba(255,255,255,0.95)]"/><div aria-hidden="true" className="absolute bottom-[20%] right-[13%] size-5 rounded-full border border-white/80 bg-white/30 shadow-[0_0_24px_rgba(255,255,255,0.9)]"/><Card className="relative w-full max-w-md overflow-hidden rounded-2xl border-white/80 bg-white/90 shadow-[0_24px_70px_-28px_rgba(14,116,144,0.35)] backdrop-blur-sm"><div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 size-64 rotate-12 rounded-full bg-gradient-to-br from-white/90 via-sky-100/40 to-transparent blur-2xl"/><div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-[-9rem] size-72 rounded-full bg-gradient-to-tr from-sky-100/70 via-white/60 to-transparent blur-2xl"/><CardHeader className="relative items-center px-7 pb-5 pt-9 text-center sm:px-10 sm:pt-11"><div className="relative mb-5 flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-white via-sky-100 to-sky-200 text-sky-600 shadow-[inset_4px_4px_10px_rgba(255,255,255,0.95),inset_-5px_-6px_12px_rgba(125,211,252,0.35),0_8px_18px_rgba(56,189,248,0.16)] ring-1 ring-white/90"><div aria-hidden="true" className="absolute left-3 top-2 size-3 rounded-full bg-white/80 blur-[1px]"/><WashingMachine className="relative size-8" strokeWidth={1.8}/><Droplets className="absolute -right-2 -top-2 size-5 fill-sky-300 text-sky-500"/></div><CardTitle className="text-2xl font-semibold tracking-tight text-slate-900">Bubble Soft</CardTitle><CardDescription className="mt-2 max-w-xs text-sm leading-6 text-slate-500">Sistem Manajemen Laundry Cloud &amp; Paperless</CardDescription></CardHeader><CardContent className="px-7 pb-9 sm:px-10 sm:pb-11"><Button type="button" variant="outline" onClick={handleSignIn} disabled={isSigningIn} className="h-12 w-full rounded-xl border-slate-200 bg-white text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-200 hover:bg-sky-50 hover:text-slate-900">{isSigningIn ? <Loader2 data-icon="inline-start" className="animate-spin"/> : <GoogleIcon/>}{isSigningIn ? 'Menghubungkan...' : 'Sign in with Google'}</Button><p className="mt-6 text-center text-xs leading-5 text-slate-400">Akses aman berbasis Google OAuth. Khusus Admin &amp; Kasir Toko.</p></CardContent></Card>{error && <p className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-xl bg-red-50 px-4 py-2 text-sm text-red-600 shadow">{error}</p>}</main>
}
