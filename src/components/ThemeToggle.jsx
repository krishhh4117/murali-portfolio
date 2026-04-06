import React from 'react'

export default function ThemeToggle({theme, toggle}){
  return (
    <div className="fixed right-4 bottom-6 z-40 md:right-6">
      <button 
        onClick={toggle} 
        className="p-3 md:p-3 glass rounded-full hover:scale-110 transition-transform duration-200 active:scale-95"
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? '🌙' : '🌞'}
      </button>
    </div>
  )
}
