import React from 'react'
import { Typewriter } from 'react-simple-typewriter'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section id="home" className="relative min-h-[calc(95vh)] overflow-hidden pt-24 pb-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-12 left-[-70px] w-72 h-72 rounded-full bg-violet-500/20 blur-3xl animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute top-36 right-[-100px] w-96 h-96 rounded-full bg-cyan-400/20 blur-3xl animate-[spin_28s_linear_infinite]" />
      </div>

      <div className="relative container mx-auto px-4 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{x:-24,opacity:0}} whileInView={{x:0,opacity:1}} transition={{duration:0.8}} viewport={{once:true}}>
          <h1 className="text-4xl md:text-6xl font-black leading-tight text-white">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-cyan-300"><span style={{fontFamily: 'Orbitron, sans-serif', fontWeight: '900'}}>M</span>urali Krishna</span>
          </h1>
          <p className="mt-5 text-base md:text-lg text-slate-300 max-w-xl">
            AI & Data Science student building polished, production-grade web apps with data-driven UX and scalable code architecture.
          </p>

          <p className="mt-4 text-2xl md:text-3xl font-semibold text-white">
            <Typewriter words={["AI & Data Science Student","Aspiring Software Developer","Python · React · ML"]} loop cursor cursorStyle="|" typeSpeed={70} deleteSpeed={45} delaySpeed={1600} />
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="px-6 py-3 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] text-black font-semibold shadow-neon-sm hover:shadow-[0_0_20px_rgba(15,100,250,0.35)] transition-all">View Projects</a>
            <a href="#contact" className="px-6 py-3 rounded-full glass border border-white/20 text-white hover:backdrop-blur-lg transition">Contact</a>
            <a href="https://github.com/krishhh4117" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full border border-cyan-300/30 text-cyan-100 hover:bg-cyan-400/20 transition">GitHub</a>
          </div>

          <div className="mt-7 flex flex-wrap gap-2 text-xs">
            {['Python', 'React', 'Tailwind', 'TensorFlow', 'PyTorch', 'SQL'].map(skill => (
              <span key={skill} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-slate-100">{skill}</span>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{scale:0.95,opacity:0}} whileInView={{scale:1,opacity:1}} transition={{duration:0.8}} viewport={{once:true}} className="glass p-6 rounded-[2rem] border border-white/10 shadow-2xl backdrop-blur-xl">
          <div className="relative w-full h-96 rounded-xl overflow-hidden bg-gradient-to-br from-[#0d1230] via-[#101a31] to-[#0c1321] border border-white/8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(124,58,237,.26),transparent_40%),radial-gradient(circle_at_75%_20%,rgba(6,182,212,.2),transparent_30%)]" />
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-2 p-4">
              {[...Array(9)].map((_, index) => (
                <div key={index} className="rounded-lg bg-white/5 border border-white/10 shadow-[0_0_15px_rgba(59,130,246,0.2)]" />
              ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="px-4 py-2 bg-black/25 border border-white/15 rounded-full text-sm text-white/90">Live Cloud Lab</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
