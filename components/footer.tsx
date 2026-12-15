'use client'
import React from 'react'
import { socialLinks, tiktokSocialLink } from '@/lib/social-links'
import MainSiteBrand from './main-site-brand'
import { PrivacySettingsButton } from './privacy-settings-button'

const Footer = () => {
    const footerLinks = {
        Explore: [
            { label: 'Home', href: '#home' },
            { label: 'Courses', href: '#application-process' },
            { label: 'Learning experience', href: '#learning-experience' },
            { label: 'Our approach', href: '#benefits-section' },
            { label: 'Application', href: '#contact' },
            { label: 'FAQ', href: '#faq-section' },
            { label: 'Community', href: '#join-section' },
            { label: 'Payment proof', href: '#payment-proof' },
        ],
    }

    return (
        <footer className="landing-footer w-full">
            <div className="mx-auto max-w-7xl">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 gap-10 border-b border-slate-200 pb-10 text-center sm:grid-cols-[1fr_auto] sm:text-left">
                    {/* Logo & Brand */}
                    <div className="flex flex-col items-center sm:items-start">
                        <MainSiteBrand size="footer" />
                        <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
                            Practical technology education, built around live learning and hands-on work.
                        </p>
                    </div>

                    {/* Link Columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category} className="sm:min-w-40">
                            <h4 className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-800">
                                {category}
                            </h4>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <a href={link.href} className="text-sm font-medium text-slate-600 transition-colors hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col items-center justify-between gap-6 pt-7 sm:flex-row">
                    {/* Social icons */}
                    <div className="flex gap-2">
                        {[...socialLinks, tiktokSocialLink].map((social) => (
                            <a
                                key={social.id}
                                aria-label={`Tech Trailblazer Academy on ${social.name}`}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-800 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                            >
                                <svg
                                    className="pointer-events-none h-4 w-4"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                    dangerouslySetInnerHTML={{ __html: social.svg }}
                                />
                            </a>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <PrivacySettingsButton className="text-xs font-medium text-slate-600 underline-offset-4 transition-colors hover:text-emerald-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700" />
                        <p className="text-xs text-slate-500">© {new Date().getFullYear()} Tech Trailblazer Academy</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer