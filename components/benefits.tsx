import { BookOpenCheck, ClipboardList, Wrench } from 'lucide-react'

const benefits = [
  {
    number: '01',
    title: 'Know what you will study',
    description: 'Review supplied course curricula by module and week before you apply.',
    icon: BookOpenCheck,
  },
  {
    number: '02',
    title: 'Learn by doing',
    description: 'Live classes include practical exercises and course projects.',
    icon: Wrench,
  },
  {
    number: '03',
    title: 'Understand how progress is assessed',
    description: 'See weekend assessments and course-specific criteria where they are documented.',
    icon: ClipboardList,
  },
]

const Benefits = () => (
  <section id="benefits-section" aria-labelledby="benefits-title" className="landing-benefits scroll-mt-20">
    <div className="landing-container landing-benefits__layout">
      <div className="landing-benefits__intro">
        <p className="landing-eyebrow">A thoughtful way to learn</p>
        <h2 id="benefits-title">Clear expectations. Practical learning.</h2>
        <p>
          Explore each programme, understand its schedule and see the supplied curriculum before deciding what comes next.
        </p>
        <a href="#application-process" className="landing-text-link">
          Explore the courses <span aria-hidden="true">↗</span>
        </a>
      </div>

      <ol className="landing-benefits__list">
        {benefits.map(({ number, title, description, icon: Icon }) => (
          <li key={number}>
            <span className="landing-benefits__number">{number}</span>
            <span className="landing-benefits__icon"><Icon aria-hidden="true" size={20} strokeWidth={1.7} /></span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
)

export default Benefits
