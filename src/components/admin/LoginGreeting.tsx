'use client'

import { useEffect, useState } from 'react'

/*
 * Top of the sign-in card (inside Brand.tsx → Logo): a greeting for the time of day on the
 * visitor's own clock. Rendered after mount, so the server's time zone never shows.
 */
function greetingFor(hour: number) {
  if (hour >= 5 && hour < 12) return 'Günaydın'
  if (hour >= 12 && hour < 18) return 'İyi günler'
  if (hour >= 18 && hour < 23) return 'İyi akşamlar'
  return 'İyi geceler'
}

export function LoginGreeting() {
  const [greeting, setGreeting] = useState('Hoş geldiniz')
  useEffect(() => setGreeting(greetingFor(new Date().getHours())), [])
  return (
    <p className="login-head__greeting">{greeting}</p>
  )
}
