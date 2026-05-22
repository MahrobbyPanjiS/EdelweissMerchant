import React from 'react'

export default function AdminHeader() {
  return (
    <header className="bg-surface/90 dark:bg-surface/90 backdrop-blur-md sticky top-0 w-full z-40 border-b border-outline-variant flex justify-between items-center h-16 px-lg md:px-section-gap">
      <div className="flex items-center gap-md">
        <div className="relative hidden md:block w-72">
          <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
          <input
            className="w-full bg-[#0f0f13] border border-outline-variant rounded-full py-xs pl-xl pr-md text-on-surface font-body-base focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
            placeholder="Search terminal..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-md">
        <button className="p-xs text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button className="p-xs text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined">help_outline</span>
        </button>
        <button className="p-xs text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined">shield</span>
        </button>
        <div className="w-10 h-10 rounded-full obsidian-border overflow-hidden ml-sm cursor-pointer">
          <img
            alt="Administrator Profile"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLImYYEIjwyoHP8JNR9blhK4Y7S-wAqvfDIFxy7vJPzj2R1cf8gfFfH6j8OmoPKvaVRI2RPTM4un3uXQId9K6myJ0jT9qpzbsmu5vIiGJiRu_Vmh3X6r8qfTd_jFHzJdbzlv9l8uHRyM-jcXfDjOQ6VxYnh3GEWpiFauzRsdTJZOsj6dJofz7x4nVfdhvtWy5Q0-_Xd_8Xuuz27HtzrpozGdKOx0IeoWNvi4JnrPPK3Gjkm-xBsS6b0gslzrzvjSUicrrwePoxUisu"
          />
        </div>
      </div>
    </header>
  )
}
