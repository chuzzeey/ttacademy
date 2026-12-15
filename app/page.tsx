import { Geist } from 'next/font/google'
import type { Metadata } from 'next'
import Home from '@/components/home'
import Benefits from '@/components/benefits'
import ApplicationSteps from '@/components/application-steps'
import Contact, { HeaderNav } from '@/components/contact'
import Join from '@/components/join'
import FAQ from '@/components/faq'
import Footer from '@/components/footer'
import LearningExperience from '@/components/learning-experience'
import { RegistrationCountryProvider } from '@/components/registration-country-provider'

const geist = Geist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist',
})

export const metadata: Metadata = {
  title: 'Tech Trailblazer Academy | Practical technology education',
  description: 'Accessible live classes, clear course schedules and practical technology education. Explore course details and supplied curricula before you apply.',
}

export default function HomePage() {
  return (
    <main className={`${geist.variable} landing-page min-w-0 overflow-x-clip`}>
      <HeaderNav />
      <RegistrationCountryProvider>
        <Home />
        <ApplicationSteps />
        <LearningExperience />
        <Contact />
      </RegistrationCountryProvider>
      <Benefits />
      <FAQ />
      <Join />
      <Footer />
    </main>
  )
}