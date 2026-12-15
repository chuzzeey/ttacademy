import { ArrowUpRight } from 'lucide-react'
import { tiktokSocialLink } from '@/lib/social-links'

const Join = () => (
  <section id="join-section" aria-labelledby="community-title" className="landing-community scroll-mt-20">
    <div className="landing-container landing-community__layout">
      <div>
        <p className="landing-eyebrow">Community</p>
        <h2 id="community-title">Stay connected between classes.</h2>
        <p>Follow the academy for announcements, updates and community news.</p>
      </div>
      <div className="landing-community__links">
        <a
          href="https://whatsapp.com/channel/0029Vb9IAqRJUM2jVeBeA52C"
          target="_blank"
          rel="noopener noreferrer"
          className="landing-button landing-button--light"
        >
          WhatsApp channel <ArrowUpRight aria-hidden="true" size={16} />
        </a>
        <a
          href={tiktokSocialLink.href}
          target="_blank"
          rel="noopener noreferrer"
          className="landing-community__text-link"
        >
          Follow on TikTok <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </div>
    </div>
  </section>
)

export default Join
