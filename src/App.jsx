import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import GithubStats from './components/GithubStats'
import Contact from './components/Contact'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import ThemeToggle from './components/ThemeToggle'
import MicrointeractionsDemo from './components/MicrointeractionsDemo'

export default function App(){
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState('dark')

  useEffect(()=>{
    const t = localStorage.getItem('theme') || 'dark'
    setTheme(t)
    document.documentElement.classList.toggle('light', t === 'light')
    const id = setTimeout(()=> setLoading(false), 1100)
    return () => clearTimeout(id)
  },[])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    localStorage.setItem('theme', next)
    document.documentElement.classList.toggle('light', next === 'light')
  }

  return (
    <div className={`font-poppins min-h-screen overflow-x-hidden transition-colors duration-300 ${
      theme === 'dark' 
        ? 'text-white bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.45),transparent_25%),radial-gradient(circle_at_80%_15%,rgba(6,182,212,0.35),transparent_31%),#050a15]'
        : 'text-gray-900 bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.15),transparent_25%),radial-gradient(circle_at_80%_15%,rgba(6,182,212,0.15),transparent_31%),#f7f7fb]'
    }`}>
      <Cursor />
      <ThemeToggle theme={theme} toggle={toggleTheme} />
      {loading && <Loader />}

      <Navbar />

      <main className="relative pt-28 pb-20">
        <Hero />
        <div className="container mx-auto px-4 lg:px-20">
          <About />
          <section className="w-full mt-8">
            <div className="overflow-hidden rounded-t-[52px] bg-[#0e1322] border-t border-t-[#5b21b6] border-l border-r border-b border-[#1f2a47]">
              <svg viewBox="0 0 1440 80" className="w-full h-20 fill-[#0a1023]">
                <path d="M0,0 C360,120 1080,-40 1440,40 L1440,80 L0,80 Z" />
              </svg>
            </div>
          </section>
          <Skills />
          <Projects />
          <MicrointeractionsDemo />
          <GithubStats />
          <Contact />
        </div>
      </main>
    </div>
  )
}
