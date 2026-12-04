'use client'

import { useEffect, useState } from 'react'

/*
 * Above the sign-in form (admin.components.beforeLogin): a greeting for the time of day on the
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
    <div className="login-greeting">
      <p className="login-greeting__title">{greeting}</p>
      <p className="login-greeting__text">Devam etmek için kullanıcı adınız ve şifrenizle giriş yapın.</p>
    </div>
  )
}
