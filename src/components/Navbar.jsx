import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

const navItems = [
  {label:'Home', href:'#home'},
  {label:'About', href:'#about'},
  {label:'Skills', href:'#skills'},
  {label:'Projects', href:'#projects'},
  {label:'GitHub', href:'#github'},
  {label:'Contact', href:'#contact'}
]

export default function Navbar(){
  const [showAnimation, setShowAnimation] = useState(false);
  const [randomOffset, setRandomOffset] = useState(0);
  const [typedText, setTypedText] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    if (showAnimation) {
      const text = 'Hii there! 👋😸';
      let i = 0;
      const interval = setInterval(() => {
        setTypedText(text.slice(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 100);
      return () => clearInterval(interval);
    } else {
      setTypedText('');
    }
  }, [showAnimation]);

  const handleLogoClick = (e) => {
    console.log('Logo clicked');
    e.preventDefault();
    if (timerRef.current) clearTimeout(timerRef.current);
    setRandomOffset(Math.random() * 10 - 5); // Random offset between -5px and 5px
    setShowAnimation(true);
    timerRef.current = setTimeout(() => setShowAnimation(false), 3000);
    // Optional: Add sound effect
    // const audio = new Audio('/meow.mp3');
    // audio.play();
  };

  return (
    <motion.nav initial={{y:-30,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:0.55}} className="fixed w-full z-40 top-0 py-3 backdrop-blur-xl glass border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <div className="relative">
          <a href="#home" onClick={handleLogoClick} className="flex items-center gap-2 text-sm font-bold tracking-wider text-white cursor-pointer">
            <span className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 text-black flex items-center justify-center shadow-neon-sm">MK</span>
            <span>Krishna</span>
          </a>
          {showAnimation && (
            <>
              <div className="paw-animation absolute left-10 top-0 text-2xl z-50">🐾</div>
              <div className="bubble-animation absolute z-50" style={{ left: `${50 + randomOffset}px`, top: '15px' }}>
                <div className="bubble">
                  <span>{typedText}</span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="hidden lg:flex items-center gap-6 text-sm text-slate-200">
          {navItems.map(item => (
            <a key={item.href} href={item.href} className="relative overflow-hidden px-1 py-1 hover:text-purple-100 transition" >
              {item.label}
              <span className="absolute left-0 bottom-0 h-0.5 w-0 bg-gradient-to-r from-purple-400 to-cyan-300 transition-all duration-300 hover:w-full" />
            </a>
          ))}
        </div>

        <a href="https://github.com/krishhh4117" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] text-black font-semibold shadow-neon-sm hover:scale-[1.03] transition">GitHub</a>
      </div>
    </motion.nav>
  )
}
