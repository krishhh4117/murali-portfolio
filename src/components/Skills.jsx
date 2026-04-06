import React from 'react'
import { motion } from 'framer-motion'

const skills = [
  {name:'Python', level:90, icon:'🐍'},
  {name:'React', level:85, icon:'⚛️'},
  {name:'Machine Learning', level:78, icon:'🧠'},
  {name:'SQL', level:75, icon:'🗄️'},
  {name:'Tailwind', level:82, icon:'🎨'},
  {name:'Docker', level:70, icon:'🐳'}
]

export default function Skills(){
  return (
    <section id="skills" className="section relative">
      <h3 className="text-2xl font-bold">Skills</h3>
      <p className="mt-2 text-slate-300">Technical skills with data-backed proficiency levels and approachable architecture.</p>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-5">
        {skills.map((skill)=>{
          const degree = (skill.level / 100) * 360
          return (
            <motion.div key={skill.name} whileInView={{y:0,opacity:1}} initial={{y:25,opacity:0}} transition={{duration:0.5}} viewport={{once:true}} className="glass p-4 rounded-2xl text-center border border-white/10 shadow-neon-sm">
              <div className="text-2xl">{skill.icon}</div>
              <div className="mt-3 font-semibold">{skill.name}</div>
              <div className="relative mx-auto mt-3 w-24 h-24">
                <svg viewBox="0 0 36 36" className="w-full h-full">
                  <path d="M18 2.0845a15.9155 15.9155 0 0 1 0 31.831 15.9155 15.9155 0 0 1 0-31.831" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                  <path d="M18 2.0845a15.9155 15.9155 0 0 1 0 31.831 15.9155 15.9155 0 0 1 0-31.831" fill="none" stroke="url(#skillGradient)" strokeWidth="2.5" strokeDasharray={`${skill.level}, 100`} strokeDashoffset="25" strokeLinecap="round" transform="rotate(-90 18 18)" />
                  <defs>
                    <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#7c3aed" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-white">{skill.level}%</div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
