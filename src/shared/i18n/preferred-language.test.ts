import { afterEach, describe, expect, it, vi } from 'vitest'
import { readPreferredLanguage, savePreferredLanguage } from './preferred-language'

afterEach(() => history.replaceState(null, '', '/'))

describe('readPreferredLanguage', () => {
  it('starts in Russian', () => {
    expect(readPreferredLanguage()).toBe('ru')
  })

  it('remembers the earlier choice', () => {
    savePreferredLanguage('uz')
    expect(readPreferredLanguage()).toBe('uz')
  })

  it('lets a link win over the earlier choice', () => {
    savePreferredLanguage('uz')
    history.replaceState(null, '', '/?lang=en')
    expect(readPreferredLanguage()).toBe('en')
  })

  it('ignores a language the site does not have', () => {
    history.replaceState(null, '', '/?lang=de')
    expect(readPreferredLanguage()).toBe('ru')
  })

  it('works when the browser blocks storage', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError')
    })
    expect(readPreferredLanguage()).toBe('ru')
  })
})
