'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

export default function CohortCountdown() {
    const [countdown, setCountdown] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    })

    useEffect(() => {
        const targetDate = new Date('2027-01-17T00:00:00')

        const updateCountdown = () => {
            const remaining = Math.max(0, targetDate.getTime() - Date.now())
            const totalSeconds = Math.floor(remaining / 1000)

            setCountdown({
                days: Math.floor(totalSeconds / 86400),
                hours: Math.floor((totalSeconds % 86400) / 3600),
                minutes: Math.floor((totalSeconds % 3600) / 60),
                seconds: totalSeconds % 60,
            })
        }

        updateCountdown()
        const interval = window.setInterval(updateCountdown, 1000)
        return () => window.clearInterval(interval)
    }, [])

    return (
        <div
            className="mt-8 max-w-xl rounded-2xl border border-emerald-200/15 bg-[#10251b]/90 p-4 shadow-[0_16px_48px_rgba(0,0,0,0.2)] sm:p-5"
            aria-label="Countdown to January 17, 2027"
        >
            <div className="flex items-center gap-4">
                <Image
                    className="h-auto w-28 shrink-0 object-contain sm:w-36"
                    src="/academy-logo-header.webp"
                    alt="Tech Trailblazer Academy"
                    width={830}
                    height={223}
                    unoptimized
                />
                <div className="flex flex-col gap-1">
                    <span className="text-xs font-medium text-emerald-100/70 sm:text-sm">
                        Next cohort begins
                    </span>
                    <strong className="text-sm font-semibold text-white sm:text-base">
                        January 20, 2027
                    </strong>
                </div>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-live="off">
                {[
                    ['Days', countdown.days],
                    ['Hours', countdown.hours],
                    ['Minutes', countdown.minutes],
                    ['Seconds', countdown.seconds],
                ].map(([label, value]) => (
                    <div
                        key={String(label)}
                        className="flex flex-col items-center rounded-xl border border-emerald-100/10 bg-white/[0.04] py-2.5"
                    >
                        <strong className="text-xl font-semibold tabular-nums text-white sm:text-2xl">
                            {String(value).padStart(2, '0')}
                        </strong>
                        <span className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-emerald-100/65 sm:text-xs">
                            {label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}
