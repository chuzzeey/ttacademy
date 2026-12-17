import type { CourseDuration } from '@/ttacademy-website/lib/content'

export default function CourseDurationBadge({ duration }: { duration: CourseDuration }) {
  return (
    <p className="course-duration-badge">
      <span className="course-duration-badge__label">Programme duration</span>
      <strong>{duration.months} months</strong>
      <span className="course-duration-badge__weeks">{duration.weeks} weeks</span>
    </p>
  )
}
