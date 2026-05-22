import React, { useState } from 'react'

type FAQItem = {
  id: string
  question: string
  answer: string
}

export default function FAQAccordion() {
  const [openId, setOpenId] = useState<string | null>(null)

  const faqs: FAQItem[] = [
    {
      id: 'faq-1',
      question: 'I was banned incorrectly. How do I appeal?',
      answer: 'To appeal a ban, please use the "Open a Ticket" form on this page. Select "Ban Appeal" as the category and provide your in-game username along with any evidence or context you have. Appeals are reviewed within 48 hours.'
    },
    {
      id: 'faq-2',
      question: 'I purchased an item but didn\'t receive it.',
      answer: 'Store transactions can sometimes take up to 15 minutes to process depending on network congestion. If it has been longer than 15 minutes, please open a "Billing" ticket with your transaction ID.'
    },
    {
      id: 'faq-3',
      question: 'How do I report a bug or glitch?',
      answer: 'Bug reports are handled primarily through our community Discord. However, critical exploits should be submitted via a "Technical" ticket here to ensure confidentiality and immediate developer attention.'
    }
  ]

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <div className="bg-surface-container-low metal-border rounded-xl p-lg shadow-lg">
      <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-md flex items-center gap-sm">
        <span className="material-symbols-outlined text-primary">live_help</span>
        Frequently Asked Questions
      </h2>
      <div className="flex flex-col gap-sm">
        {faqs.map((faq) => (
          <div key={faq.id} className="bg-[#0f0f13] metal-border rounded-lg overflow-hidden">
            <button className="w-full text-left px-md py-md flex justify-between items-center hover:bg-surface-container-highest/30 transition-colors focus:outline-none" onClick={() => toggle(faq.id)}>
              <span className="font-body-bold text-on-surface">{faq.question}</span>
              <span className={`material-symbols-outlined text-outline transition-transform duration-300 ${openId === faq.id ? 'rotate-180 text-primary' : ''}`}>
                expand_more
              </span>
            </button>
            {openId === faq.id && (
              <div className="px-md py-md text-on-surface-variant font-body-base border-t border-outline-variant/30">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
