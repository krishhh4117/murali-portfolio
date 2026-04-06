import React, { useState } from 'react'

export default function Contact(){
  const [form, setForm] = useState({name:'',email:'',message:''})
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const validate = ()=>{
    const e = {}
    if(!form.name) e.name='Required'
    if(!form.email || !/\S+@\S+/.test(form.email)) e.email='Valid email required'
    if(!form.message || form.message.length < 6) e.message='Message too short'
    return e
  }

  const onSubmit = (ev)=>{
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if(Object.keys(e).length===0){
      setSent(true)
      setTimeout(()=> setSent(false),3000)
      setForm({name:'',email:'',message:''})
    }
  }

  return (
    <section id="contact" className="section">
      <h3 className="text-2xl font-bold">Contact</h3>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <form onSubmit={onSubmit} className="glass p-6 rounded-lg">
          <div className="grid gap-3">
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name" className="p-3 glass rounded-md outline-none" />
            {errors.name && <div className="text-xs text-rose-400">{errors.name}</div>}
            <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" className="p-3 glass rounded-md outline-none" />
            {errors.email && <div className="text-xs text-rose-400">{errors.email}</div>}
            <textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} rows={6} placeholder="Message" className="p-3 glass rounded-md outline-none" />
            {errors.message && <div className="text-xs text-rose-400">{errors.message}</div>}
            <button className="px-4 py-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] text-black font-semibold">Send Message</button>
            {sent && <div className="text-sm text-emerald-300">Message sent (demo)</div>}
          </div>
        </form>
        <div className="glass p-6 rounded-lg">
          <h4 className="font-semibold">Let's build something together</h4>
          <p className="text-slate-300 mt-3">Feel free to reach out regarding collaborations, open roles, or project feedback.</p>
          <p className="mt-2 text-sm text-slate-200">Email: <a href="mailto:muralikrishna4117@gmail.com" className="text-cyan-300 hover:text-cyan-100">muralikrishna4117@gmail.com</a></p>
          <div className="mt-4 flex gap-3">
            <a href="https://github.com/krishhh4117" target="_blank" rel="noreferrer" className="px-3 py-2 rounded-md glass">GitHub</a>
          </div>
        </div>
      </div>
    </section>
  )
}
