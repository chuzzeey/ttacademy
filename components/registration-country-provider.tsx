'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { LoaderCircle } from 'lucide-react'
import {
  REGISTRATION_COUNTRIES,
  type ForeignCurrency,
  type RegistrationCountry,
  type RegistrationCountryCode,
} from '@/lib/registration-pricing'

type ExchangeRates = Record<ForeignCurrency, number>
type RateStatus = 'idle' | 'loading' | 'ready' | 'error'

type ExchangeRatesResponse = {
  baseCurrency: 'NGN'
  rates: ExchangeRates
  updatedAt: string
}

type RegistrationCountryContextValue = {
  country: RegistrationCountry | null
  rateStatus: RateStatus
  rateError: string | null
  ratesUpdatedAt: string | null
  isReady: boolean
  selectCountry: (code: string) => void
  retryRates: () => void
  formatPrice: (amountNgn: number) => string | null
}

type CachedRates = ExchangeRatesResponse & { fetchedAt: number }

const RATES_TTL_MS = 86_400_000
const RegistrationCountryContext = createContext<RegistrationCountryContextValue | null>(null)

function isRatesResponse(value: unknown): value is ExchangeRatesResponse {
  if (typeof value !== 'object' || value === null) return false
  const payload = value as Record<string, unknown>
  if (payload.baseCurrency !== 'NGN' || typeof payload.updatedAt !== 'string') return false
  if (typeof payload.rates !== 'object' || payload.rates === null) return false
  const rates = payload.rates as Record<string, unknown>
  return (
    typeof rates.ZAR === 'number' &&
    Number.isFinite(rates.ZAR) &&
    rates.ZAR > 0 &&
    typeof rates.GHS === 'number' &&
    Number.isFinite(rates.GHS) &&
    rates.GHS > 0 &&
    Number.isFinite(Date.parse(payload.updatedAt))
  )
}

export function RegistrationCountryProvider({ children }: { children: ReactNode }) {
  const [countryCode, setCountryCode] = useState<RegistrationCountryCode | null>(null)
  const [rates, setRates] = useState<ExchangeRates | null>(null)
  const [ratesUpdatedAt, setRatesUpdatedAt] = useState<string | null>(null)
  const [rateStatus, setRateStatus] = useState<RateStatus>('idle')
  const [rateError, setRateError] = useState<string | null>(null)
  const [retryVersion, setRetryVersion] = useState(0)
  const cachedRatesRef = useRef<CachedRates | null>(null)

  const country = REGISTRATION_COUNTRIES.find(({ code }) => code === countryCode) ?? null

  useEffect(() => {
    let active = true

    if (!country) {
      setRateStatus('idle')
      setRateError(null)
      return () => {
        active = false
      }
    }

    if (country.currency === 'NGN') {
      setRateStatus('ready')
      setRateError(null)
      setRatesUpdatedAt(null)
      return () => {
        active = false
      }
    }

    const cached = cachedRatesRef.current
    if (cached && Date.now() - cached.fetchedAt < RATES_TTL_MS) {
      setRates(cached.rates)
      setRatesUpdatedAt(cached.updatedAt)
      setRateStatus('ready')
      setRateError(null)
      return () => {
        active = false
      }
    }

    setRateStatus('loading')
    setRateError(null)

    const loadRates = async () => {
      try {
        const response = await fetch('/api/exchange-rates', { cache: 'no-store' })
        if (!response.ok) throw new Error('Currency rates could not be loaded. Please try again.')

        const payload: unknown = await response.json()
        if (!isRatesResponse(payload)) throw new Error('The currency rate response was invalid. Please try again.')

        const cachedRates: CachedRates = { ...payload, fetchedAt: Date.now() }
        cachedRatesRef.current = cachedRates
        if (!active) return

        setRates(payload.rates)
        setRatesUpdatedAt(payload.updatedAt)
        setRateStatus('ready')
      } catch (error) {
        if (!active) return
        setRateStatus('error')
        setRateError(error instanceof Error ? error.message : 'Currency rates could not be loaded. Please try again.')
      }
    }

    void loadRates()

    return () => {
      active = false
    }
  }, [country, retryVersion])

  const selectCountry = useCallback((code: string) => {
    const match = REGISTRATION_COUNTRIES.find((item) => item.code === code)
    setCountryCode(match?.code ?? null)
  }, [])

  const retryRates = useCallback(() => {
    cachedRatesRef.current = null
    setRetryVersion((current) => current + 1)
  }, [])

  const isReady = Boolean(
    country &&
      (country.currency === 'NGN' ||
        (rateStatus === 'ready' && rates?.[country.currency as ForeignCurrency])),
  )

  const formatPrice = useCallback(
    (amountNgn: number) => {
      if (!country) return null

      const rate = country.currency === 'NGN' ? 1 : rates?.[country.currency]
      if (!rate) return null

      const digits = country.currency === 'NGN' ? 0 : 2
      return new Intl.NumberFormat(country.locale, {
        style: 'currency',
        currency: country.currency,
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      }).format(amountNgn * rate)
    },
    [country, rates],
  )

  const value = useMemo(
    () => ({
      country,
      rateStatus,
      rateError,
      ratesUpdatedAt,
      isReady,
      selectCountry,
      retryRates,
      formatPrice,
    }),
    [country, rateStatus, rateError, ratesUpdatedAt, isReady, selectCountry, retryRates, formatPrice],
  )

  return <RegistrationCountryContext.Provider value={value}>{children}</RegistrationCountryContext.Provider>
}

export function useRegistrationCountry() {
  const context = useContext(RegistrationCountryContext)
  if (!context) throw new Error('useRegistrationCountry must be used within RegistrationCountryProvider.')
  return context
}

export function RegistrationCountrySelector() {
  const { country, rateStatus, rateError, ratesUpdatedAt, selectCountry, retryRates } = useRegistrationCountry()

  const statusText = !country
    ? 'Select your registration country to view courses and tuition.'
    : country.currency === 'NGN'
      ? 'Prices updated for Nigeria. Tuition is shown in NGN.'
      : rateStatus === 'loading' || rateStatus === 'idle'
        ? `Updating prices for ${country.name}…`
        : rateStatus === 'error'
          ? rateError
          : `Prices updated for ${country.name}. Rates are indicative and refreshed daily.`

  return (
    <div id="registration-country-picker" className="registration-country-picker">
      <label htmlFor="registration-country-select">Select your registration country</label>
      <select
        id="registration-country-select"
        value={country?.code ?? ''}
        onChange={(event) => selectCountry(event.currentTarget.value)}
        aria-describedby="registration-country-status"
      >
        <option value="">Choose a country</option>
        {REGISTRATION_COUNTRIES.map(({ code, name, currency }) => (
          <option key={code} value={code}>{name} ({currency})</option>
        ))}
      </select>
      <div id="registration-country-status" className="registration-country-picker__status" aria-live="polite">
        {(rateStatus === 'loading' || (country?.currency !== 'NGN' && rateStatus === 'idle')) && country ? (
          <LoaderCircle aria-hidden="true" size={16} className="registration-country-picker__spinner" />
        ) : null}
        <span>{statusText}</span>
        {country && country.currency !== 'NGN' && rateStatus === 'ready' && ratesUpdatedAt ? (
          <small>
            Rate date: {new Date(ratesUpdatedAt).toLocaleDateString(country.locale)}
          </small>
        ) : null}
        {rateStatus === 'error' ? (
          <button type="button" onClick={retryRates}>Retry rates</button>
        ) : null}
      </div>
    </div>
  )
}

export function RegistrationCountryGate({ children }: { children: ReactNode }) {
  const { country, rateStatus, rateError, isReady, retryRates } = useRegistrationCountry()

  if (!country) {
    return (
      <div className="registration-country-gate">
        <p>Please select your registration country to view the courses and application form.</p>
        <button type="button" onClick={focusCountrySelector}>Select registration country</button>
      </div>
    )
  }

  if (!isReady) {
    return (
      <div className="registration-country-gate" role={rateStatus === 'error' ? 'alert' : 'status'}>
        <p>
          {rateStatus === 'error'
            ? rateError ?? 'Exchange rates could not be loaded.'
            : `Updating tuition for ${country.name}. Please wait…`}
        </p>
        {rateStatus === 'error' ? (
          <button type="button" onClick={retryRates}>Retry rates</button>
        ) : (
          <LoaderCircle aria-hidden="true" size={20} className="registration-country-picker__spinner" />
        )}
      </div>
    )
  }

  return children
}

function focusCountrySelector() {
  const selector = document.getElementById('registration-country-select')
  selector?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  selector?.focus({ preventScroll: true })
}
