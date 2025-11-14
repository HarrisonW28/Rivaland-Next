'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('menu-open')
    } else {
      document.body.classList.remove('menu-open')
    }
  }, [isMenuOpen])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="hero">
      <nav className={`nav ${isMenuOpen ? 'menu-open' : ''}`}>
        <div className="logo">
          <Image src="/assets/logo.svg" alt="logo" width={120} height={24} priority style={{ height: 'auto', width: 'auto' }} />
        </div>

        <button 
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className="nav-links">
          <li><Link href="#" onClick={closeMenu}>About</Link></li>
          <li><Link href="#services" onClick={closeMenu}>Services</Link></li>
          <li><Link href="#projects" onClick={closeMenu}>Projects</Link></li>
          <li><Link href="#news" onClick={closeMenu}>News</Link></li>
          <li className="mobile-divider"></li>
          <li className="mobile-contact">
            <Link href="#" className="contact-btn-mobile" onClick={closeMenu}>
              Contact us <Image src="/assets/arrow.svg" alt="arrow" className="button-arrow" width={24} height={24} />
            </Link>
          </li>
          <li className="mobile-logo">
            <Image src="/assets/logo.svg" alt="RIVALAND" className="mobile-logo-img" width={400} height={100} style={{ width: '100%', height: 'auto' }} />
          </li>
        </ul>

        <Link href="#" className="contact-btn">
          Contact us <span className="arrow">→</span>
        </Link>
      </nav>

      <div className="hero-content">
        <h1>
          Specialist land promotion<br />
          services to help you gain<br />
          <span className="highlight">planning consent</span>
        </h1>
      </div>
    </header>
  )
}

