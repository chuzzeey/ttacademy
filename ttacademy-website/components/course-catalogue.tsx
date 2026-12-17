'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Video,
} from 'lucide-react';
import type { Course } from '../lib/content';
import { courseIcons } from '../../lib/course-icons';
import CourseDurationBadge from '../../components/course-duration-badge';

const courseTabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'schedule', label: 'Class Schedule' },
  { id: 'assessments', label: 'Assessments' },
  { id: 'certification', label: 'Certification' },
] as const;

type CourseTab = (typeof courseTabs)[number]['id'];

interface CourseCardProps {
  course: Course;
  onApply: (courseTitle: string) => void;
}

function CourseCard({ course, onApply }: CourseCardProps) {
  const CourseIcon = courseIcons[course.title];
  const isInfographicCourse = course.slug === 'full-stack-development';

  return (
    <article className="academy-course-card">
      <Link
        className={`academy-course-cover${isInfographicCourse ? ' academy-course-cover--infographic' : ''}`}
        href={`/academy/courses/${course.slug}`}
        aria-label={`View ${course.title} curriculum`}
      >
        <Image
          src={course.image}
          alt=""
          width={720}
          height={450}
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
          style={isInfographicCourse ? { objectFit: 'contain', backgroundColor: '#1b191e' } : undefined}
        />
      </Link>
      <div className="academy-course-card-content">
        <CourseDurationBadge duration={course.schedule.duration} />
        <div className="academy-course-title-row">
          <span className="academy-course-title-icon" aria-hidden="true">
            <CourseIcon size={20} strokeWidth={1.8} />
          </span>
          <h2>{course.title}</h2>
        </div>
        <p className="academy-course-description">{course.description}</p>
        <ul className="academy-course-facts">
          <li>
            <Video aria-hidden="true" />
            <span>Live classes</span>
          </li>
          <li>
            <CalendarDays aria-hidden="true" />
            <span>{course.schedule.frequency}</span>
          </li>
          <li>
            <Clock3 aria-hidden="true" />
            <span>{course.schedule.sessionLength}</span>
          </li>
          <li>
            <CheckCircle2 aria-hidden="true" />
            <span>Assessments every weekend</span>
          </li>
          <li>
            <GraduationCap aria-hidden="true" />
            <span>Certificate of completion</span>
          </li>
        </ul>
        <div className="academy-course-actions">
          <Link
            className="academy-course-secondary-action"
            href={`/academy/courses/${course.slug}?tab=curriculum`}
          >
            View Curriculum <BookOpen aria-hidden="true" size={16} />
          </Link>
          <button
            className="academy-course-primary-action"
            type="button"
            onClick={() => onApply(course.title)}
          >
            Apply Now <ArrowRight aria-hidden="true" size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}

export function CourseCatalogue({
  courses,
  onApply,
}: {
  courses: Course[];
  onApply: (courseTitle: string) => void;
}) {
  return (
    <section className="academy-course-catalogue" aria-label="Available courses">
      <div className="academy-course-grid">
        {courses.map((course) => (
          <CourseCard key={course.slug} course={course} onApply={onApply} />
        ))}
      </div>
    </section>
  );
}

function CourseCurriculum({ course }: { course: Course }) {
  return (
    <div className="academy-curriculum-sections">
      {course.curriculum.map((section) => (
        <details className="academy-curriculum-section" key={section.title}>
          <summary>{section.title}</summary>
          <div className="academy-curriculum-weeks">
            {section.weeks.map((week) => (
              <details className="academy-curriculum-week" key={week.title}>
                <summary>{week.title}</summary>
                <ul>
                  {week.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}

export function CourseDetails({
  course,
  onApply,
  initialTab = 'overview',
}: {
  course: Course;
  onApply: (courseTitle: string) => void;
  initialTab?: CourseTab;
}) {
  const [activeTab, setActiveTab] = useState<CourseTab>(initialTab);
  const CourseIcon = courseIcons[course.title];
  const isInfographicCourse = course.slug === 'full-stack-development';

  return (
    <main className="academy-course-details">
      <Link className="academy-course-back-link" href="/academy/courses">
        <ArrowLeft aria-hidden="true" size={17} /> All courses
      </Link>
      <header className="academy-course-details-header">
        <div className={`academy-course-details-image${isInfographicCourse ? ' academy-course-details-image--infographic' : ''}`}>
          <Image
            src={course.image}
            alt=""
            width={1280}
            height={720}
            sizes="(max-width: 800px) 100vw, 50vw"
            priority
            style={isInfographicCourse ? { objectFit: 'contain', backgroundColor: '#1b191e' } : undefined}
          />
        </div>
        <div className="academy-course-details-heading">
          <div className="academy-course-title-row">
            <span className="academy-course-title-icon" aria-hidden="true">
              <CourseIcon size={22} strokeWidth={1.8} />
            </span>
            <p className="academy-course-eyebrow">Tech Trailblazer Academy</p>
          </div>
          <h1>{course.title}</h1>
          <p>{course.description}</p>
          <button
            className="academy-course-primary-action"
            type="button"
            onClick={() => onApply(course.title)}
          >
            Apply Now <ArrowRight aria-hidden="true" size={16} />
          </button>
        </div>
      </header>

      <div className="academy-course-tabs" role="tablist" aria-label={`${course.title} details`}>
        {courseTabs.map(({ id, label }) => (
          <button
            aria-controls="academy-course-tab-panel"
            aria-selected={activeTab === id}
            className={activeTab === id ? 'is-active' : undefined}
            id={`course-tab-${id}`}
            key={id}
            onClick={() => setActiveTab(id)}
            role="tab"
            type="button"
          >
            {label}
          </button>
        ))}
      </div>

      <section
        aria-labelledby={`course-tab-${activeTab}`}
        className="academy-course-tab-panel"
        id="academy-course-tab-panel"
        role="tabpanel"
        tabIndex={0}
      >
        {activeTab === 'overview' && (
          <div className="academy-course-overview">
            <h2>Learning experience</h2>
            <p>
              Join live virtual classes, take part in practical exercises, and complete
              assessments every weekend. A certificate is awarded upon successful
              course completion.
            </p>
            <div className="academy-course-overview-facts">
              <span>
                <Video aria-hidden="true" /> Live virtual classes
              </span>
              <span>
                <CalendarDays aria-hidden="true" /> {course.schedule.frequency}
              </span>
              <span>
                <Clock3 aria-hidden="true" /> {course.schedule.sessionLength}
              </span>
            </div>
          </div>
        )}

        {activeTab === 'curriculum' && (
          <div>
            <h2>Curriculum</h2>
            <CourseCurriculum course={course} />
          </div>
        )}

        {activeTab === 'schedule' && (
          <div className="academy-course-info-panel">
            <h2>Class Schedule</h2>
            <p>Course duration: {course.schedule.duration.months} months / {course.schedule.duration.weeks} weeks</p>
            <p>Mode of learning: Live virtual classes</p>
            <p>Class frequency: {course.schedule.frequency}</p>
            <p>Class duration: {course.schedule.sessionLength}</p>
          </div>
        )}

        {activeTab === 'assessments' && (
          <div className="academy-course-info-panel">
            <h2>Assessments</h2>
            <p>Assessments take place every weekend.</p>
            {course.assessmentWeights && (
              <ul className="academy-assessment-list">
                {course.assessmentWeights.map(({ title, weight }) => (
                  <li key={title}>
                    <span>{title}</span>
                    <strong>{weight}</strong>
                  </li>
                ))}
              </ul>
            )}
            {course.assessmentCriteria && (
              <ul className="academy-assessment-criteria">
                {course.assessmentCriteria.map(({ title, detail }) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <p>{detail}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {activeTab === 'certification' && (
          <div className="academy-course-info-panel">
            <GraduationCap aria-hidden="true" className="academy-certification-icon" />
            <h2>Certificate of completion</h2>
            <p>Students receive a certificate upon successful course completion.</p>
          </div>
        )}
      </section>
    </main>
  );
}
