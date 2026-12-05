export const socialLinks = [
  {
    id: "instagram",
    name: "Instagram",
    mark: "◎",
    handle: "@ttacademyhq",
    href: "https://www.instagram.com/ttacademyhq?lqvp=M3Rnc3Y3OTE1bTZ2",
    svg: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#C13584" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#C13584" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.25" fill="#C13584"/>',
  },
  {
    id: "facebook",
    name: "Facebook",
    mark: "f",
    handle: "Tech Trailblazer Academy",
    href: "https://www.facebook.com/share/1chFHvsZGK/?mibextid=wwXIfr",
    svg: '<path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>',
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    mark: "◉",
    handle: "Follow our channel",
    href: "https://whatsapp.com/channel/0029Vb9IAqRJUM2jVeBeA52C",
    svg: '<path fill="#25D366" d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.48 0 .13 5.35.13 11.93c0 2.1.55 4.15 1.6 5.96L.03 24l6.26-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.94-11.93a11.86 11.86 0 0 0-3.48-8.42ZM12.06 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.88 9.88 0 0 1-1.52-5.26c0-5.48 4.46-9.94 9.94-9.94 2.65 0 5.14 1.03 7.01 2.91a9.88 9.88 0 0 1 2.9 7.02c0 5.48-4.46 9.94-9.95 9.94Zm5.45-7.44c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.06 2.88 1.21 3.08.15.2 2.09 3.2 5.07 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34Z"/>',
  },
] as const

export const tiktokSocialLink = {
  id: "tiktok",
  name: "TikTok",
  mark: "♪",
  handle: "@ttacademyhq",
  href: "https://www.tiktok.com/@ttacademyhq?_r=1&_t=ZS-9BykganFSjQ",
  svg: '<path fill="#25F4EE" d="M19.6 7.1a7.3 7.3 0 0 1-4.3-1.4v8.1a6.1 6.1 0 1 1-5.3-6.1v3.2a2.9 2.9 0 1 0 2.1 2.8V2h3.2c.2 2.4 1.9 4.3 4.3 4.6z" transform="translate(-1 0)"/><path fill="#FE2C55" d="M19.6 7.1a7.3 7.3 0 0 1-4.3-1.4v8.1a6.1 6.1 0 1 1-5.3-6.1v3.2a2.9 2.9 0 1 0 2.1 2.8V2h3.2c.2 2.4 1.9 4.3 4.3 4.6z" transform="translate(1 0)"/><path fill="#000000" d="M19.6 7.1a7.3 7.3 0 0 1-4.3-1.4v8.1a6.1 6.1 0 1 1-5.3-6.1v3.2a2.9 2.9 0 1 0 2.1 2.8V2h3.2c.2 2.4 1.9 4.3 4.3 4.6z"/>',
} as const

export const academySocialLinks = [...socialLinks, tiktokSocialLink] as const
