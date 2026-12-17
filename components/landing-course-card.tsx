import Image from 'next/image'
import { ArrowUpRight, CalendarDays, Clock3 } from 'lucide-react'
import type { Course } from '@/ttacademy-website/lib/content'
import { courseIcons } from '@/lib/course-icons'
import { landingCourseImages } from '@/lib/landing-course-images'
import CourseDurationBadge from '@/components/course-duration-badge'

export default function LandingCourseCard({
  course,
  tuitionPrice,
  regularTuitionPrice,
  onViewCurriculum,
  onApply,
}: {
  course: Course
  tuitionPrice: string
  regularTuitionPrice: string | null
  onViewCurriculum: (course: Course, trigger: HTMLButtonElement) => void
  onApply: (course: Course, trigger: HTMLButtonElement) => void
}) {
  const image = landingCourseImages[course.slug]
  const CourseIcon = courseIcons[course.title]
  const isInfographicCourse = course.slug === 'full-stack-development'

  return (
    <li className="landing-course-card">
      <article>
        <div className={`landing-course-card__image${isInfographicCourse ? ' landing-course-card__image--infographic' : ''}`}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 760px) calc(100vw - clamp(2.5rem, 8vw, 6.75rem)), (max-width: 1100px) calc((100vw - clamp(2.5rem, 8vw, 6.75rem) - 1.25rem) / 2), calc((min(100vw, 1320px) - clamp(2.5rem, 8vw, 6.75rem) - 2.5rem) / 3)"
            loading="lazy"
            className={`landing-photo${isInfographicCourse ? ' landing-photo--infographic' : ''}`}
            style={isInfographicCourse ? { objectFit: 'contain', backgroundColor: '#1b191e' } : undefined}
          />
        </div>

        <div className="landing-course-card__body">
          <CourseDurationBadge duration={course.schedule.duration} />

          <div className="landing-course-card__title">
            <span className="landing-course-card__icon">
              <CourseIcon aria-hidden="true" size={19} strokeWidth={1.7} />
            </span>
            <h3>{course.title}</h3>
          </div>

          <p className="landing-course-card__description">{course.description}</p>

          <div className="landing-course-card__tuition">
            <span>Current tuition</span>
            <div className="landing-course-card__prices">
              {regularTuitionPrice ? (
                <del aria-label={`Regular tuition ${regularTuitionPrice}`}>{regularTuitionPrice}</del>
              ) : null}
              <strong>{tuitionPrice}</strong>
            </div>
          </div>

          <dl className="landing-course-card__schedule">
            <div>
              <dt><CalendarDays aria-hidden="true" size={15} /> Class frequency</dt>
              <dd>{course.schedule.frequency}</dd>
            </div>
            <div>
              <dt><Clock3 aria-hidden="true" size={15} /> Session length</dt>
              <dd>{course.schedule.sessionLength}</dd>
            </div>
          </dl>

          <div className="landing-course-card__actions">
            <button
              type="button"
              onClick={(event) => onViewCurriculum(course, event.currentTarget)}
              className="landing-button landing-button--outline"
              aria-label={`View ${course.title} curriculum`}
            >
              View Curriculum
            </button>
            <button
              type="button"
              onClick={(event) => onApply(course, event.currentTarget)}
              className="landing-button landing-button--solid"
            >
              Apply Now <ArrowUpRight aria-hidden="true" size={16} />
            </button>
          </div>
        </div>
      </article>
    </li>
  )
}
