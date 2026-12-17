export const REGISTRATION_COUNTRIES = [
  { code: 'NG', name: 'Nigeria', dialCode: '+234', currency: 'NGN', locale: 'en-NG' },
  { code: 'ZA', name: 'South Africa', dialCode: '+27', currency: 'ZAR', locale: 'en-ZA' },
  { code: 'GH', name: 'Ghana', dialCode: '+233', currency: 'GHS', locale: 'en-GH' },
] as const

export type RegistrationCountry = (typeof REGISTRATION_COUNTRIES)[number]
export type RegistrationCountryCode = RegistrationCountry['code']
export type ForeignCurrency = Extract<RegistrationCountry['currency'], 'ZAR' | 'GHS'>

export const CURRENT_TUITION_NGN = 50_000

export const REGULAR_TUITION_NGN_BY_COURSE: Partial<Record<string, number>> = {
  'ai-automation': 350_000,
  cybersecurity: 400_000,
  'ethical-hacking': 400_000,
  'ai-agent-development': 400_000,
  'web-development': 350_000,
  'backend-development': 350_000,
  'frontend-development': 300_000,
  'data-analysis': 350_000,
  'graphic-design-branding': 300_000,
  'uiux-design': 300_000,
  'cloud-computing': 400_000,
  'ai-video-creation': 250_000,
}
