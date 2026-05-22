import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSearchSection from '../components/HeroSearchSection'
import FAQAccordion from '../components/FAQAccordion'
import RecentTickets from '../components/RecentTickets'
import OpenTicketForm from '../components/OpenTicketForm'

export default function Help() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-base overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
      <Header />
      <main className="flex-grow w-full max-w-[1280px] mx-auto px-gutter py-section-gap flex flex-col gap-section-gap">
        {/* Hero Search Section */}
        <HeroSearchSection />

        {/* Bento Grid Content */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
          {/* Left Column: FAQs & Recent Tickets */}
          <div className="lg:col-span-8 flex flex-col gap-xl">
            {/* FAQ Accordion */}
            <FAQAccordion />

            {/* Recent Tickets */}
            <RecentTickets />
          </div>

          {/* Right Column: Open a Ticket Form */}
          <div className="lg:col-span-4 h-full">
            <OpenTicketForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
