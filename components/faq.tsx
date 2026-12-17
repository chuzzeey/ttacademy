'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
    {
        question: 'Are the courses live or self-paced?',
        answer: 'Courses are delivered through live virtual classes with an instructor.',
    },
    {
        question: 'How often are classes held?',
        answer: 'Classes run three to four days per week. Open a course card to see its specific schedule.',
    },
    {
        question: 'How long is each class?',
        answer: 'Sessions are no longer than 90 minutes. Some courses specify shorter sessions.',
    },
    {
        question: 'How are students assessed?',
        answer: 'Weekend assessments are part of the learning experience. Course-specific assessment details appear where they are documented.',
    },
    {
        question: 'Can I review a curriculum before applying?',
        answer: 'Yes. Choose View Curriculum on a course card to see its supplied modules and topics. If a curriculum has not been supplied, the course details say “Curriculum coming soon.”',
    },
    {
        question: 'Do students receive a certificate?',
        answer: 'Students who successfully complete a course receive a certificate of completion.',
    },
    {
        question: 'How do I submit payment proof?',
        answer: 'Use the payment proof form to choose your course, verify your student ID and upload an image of your receipt.',
    },
]

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    return (
        <section id="faq-section" aria-labelledby="faq-title" className="landing-faq scroll-mt-20">
            <div className="landing-container mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
                <div className="max-w-md">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-emerald-800">Support</p>
                    <h2 id="faq-title" className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl">
                        Frequently asked questions
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-slate-500">
                        A few useful details about learning with Tech Trailblazer Academy.
                    </p>
                </div>

                <div className="divide-y divide-slate-200 border-y border-slate-200">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index
                        const triggerId = `faq-trigger-${index}`
                        const answerId = `faq-answer-${index}`

                        return (
                            <div key={faq.question}>
                                <h3>
                                    <button
                                        id={triggerId}
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={answerId}
                                        className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-slate-900 transition hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-inset sm:text-base"
                                        onClick={() => setOpenIndex(isOpen ? null : index)}
                                    >
                                        {faq.question}
                                        <span className={`flex h-8 w-8 shrink-0 items-center justify-center text-emerald-800 transition ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true">
                                            <ChevronDown className="h-4 w-4" strokeWidth={2} />
                                        </span>
                                    </button>
                                </h3>
                                <div
                                    id={answerId}
                                    role="region"
                                    aria-labelledby={triggerId}
                                    hidden={!isOpen}
                                    className="pb-4 pr-10 text-sm leading-6 text-slate-500"
                                >
                                    {faq.answer}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default FAQ
