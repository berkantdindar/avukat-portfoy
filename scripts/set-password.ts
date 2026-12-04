/**
 * Gives a panel user a new password (the site sends no e-mail, so there is no "forgot password").
 * Also lifts the lock set after too many failed sign-ins.
 *
 *   npx payload run scripts/set-password.ts                  → lists the user names
 *   npx payload run scripts/set-password.ts <kullanıcı adı>  → sets a new random password and prints it
 *
 * Send the printed password to the user; they can change it under their account in the panel.
 */
import { randomInt } from 'node:crypto'
import { getPayload } from 'payload'

import config from '../src/payload.config'

const payload = await getPayload({ config })
const username = process.argv.slice(2).find((arg) => !arg.startsWith('-'))

const { docs: users } = await payload.find({ collection: 'users', limit: 100, depth: 0 })

if (!username) {
  console.log('Kullanıcılar:')
  for (const user of users) console.log(`  ${user.username}${user.name ? `  (${user.name})` : ''}`)
  console.log('\nYeni şifre için: npx payload run scripts/set-password.ts <kullanıcı adı>')
  process.exit(0)
}

const user = users.find((u) => u.username === username)
if (!user) {
  console.error(`"${username}" adlı kullanıcı yok. Kullanıcıları görmek için komutu adsız çalıştırın.`)
  process.exit(1)
}

// easy to read aloud or type: no look-alike characters (0/O, 1/l/I)
const ALPHABET = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const part = () => Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('')
const password = [part(), part(), part(), part()].join('-')

await payload.update({ collection: 'users', id: user.id, data: { password }, overrideAccess: true })
await payload.unlock({ collection: 'users', data: { username }, overrideAccess: true })

console.log(`\n${username} için yeni şifre:\n\n    ${password}\n`)
console.log('Bu şifreyi kullanıcıya iletin; panelde sağ üstteki hesabından değiştirebilir.')
process.exit(0)
