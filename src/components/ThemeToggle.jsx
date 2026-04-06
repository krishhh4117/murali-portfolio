import React from 'react'

export default function ThemeToggle({theme, toggle}){
  return (
    <div className="fixed right-6 bottom-6 z-40">
      <button onClick={toggle} className="p-3 glass rounded-full">{theme === 'dark' ? '🌙' : '🌞'}</button>
    </div>
  )
}
