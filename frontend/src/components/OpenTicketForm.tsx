import React, { useState } from 'react'

export default function OpenTicketForm() {
  const [formData, setFormData] = useState({
    subject: '',
    category: '',
    description: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.currentTarget
    setFormData((prev) => ({ ...prev, [id]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Ticket submitted:', formData)
    // TODO: Send to backend
    setFormData({ subject: '', category: '', description: '' })
  }

  return (
    <div className="bg-[#0d0d0f] metal-border rounded-xl p-lg h-full relative" style={{ perspective: '1800px' }}>
      <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] pointer-events-none rounded-xl"></div>
      <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-md flex items-center gap-sm relative z-10">
        <span className="material-symbols-outlined text-primary-container">support_agent</span>
        Open a Ticket
      </h2>
      <p className="font-body-base text-on-surface-variant mb-xl relative z-10">Need direct assistance? Fill out the form below and our support cyber-team will investigate.</p>
      <form className="flex flex-col gap-md relative z-10" onSubmit={handleSubmit}>
        {/* Subject */}
        <div className="flex flex-col gap-xs">
          <label className="font-label-caps text-label-caps text-outline-variant" htmlFor="subject">
            SUBJECT
          </label>
          <input
            className="bg-[#0f0f13] border border-[#3c494c] rounded-md px-md py-sm text-on-surface font-body-base cyber-input placeholder:text-outline-variant focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
            id="subject"
            placeholder="Brief summary of issue"
            type="text"
            value={formData.subject}
            onChange={handleChange}
          />
        </div>

        {/* Category */}
        <div className="flex flex-col gap-xs">
          <label className="font-label-caps text-label-caps text-outline-variant" htmlFor="category">
            CATEGORY
          </label>
          <div className="relative">
            <select
              className="w-full bg-[#0f0f13] border border-[#3c494c] rounded-md px-md py-sm text-on-surface font-body-base cyber-input appearance-none focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
              id="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option disabled value="">
                Select a category...
              </option>
              <option value="billing">Billing &amp; Purchases</option>
              <option value="technical">Technical Support</option>
              <option value="ban_appeal">Ban Appeal</option>
              <option value="report">Report a Player</option>
              <option value="other">Other</option>
            </select>
            <span className="material-symbols-outlined absolute right-md top-1/2 -translate-y-1/2 text-outline pointer-events-none">
              arrow_drop_down
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-xs flex-grow">
          <label className="font-label-caps text-label-caps text-outline-variant" htmlFor="description">
            DESCRIPTION
          </label>
          <textarea
            className="w-full bg-[#0f0f13] border border-[#3c494c] rounded-md px-md py-sm text-on-surface font-body-base cyber-input placeholder:text-outline-variant resize-none focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
            id="description"
            placeholder="Provide as much detail as possible. Include IGN, server sub-realm, and exact error messages if applicable."
            rows={6}
            value={formData.description}
            onChange={handleChange}
          ></textarea>
        </div>

        {/* Submit */}
        <button
          className="mt-md w-full bg-primary-container text-[#000000] font-label-caps text-label-caps py-md rounded-md glow-cyan hover:glow-cyan-hover btn-scale flex items-center justify-center gap-sm transition-colors hover:bg-primary-fixed"
          type="submit"
        >
          <span className="material-symbols-outlined">send</span>
          SUBMIT TICKET
        </button>
      </form>
    </div>
  )
}
