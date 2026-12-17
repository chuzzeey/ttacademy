import { socialLinks, tiktokSocialLink } from '@/lib/social-links'

const whatsAppSocialLink = socialLinks.find(({ id }) => id === 'whatsapp')

const Join = () => (
  <section id="join-section" aria-labelledby="community-title" className="landing-community scroll-mt-20">
    <div className="landing-container landing-community__layout">
      <div>
        <p className="landing-eyebrow">Community</p>
        <h2 id="community-title">Stay connected between classes.</h2>
        <p>Follow the academy for announcements, updates and community news.</p>
      </div>
      <div className="landing-community__links">
        {whatsAppSocialLink ? (
          <a
            href={whatsAppSocialLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className="landing-button landing-button--light"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              dangerouslySetInnerHTML={{ __html: whatsAppSocialLink.svg }}
            />
            WhatsApp channel
          </a>
        ) : null}
        <a
          href={tiktokSocialLink.href}
          target="_blank"
          rel="noopener noreferrer"
          className="landing-community__text-link"
        >
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            className="landing-community__tiktok-icon"
            dangerouslySetInnerHTML={{ __html: tiktokSocialLink.svg }}
          />
          Follow on TikTok
        </a>
      </div>
    </div>
  </section>
)

export default Join
