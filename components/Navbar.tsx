'use client'
import { useState } from 'react'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          document.getElementById('menu-btn')?.focus()
        }
      }}
    >
      <a className="skipnav" href="#main">
        Skip to content
      </a>
      <div className="frame bar">
        <a className="brand" href="/">
          <img src="/favicon.svg" alt="" width="34" height="34" />
          GoodBotAI
        </a>
        <button
          id="menu-btn"
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close ×' : 'Menu ☰'}
        </button>
        <nav
          aria-label="Main"
          id="links"
          data-open={open}
          onClick={() => setOpen(false)}
        >
          <a href="/#ecosystem">Products</a>
          <a href="/#about">Our story</a>
          <a href="/#topics">Lab</a>
          <a href="/#newsletter">Newsletters</a>
        </nav>
        <a className="build" href="/#connect" onClick={() => setOpen(false)}>
          Build with us ↗
        </a>
      </div>
    </header>
  )
}
