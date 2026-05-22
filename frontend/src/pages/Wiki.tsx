import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import WikiSidebar from '../components/WikiSidebar'
import WikiContent from '../components/WikiContent'

export default function Wiki() {
  return (
    <div className="min-h-screen flex flex-col font-body-base antialiased">
      <Header />
      <div className="flex-grow w-full max-w-[1280px] mx-auto px-gutter py-section-gap flex flex-col md:flex-row gap-xl relative">
        <WikiSidebar />
        <WikiContent />
      </div>
      <Footer />
    </div>
  )
}
