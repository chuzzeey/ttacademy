import { tiktokSocialLink } from "@/lib/social-links"

const SocialFollowButton = () => {
  return (
      <a
        href={tiktokSocialLink.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow Tech Trailblazer Academy on TikTok"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-100 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 motion-reduce:transform-none"
      >
        <svg
          aria-hidden="true"
          className="h-5 w-5 shrink-0"
          viewBox="0 0 24 24"
          dangerouslySetInnerHTML={{ __html: tiktokSocialLink.svg }}
        >
        </svg>
        Follow us on TikTok
      </a>
  )
}

export default SocialFollowButton