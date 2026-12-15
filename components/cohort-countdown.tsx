'use client'

import { useEffect, useState } from 'react'

export default function CohortCountdown() {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const targetDate = new Date('2027-01-20T00:00:00')
    const updateCountdown = () => {
      const remaining = Math.max(0, targetDate.getTime() - Date.now())
      const totalSeconds = Math.floor(remaining / 1000)

      setCountdown({
        days: Math.floor(totalSeconds / 86_400),
        hours: Math.floor((totalSeconds % 86_400) / 3600),
        minutes: Math.floor((totalSeconds % 3600) / 60),
        seconds: totalSeconds % 60,
      })
    }

    updateCountdown()
    const interval = window.setInterval(updateCountdown, 1000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="landing-cohort" aria-label="Countdown to the cohort starting January 20, 2027">
      <div>
        <p className="landing-eyebrow">Next cohort starts</p>
        <strong>20 January – 20 May, 2027</strong>
      </div>
      <div className="landing-cohort__timer" role="timer" aria-live="off">
        {[
          ['Days', countdown.days],
          ['Hours', countdown.hours],
          ['Minutes', countdown.minutes],
          ['Seconds', countdown.seconds],
        ].map(([label, value]) => (
          <div key={String(label)}>
            <strong>{String(value).padStart(2, '0')}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
