import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { App } from './App'

describe('App', () => {
  it('opens in Russian and follows the language switch', async () => {
    render(<App />)
    expect(document.documentElement.lang).toBe('ru')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Делаю приложения')

    await userEvent.click(screen.getByRole('button', { name: 'O‘zbekcha' }))

    expect(document.documentElement.lang).toBe('uz')
    expect(document.title).toBe('Bekzod Temirov, frontend dasturchi')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Bank va universitet')
  })

  it('lists the mobile apps in the agreed order', () => {
    render(<App />)
    const apps = within(screen.getByRole('group', { name: 'Мои приложения' })).getAllByRole('button')
    expect(apps.map((button) => button.textContent)).toEqual([
      'PDP Student',
      'UYGO',
      'UyGo Work',
      'ösiş.uz',
      'PDP Junior',
      'PDP School',
    ])
  })

  it('goes back to the first screen when another app is picked', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: 'Оценки' }))
    expect(screen.getByAltText('PDP Student: Оценки')).toBeTruthy()

    await userEvent.click(screen.getByRole('button', { name: 'UyGo Work' }))
    expect(screen.getByAltText('UyGo Work: Заказы')).toBeTruthy()
  })
})
