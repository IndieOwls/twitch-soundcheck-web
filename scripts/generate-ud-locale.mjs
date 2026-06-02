/**
 * Generates an "upside-down" dev locale from the English PO catalog.
 *
 * This is a fun, zero-cost way to verify the i18n pipeline is working
 * during development — every string appears visually transformed so you
 * can immediately tell translation is active.
 *
 * Usage:  node scripts/generate-ud-locale.mjs
 *
 * Requires the English catalog to exist (run `lingui extract` first).
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const DIR = dirname(fileURLToPath(import.meta.url))
const EN_PATH = resolve(DIR, '..', 'src/app/i18n/locales/en.po')
const UD_PATH = resolve(DIR, '..', 'src/app/i18n/locales/ud.po')

if (!existsSync(EN_PATH)) {
  console.warn('English catalog not found. Run `lingui extract` first.')
  process.exit(0)
}

const flipMap = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ',
  f: 'ɟ', g: 'ɓ', h: 'ɥ', i: 'ı', j: 'ɾ',
  k: 'ʞ', l: 'ʃ', m: 'ɯ', n: 'u', o: 'o',
  p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ',
  u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
  A: '∀', B: '၁2', C: 'Ɔ', D: 'ᝡ', E: 'Ǝ',
  F: 'Ⅎ', G: '⅁', H: 'H', I: 'I', J: 'Ⴋ',
  K: '⋊', L: '⅂', M: 'W', N: 'N', O: 'O',
  P: 'Ԁ', Q: 'Q', R: '᳚', S: 'S', T: '⊥',
  U: '∩', V: 'ᴧ', W: 'M', X: 'X', Y: '⅄', Z: 'Z',
  '0': '0', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ',
  '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6',
  '.': '˙', ',': '˙',
  '?': '¿', '!': '¡', '"': '„',
  "'": ',', '`': "'",
  '(': ')', ')': '(', '[': ']', ']': '[',
  '{': '}', '}': '{', '<': '>', '>': '<',
  '&': '⅋', _: '‾',
}

function flip(text) {
  return [...text]
    .map((ch) => flipMap[ch] || ch)
    .reverse()
    .join('')
}

let po = readFileSync(EN_PATH, 'utf-8')

// Flip every msgstr while preserving the PO structure
po = po.replace(/^msgstr "(.+)"$/gm, (_, str) => {
  const flipped = flip(str)
  return `msgstr "${flipped}"`
})

// Set language header to 'ud'
po = po.replace(/^"Language: en\\n"$/m, '"Language: ud\\n"')

writeFileSync(UD_PATH, po)
console.log('Generated upside-down locale at:', UD_PATH)
