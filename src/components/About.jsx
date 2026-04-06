import React from 'react'
import { motion } from 'framer-motion'

export default function About(){
  return (
    <section id="about" className="section">
      <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="grid md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-1">
          <div className="glass p-6 rounded-3xl border border-white/10 shadow-neon-sm">
            <div className="w-44 h-44 rounded-full bg-gradient-to-br from-purple-500 to-cyan-300 flex items-center justify-center text-black text-2xl font-extrabold mx-auto">MK</div>
            <h3 className="text-center mt-4 text-2xl font-bold"><span style={{fontFamily: 'Orbitron, sans-serif', fontWeight: '900'}}>M</span>urali Krishna</h3>
            <p className="text-center text-sm text-slate-300 mt-1">AI & Data Science Student · Aspiring Software Developer</p>
          </div>
        </div>

        <div className="md:col-span-2 space-y-4">
          <h3 className="text-3xl font-bold">About Me</h3>
          <p className="text-slate-300 leading-relaxed">I develop modern interfaces and data-driven systems with a design-first approach. I emphasize clean code, fast experiences, and polished UIs, with a focus on algorithmic accuracy, maintainable architecture, and production readiness across web and data domains.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {title:'Experience', value:'2 years', desc:'Python, React, data analytics'},
              {title:'Education', value:'BSc in CS', desc:'AI & Data Science stream'},
              {title:'Tools', value:'Git, Docker, Linux', desc:'CI/CD, version control'},
              {title:'Interests', value:'ML + Web3', desc:'APIs, Deep Learning, UX'}
            ].map(item => (
              <div key={item.title} className="glass p-4 rounded-xl border border-white/10">
                <div className="text-xs text-cyan-300 uppercase tracking-widest">{item.title}</div>
                <div className="text-xl font-semibold text-white">{item.value}</div>
                <div className="text-sm text-slate-300">{item.desc}</div>
              </div>
            ))}
          </div>

        </div>
      </motion.div>
    </section>
  )
}
