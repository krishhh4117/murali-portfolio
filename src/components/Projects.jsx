import React from 'react'
import { motion } from 'framer-motion'

const projects = [
  {title:'SkyFetch Weather Dashboard', desc:'Realtime weather dashboard with forecasts and charts.', live:'https://skyfetch.example.com', repo:'https://github.com/krishhh4117/SkyFetch'},
  {title:'Anagram Checker', desc:'Fast anagram detection and visualization.', live:'https://anagram.example.com', repo:'https://github.com/krishhh4117/anagram-checker'},
  {title:'String Compression Tool', desc:'Lossless string compression demo.', live:'https://compress.example.com', repo:'https://github.com/krishhh4117/string-compression'},
  {title:'React Counter App', desc:'Small React demo focusing on hooks and testing.', live:'https://counter.example.com', repo:'https://github.com/krishhh4117/react-counter'}
]

export default function Projects(){
  return (
    <section id="projects" className="section">
      <h3 className="text-2xl font-bold">Projects</h3>
      <p className="mt-2 text-slate-300 max-w-lg">Selected projects with real-world UX and full-stack value. Explore code, live demos, and documentation.</p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(p=> (
          <motion.article key={p.title} whileHover={{scale:1.03}} whileTap={{scale:0.99}} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="group perspective-1000">
            <div className="glass p-5 rounded-2xl border border-white/10 shadow-[0_0_40px_rgba(18,30,56,0.55)] transition transform-style-preserve-3d hover:-translate-y-1 hover:rotate-y-2 hover:rotate-x-1">
              <div className="mb-3 text-xs uppercase tracking-widest text-cyan-200">Featured</div>
              <h4 className="text-lg font-bold mb-2 text-white">{p.title}</h4>
              <p className="text-sm text-slate-300">{p.desc}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                <a href={p.live} target="_blank" rel="noreferrer" className="px-3 py-2 rounded-md bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] text-black text-sm font-semibold">Live Preview</a>
                <a href={p.repo} target="_blank" rel="noreferrer" className="px-3 py-2 rounded-md glass border border-cyan-300/30 text-cyan-100 text-sm">GitHub</a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
