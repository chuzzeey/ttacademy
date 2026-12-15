import CohortCountdown from './cohort-countdown'
import LandingVideo from './landing-video'
import { RegistrationCountrySelector } from './registration-country-provider'

const Home = () => (
  <section id="home" aria-labelledby="hero-title" className="landing-hero">
    <div className="landing-container landing-hero__layout">
      <div className="landing-hero__content">
        <p className="landing-eyebrow">Tech Trailblazer Academy · Online learning</p>
        <h1 id="hero-title">
          A serious start in technology <span>should be within reach.</span>
        </h1>
        <p className="landing-hero__intro">
          Learn with live instructors, practise through real course work and build a foundation for your next step. Clear schedules and course details make it easier to plan.
        </p>

        <div className="landing-hero__actions">
          <a href="#application-process" className="landing-button landing-button--solid">
            Explore courses
          </a>
          <a href="#contact" className="landing-button landing-button--outline">
            Apply
          </a>
        </div>
        <a href="#payment-proof" className="landing-hero__payment-link">Already paid? Submit payment proof</a>

        <CohortCountdown />
        <RegistrationCountrySelector />
      </div>

      <figure className="landing-hero__visual">
        <div className="landing-hero__media">
          <LandingVideo />
        </div>
      </figure>
    </div>
  </section>
)

export default Home
