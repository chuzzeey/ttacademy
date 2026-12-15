# Tech Trailblazer Academy

Responsive Next.js implementation of the Tech Trailblazer Academy website. The academy has its own package manifest and lockfile, separate from the repository-root Next.js app.

## Development

```bash
npm install
npm run dev:academy
```

Run these commands from the repository root. The academy uses Next.js's default port, `http://localhost:3000/` (Next.js selects another port if 3000 is already occupied). The academy shares the root dependencies and lockfile while keeping its own Next.js config and TypeScript config. Use the header or footer navigation to visit Home, Courses, About, and Contact. Course details expand and collapse on the Courses page, and the interest/contact forms validate in the browser.

## Production build

```bash
npm run build:academy
npm run start:academy
```

Course imagery is stored in `public/design/`.

## Course image sources

The course thumbnails are locally hosted Pexels photos, used under the
[Pexels License](https://www.pexels.com/license/), which allows free use and does
not require attribution. Source pages:

- AI Automation: [Pexels photo 8386437](https://www.pexels.com/photo/robot-s-hand-on-a-blue-background-8386437/)
- Cybersecurity: [Pexels photo 38482453](https://www.pexels.com/photo/abstract-cyber-security-concept-design-38482453/)
- Ethical Hacking: [Pexels photo 5935791](https://www.pexels.com/photo/unrecognizable-hacker-with-smartphone-typing-on-laptop-at-desk-5935791/)
- AI Agent Development: [Pexels photo 2599244](https://www.pexels.com/photo/high-angle-photo-of-robot-2599244/)
- Web Development: [Pexels photo 256502](https://www.pexels.com/photo/close-up-of-text-on-black-background-256502/)
- Backend Development: [Pexels photo 3861959](https://www.pexels.com/photo/man-in-black-shirt-sitting-in-front-of-computer-3861959/)
- Frontend Development: [Pexels photo 3861951](https://www.pexels.com/photo/female-software-engineer-coding-on-computer-3861951/)
- Data Analytics: [Pexels photo 38808473](https://www.pexels.com/photo/dynamic-financial-data-visualization-and-analysis-38808473/)
- Graphic Design / Branding: [Pexels photo 12902944](https://www.pexels.com/photo/person-working-with-graphic-12902944/)
- UI/UX Design: [Pexels photo 326514](https://www.pexels.com/photo/full-frame-shot-of-computer-326514/)
- Cloud Computing: [Pexels photo 17489155](https://www.pexels.com/photo/monitor-and-wires-behind-17489155/)
- AI Video Editing: [Pexels photo 19102538](https://www.pexels.com/photo/crew-during-photo-shoot-19102538/)

## Privacy preferences

The public-site footers open the shared Meta Pixel privacy settings. A saved choice is
remembered in the browser; when no choice exists, tracking stays off by default.
Automatic tracking is disabled unless `META_PIXEL_NO_CONSENT_COUNTRIES` is configured
with legally reviewed, comma-separated ISO 3166-1 alpha-2 country codes. The middleware
uses Vercel's `x-vercel-ip-country` header; if the header is missing or the country is
not listed, visitors must opt in.
