import { describe, expect, it } from 'vitest'
import { requestCopy } from '../i18n/copy'
import { composeLetter, mailtoHref } from './letter'

const fields = { name: 'Aziza', reach: '@aziza', topic: 'Sayt', message: 'Salom & rahmat\n100%' }

describe('composeLetter', () => {
  it('writes the letter in the language of the form', () => {
    expect(composeLetter(fields, requestCopy.uz)).toEqual({
      subject: 'bekzod.dev saytidan ariza: Sayt',
      body: 'Ismingiz: Aziza\nTelefon, Telegram yoki pochta: @aziza\nNima haqida? Sayt\n\nSalom & rahmat\n100%',
    })
  })
})

describe('mailtoHref', () => {
  it('keeps special characters of the message intact', () => {
    const letter = composeLetter(fields, requestCopy.uz)
    const { searchParams, pathname } = new URL(mailtoHref('me@example.com', letter))
    expect(pathname).toBe('me@example.com')
    expect(searchParams.get('subject')).toBe(letter.subject)
    expect(searchParams.get('body')).toBe(letter.body)
  })
})
