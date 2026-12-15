import { Award, CalendarDays, Clock3, ClipboardCheck, Lightbulb, Video } from 'lucide-react'
import LandingVideo from './landing-video'

const learningFeatures = [
  {
    icon: Video,
    title: 'Live virtual classes',
    detail: 'Learn with an instructor in real time.',
  },
  {
    icon: CalendarDays,
    title: 'Three to four days each week',
    detail: 'Check the course card for its specific schedule.',
  },
  {
    icon: Clock3,
    title: 'Up to 90 minutes per session',
    detail: 'Some courses specify shorter sessions.',
  },
  {
    icon: ClipboardCheck,
    title: 'Weekend assessments',
    detail: 'Put the week’s learning into practice.',
  },
  {
    icon: Lightbulb,
    title: 'Practical exercises and projects',
    detail: 'Work with the ideas introduced in class.',
  },
  {
    icon: Award,
    title: 'Certificate of completion',
    detail: 'Awarded after successful course completion.',
  },
]

export default function LearningExperience() {
  return (
    <section id="learning-experience" aria-labelledby="learning-experience-title" className="landing-experience scroll-mt-20">
      <div className="landing-container">
        <div className="landing-section-heading">
          <div>
            <p className="landing-eyebrow">The learning experience</p>
            <h2 id="learning-experience-title">A focused, practical learning rhythm.</h2>
          </div>
          <p>Clear expectations help students plan their time and stay engaged from the first class to the final assessment.</p>
        </div>

        <div className="landing-experience__layout">
          <ul className="landing-experience__features">
            {learningFeatures.map(({ icon: Icon, title, detail }) => (
              <li key={title}>
                <span><Icon aria-hidden="true" size={19} strokeWidth={1.7} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </li>
            ))}
          </ul>

          <figure className="landing-experience__video">
            <div className="landing-experience__video-player">
              <LandingVideo autoPlay={false} />
            </div>
            <figcaption>
              <strong>Access and high standards belong together.</strong>
              <span>Tuition is kept accessible while students work toward meaningful skills.</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
