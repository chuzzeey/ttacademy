'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Course } from '@/ttacademy-website/lib/content'
import { courses } from '@/ttacademy-website/lib/content'
import LandingCourseCard from './landing-course-card'
import LandingCourseDetails from './landing-course-details'
import { CURRENT_TUITION_NGN, REGULAR_TUITION_NGN_BY_COURSE } from '@/lib/registration-pricing'
import { RegistrationCountryGate, useRegistrationCountry } from './registration-country-provider'

function ApplicationSteps() {
  const { formatPrice } = useRegistrationCountry()
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [detailsCourse, setDetailsCourse] = useState<Course | null>(null)
  const [restoreDetailsFocus, setRestoreDetailsFocus] = useState(false)
  const [restoreApplyFocus, setRestoreApplyFocus] = useState(false)
  const detailsTriggerRef = useRef<HTMLButtonElement | null>(null)
  const applicationTriggerRef = useRef<HTMLButtonElement | null>(null)
  const tuitionPrice = formatPrice(CURRENT_TUITION_NGN) ?? ''
  const regularTuitionPriceFor = (slug: string) => {
    const regularTuitionNgn = REGULAR_TUITION_NGN_BY_COURSE[slug]
    return regularTuitionNgn === undefined ? null : formatPrice(regularTuitionNgn)
  }
  const detailsRegularTuitionPrice = detailsCourse ? regularTuitionPriceFor(detailsCourse.slug) : null

  useEffect(() => {
    if (detailsCourse || !restoreDetailsFocus) return
    window.requestAnimationFrame(() => detailsTriggerRef.current?.focus())
    setRestoreDetailsFocus(false)
  }, [detailsCourse, restoreDetailsFocus])

  useEffect(() => {
    if (selectedCourse || !restoreApplyFocus) return
    window.requestAnimationFrame(() => applicationTriggerRef.current?.focus())
    setRestoreApplyFocus(false)
  }, [restoreApplyFocus, selectedCourse])

  useEffect(() => {
    if (!selectedCourse) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCourse(null)
        setRestoreApplyFocus(true)
      }
    }
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [selectedCourse])

  const openDetails = (course: Course, trigger: HTMLButtonElement) => {
    detailsTriggerRef.current = trigger
    setRestoreDetailsFocus(false)
    setDetailsCourse(course)
  }

  const closeDetails = () => {
    setRestoreDetailsFocus(true)
    setDetailsCourse(null)
  }

  const beginApplication = (course: Course, trigger: HTMLButtonElement | null) => {
    applicationTriggerRef.current = trigger
    setRestoreApplyFocus(true)
    setSelectedCourse(course)
    setDetailsCourse(null)
  }

  const confirmCourseApplication = () => {
    if (!selectedCourse) return

    const course = selectedCourse
    applicationTriggerRef.current = null
    setRestoreApplyFocus(false)
    setSelectedCourse(null)
    window.dispatchEvent(new CustomEvent('ttacademy:select-application-course', {
      detail: { course: course.title.toLowerCase() },
    }))
    window.requestAnimationFrame(() => {
      const courseField = document.getElementById('application-course')
      courseField?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      courseField?.focus({ preventScroll: true })
    })
  }

  return (
    <>
      <section id="application-process" aria-labelledby="application-process-title" className="landing-courses scroll-mt-20">
        <div className="landing-container">
          <div className="landing-section-heading">
            <div>
              <p className="landing-eyebrow">Courses</p>
              <h2 id="application-process-title">Find your course</h2>
            </div>
            <p>Compare the course outlines, schedules and session lengths before you apply.</p>
          </div>

          <RegistrationCountryGate>
            <ul className="landing-course-grid">
              {courses.map((course) => (
                <LandingCourseCard
                  key={course.slug}
                  course={course}
                  tuitionPrice={tuitionPrice}
                  regularTuitionPrice={regularTuitionPriceFor(course.slug)}
                  onViewCurriculum={openDetails}
                  onApply={(selected, trigger) => beginApplication(selected, trigger)}
                />
              ))}
            </ul>
          </RegistrationCountryGate>
        </div>
      </section>

      <LandingCourseDetails
        course={detailsCourse}
        tuitionPrice={tuitionPrice}
        regularTuitionPrice={detailsRegularTuitionPrice}
        onClose={closeDetails}
        onApply={(course) => beginApplication(course, detailsTriggerRef.current)}
      />

      {selectedCourse && (
        <div
          className="landing-application-confirmation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedCourse(null)
              setRestoreApplyFocus(true)
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-confirmation-title"
            className="landing-application-confirmation__dialog"
          >
            <p className="landing-eyebrow">Course application</p>
            <h2 id="course-confirmation-title">Apply for {selectedCourse.title}?</h2>
            <p>We&apos;ll select this course in the application form and take you there now.</p>
            <div>
              <button
                type="button"
                autoFocus
                onClick={() => {
                  setSelectedCourse(null)
                  setRestoreApplyFocus(true)
                }}
                className="landing-button landing-button--outline"
              >
                Not yet
              </button>
              <button type="button" onClick={confirmCourseApplication} className="landing-button landing-button--solid">
                Continue <ArrowUpRight aria-hidden="true" size={16} />
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  )
}

export default ApplicationSteps
