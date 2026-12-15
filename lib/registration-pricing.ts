export const REGISTRATION_COUNTRIES = [
  { code: 'NG', name: 'Nigeria', dialCode: '+234', currency: 'NGN', locale: 'en-NG' },
  { code: 'ZA', name: 'South Africa', dialCode: '+27', currency: 'ZAR', locale: 'en-ZA' },
  { code: 'GH', name: 'Ghana', dialCode: '+233', currency: 'GHS', locale: 'en-GH' },
] as const

export type RegistrationCountry = (typeof REGISTRATION_COUNTRIES)[number]
export type RegistrationCountryCode = RegistrationCountry['code']
export type ForeignCurrency = Extract<RegistrationCountry['currency'], 'ZAR' | 'GHS'>

export const CURRENT_TUITION_NGN = 50_000
