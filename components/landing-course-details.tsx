'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CalendarDays, Check, Clock3, GraduationCap, Video, X } from 'lucide-react'
import type { Course } from '@/ttacademy-website/lib/content'
import { landingCourseImages } from '@/lib/landing-course-images'

const tabs = ['Overview', 'Curriculum', 'Class Schedule', 'Assessments', 'Certification'] as const
type DetailsTab = (typeof tabs)[number]

export default function LandingCourseDetails({
  course,
  tuitionPrice,
  regularTuitionPrice,
  onClose,
  onApply,
}: {
  course: Course | null
  tuitionPrice: string
  regularTuitionPrice: string | null
  onClose: () => void
  onApply: (course: Course) => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const suppressCloseRef = useRef(false)
  const [activeTab, setActiveTab] = useState<DetailsTab>('Overview')

  useEffect(() => {
    if (!course) return

    const dialog = dialogRef.current
    if (!dialog) return

    const previousOverflow = document.body.style.overflow
    const previousPaddingRight = document.body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `calc(${previousPaddingRight || '0px'} + ${scrollbarWidth}px)`
    }

    if (!dialog.open) dialog.showModal()
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPaddingRight
      if (dialog.open) dialog.close()
    }
  }, [course])

  useEffect(() => {
    setActiveTab('Overview')
  }, [course?.slug])

  if (!course) {
    return <dialog ref={dialogRef} className="course-details-dialog" />
  }

  const image = landingCourseImages[course.slug]
  const isInfographicCourse = course.slug === 'full-stack-development'
  const hasCurriculum = Boolean(course.curriculum?.length)
  const activeTabId = `course-details-${course.slug}-tab-${activeTab.toLowerCase().replaceAll(' ', '-')}`
  const panelId = `course-details-${course.slug}-panel`

  const handleApply = () => {
    suppressCloseRef.current = true
    dialogRef.current?.close()
    onApply(course)
  }

  const closeDetails = () => {
    const dialog = dialogRef.current
    if (!dialog?.open) return

    suppressCloseRef.current = true
    dialog.close()
    onClose()
  }

  const moveTab = (currentIndex: number, key: string) => {
    const nextIndex = key === 'Home'
      ? 0
      : key === 'End'
        ? tabs.length - 1
        : (currentIndex + (key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length

    setActiveTab(tabs[nextIndex])
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <dialog
      ref={dialogRef}
      className="course-details-dialog"
      aria-labelledby={`course-details-${course.slug}-title`}
      onClose={() => {
        if (suppressCloseRef.current) {
          suppressCloseRef.current = false
          return
        }
        onClose()
      }}
      onCancel={(event) => {
        event.preventDefault()
        closeDetails()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          closeDetails()
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDetails()
      }}
    >
      <div className="course-details">
        <header className="course-details__header">
          <div className={`course-details__image${isInfographicCourse ? ' course-details__image--infographic' : ''}`}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 760px) 100vw, 36vw"
              className={`landing-photo${isInfographicCourse ? ' landing-photo--infographic' : ''}`}
              style={isInfographicCourse ? { objectFit: 'contain', backgroundColor: '#1b191e' } : undefined}
            />
          </div>
          <div className="course-details__heading">
            <p className="landing-eyebrow">Course details</p>
            <h2 id={`course-details-${course.slug}-title`}>{course.title}</h2>
            <p>{course.description}</p>
            <div className="course-details__tuition">
              <span>Current tuition</span>
              <div className="course-details__prices">
                {regularTuitionPrice ? (
                  <del aria-label={`Regular tuition ${regularTuitionPrice}`}>{regularTuitionPrice}</del>
                ) : null}
                <strong>{tuitionPrice}</strong>
              </div>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="course-details__close"
            aria-label="Close course details"
            onClick={closeDetails}
          >
            <X aria-hidden="true" size={20} />
          </button>
        </header>

        <div className="course-details__tabs">
          <div role="tablist" aria-label={`${course.title} details`} className="course-details__tab-list">
            {tabs.map((tab, index) => {
              const tabId = `course-details-${course.slug}-tab-${tab.toLowerCase().replaceAll(' ', '-')}`
              return (
                <button
                  key={tab}
                  ref={(element) => { tabRefs.current[index] = element }}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  aria-controls={panelId}
                  tabIndex={activeTab === tab ? 0 : -1}
                  onClick={() => setActiveTab(tab)}
                  onKeyDown={(event) => {
                    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
                      event.preventDefault()
                      moveTab(index, event.key)
                    }
                  }}
                >
                  {tab}
                </button>
              )
            })}
          </div>
        </div>

        <div
          id={panelId}
          role="tabpanel"
          aria-labelledby={activeTabId}
          tabIndex={0}
          className="course-details__content"
        >
          {activeTab === 'Overview' && (
            <section className="course-details__section">
              <p className="landing-eyebrow">Overview</p>
              <h3>A clear view of the course</h3>
              <p>{course.description}</p>
              <h4>Learning outcomes</h4>
              <p>
                {hasCurriculum
                  ? 'The supplied curriculum does not list a separate outcomes statement. Review its documented modules and topics in the Curriculum tab.'
                  : 'Learning outcomes will be added when the course curriculum is published.'}
              </p>
            </section>
          )}

          {activeTab === 'Curriculum' && (
            <section className="course-details__section">
              <p className="landing-eyebrow">Curriculum</p>
              <h3>What the course covers</h3>
              {hasCurriculum ? (
                <div className="course-details__curriculum">
                  {course.curriculum?.map((section, sectionIndex) => (
                    <details key={section.title} className="course-details__module" open={sectionIndex === 0}>
                      <summary>{section.title}</summary>
                      <div className="course-details__weeks">
                        {section.weeks.map((week) => (
                          <details key={week.title} className="course-details__week">
                            <summary>{week.title}</summary>
                            <ul>
                              {week.topics.map((topic) => <li key={topic}>{topic}</li>)}
                            </ul>
                          </details>
                        ))}
                      </div>
                    </details>
                  ))}
                </div>
              ) : (
                <p className="course-details__coming-soon">Curriculum coming soon.</p>
              )}
            </section>
          )}

          {activeTab === 'Class Schedule' && (
            <section className="course-details__section">
              <p className="landing-eyebrow">Class schedule</p>
              <h3>Plan your learning time</h3>
              <dl className="course-details__facts">
                <div><dt><Video aria-hidden="true" /> Mode of learning</dt><dd>Live virtual classes</dd></div>
                {course.schedule.duration && (
                  <div><dt><CalendarDays aria-hidden="true" /> Programme duration</dt><dd>{course.schedule.duration}</dd></div>
                )}
                <div><dt><CalendarDays aria-hidden="true" /> Class frequency</dt><dd>{course.schedule.frequency}</dd></div>
                <div><dt><Clock3 aria-hidden="true" /> Session duration</dt><dd>{course.schedule.sessionLength}</dd></div>
              </dl>
            </section>
          )}

          {activeTab === 'Assessments' && (
            <section className="course-details__section">
              <p className="landing-eyebrow">Assessments</p>
              <h3>Practice and show your progress</h3>
              <p>Weekend assessments are part of the learning experience.</p>
              {course.assessmentWeights?.length ? (
                <ul className="course-details__assessment-list">
                  {course.assessmentWeights.map(({ title, weight }) => (
                    <li key={title}><span>{title}</span><strong>{weight}</strong></li>
                  ))}
                </ul>
              ) : null}
              {course.assessmentCriteria?.length ? (
                <div className="course-details__criteria">
                  <h4>Assessment criteria</h4>
                  {course.assessmentCriteria.map(({ title, detail }) => (
                    <div key={title}>
                      <h5><Check aria-hidden="true" />{title}</h5>
                      <p>{detail}</p>
                    </div>
                  ))}
                </div>
              ) : null}
              {!course.assessmentWeights?.length && !course.assessmentCriteria?.length && (
                <p>Course-specific assessment details will be shared with the curriculum.</p>
              )}
            </section>
          )}

          {activeTab === 'Certification' && (
            <section className="course-details__section">
              <p className="landing-eyebrow">Certification</p>
              <span className="course-details__certificate-icon"><GraduationCap aria-hidden="true" size={25} /></span>
              <h3>Certificate of completion</h3>
              <p>Students who successfully complete the course receive a certificate of completion.</p>
            </section>
          )}
        </div>

        <footer className="course-details__footer">
          <span>Questions about this course? Start an application and our team will follow up.</span>
          <button type="button" className="landing-button landing-button--solid" onClick={handleApply}>
            Apply Now <ArrowRight aria-hidden="true" size={16} />
          </button>
        </footer>
      </div>
    </dialog>
  )
}
