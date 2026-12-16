import { useEffect } from 'react'
import { useCopy } from '@/shared/i18n'
import { About } from '@/widgets/about'
import { AppShowcase } from '@/widgets/app-showcase'
import { Contact } from '@/widgets/contact'
import { Header } from '@/widgets/header'
import { Hero } from '@/widgets/hero'
import { Work } from '@/widgets/work'
import { Xonobod } from '@/widgets/xonobod'
import { pageTitle } from './title'

export function HomePage() {
  const title = useCopy(pageTitle)

  useEffect(() => {
    document.title = title
  }, [title])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <AppShowcase />
        <About />
        <Xonobod />
      </main>
      <Contact />
    </>
  )
}
