/** One character, lower-cased with diacritics stripped (Turkish dotless ı included). */
export const foldChar = (char: string): string =>
  char.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/\p{Diacritic}/gu, '')

/** Lower-cases and strips diacritics so "Şikâyet" and "sikayet" match. */
export const toSearchText = (value: string): string =>
  Array.from(value, foldChar).join('').replace(/\s+/g, ' ').trim()
