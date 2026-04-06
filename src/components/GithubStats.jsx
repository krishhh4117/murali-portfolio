import React from 'react'
import { motion } from 'framer-motion'

export default function GithubStats(){
  const weekly = Array.from({length:8}, (_,i)=> 45 + i*12)
  return (
    <section id="github" className="section">
      <h3 className="text-2xl font-bold">GitHub</h3>
      <p className="mt-2 text-slate-300">Activity summary and contribution heatmap. Connect on GitHub for latest code updates.</p>

      <div className="mt-5 glass p-6 rounded-2xl border border-white/10 shadow-neon-sm">
        <div className="flex flex-wrap md:flex-nowrap gap-4 justify-between">
          <div>
            <div className="text-3xl font-bold text-cyan-200">2,845</div>
            <div className="text-sm text-slate-300">Total contributions this year</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-200">72</div>
            <div className="text-sm text-slate-300">Public repos</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-indigo-200">15</div>
            <div className="text-sm text-slate-300">Top languages</div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-8 gap-2">
          {weekly.map((count, i)=>(
            <motion.div key={i} initial={{y:15,opacity:0}} whileInView={{y:0,opacity:1}} transition={{delay:i*0.03}} className="h-20 rounded-lg bg-gradient-to-t from-cyan-400 to-indigo-500/40" style={{height:`${count}%`}} />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-14 gap-1 text-[0]">
          {[...Array(70)].map((_,i)=> {
            const level = Math.floor(Math.random()*4)
            const shade = ['bg-white/8','bg-cyan-400/30','bg-cyan-400/60','bg-cyan-500'][level]
            return <span key={i} className={`w-3 h-3 rounded-sm ${shade}`} />
          })}
        </div>
      </div>
    </section>
  )
}
