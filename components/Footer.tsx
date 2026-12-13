'use client'
import { useState } from 'react'
import DonateModal from './DonateModal'
export default function Footer() {
  const [open, setOpen] = useState(false)
  return (
    <footer className="frame bottom" id="support">
      <span>© {new Date().getFullYear()} GoodBotAI · New Hampshire</span>
      <a href="/status">Status</a>
      <a href="https://x.com/Hodlmybeer21">X / Twitter</a>
      <a href="https://bitcoinhub.goodbotai.tech/donate">Support</a>
      <button onClick={() => setOpen(true)}>Send Bitcoin</button>
      {open && <DonateModal onClose={() => setOpen(false)} />}
    </footer>
  )
}
