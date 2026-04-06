import React from 'react'

export default function Loader(){
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-black/80 to-transparent">
      <div className="flex flex-col items-center gap-3">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#06b6d4] animate-pulse"></div>
        <div className="text-sm text-slate-300">Loading portfolio...</div>
      </div>
    </div>
  )
}
