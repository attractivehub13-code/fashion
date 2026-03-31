import React from 'react'
import { motion } from 'framer-motion'
import {
  RiInstagramLine, RiTwitterXLine, RiFacebookCircleLine,
  RiPinterestLine, RiYoutubeLine, RiArrowUpLine,
} from 'react-icons/ri'

const footerLinks = {
  Company:    [
    { label:'About Us',       id:'about' },
    { label:'Careers',        id:'contact' },
    { label:'Press',          id:'about' },
    { label:'Sustainability', id:'about' },
    { label:'Investors',      id:'contact' },
  ],
  Shop:       [
    { label:'New Arrivals',   id:'new-arrivals' },
    { label:'Best Sellers',   id:'featured' },
    { label:'Sale',           id:'featured' },
    { label:'Gift Cards',     id:'contact' },
    { label:'Lookbook',       id:'new-arrivals' },
  ],
  Categories: [
    { label:'Men',            id:'categories' },
    { label:'Women',          id:'categories' },
    { label:'Kids',           id:'categories' },
    { label:'Shoes',          id:'categories' },
    { label:'Accessories',    id:'categories' },
  ],
  Support:    [
    { label:'FAQs',           id:'contact' },
    { label:'Shipping Info',  id:'contact' },
    { label:'Returns',        id:'contact' },
    { label:'Size Guide',     id:'featured' },
    { label:'Contact Us',     id:'contact' },
  ],
}

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

const socials = [
  { Icon: RiInstagramLine,     href: '#', label: 'Instagram' },
  { Icon: RiTwitterXLine,      href: '#', label: 'X / Twitter' },
  { Icon: RiFacebookCircleLine,href: '#', label: 'Facebook' },
  { Icon: RiPinterestLine,     href: '#', label: 'Pinterest' },
  { Icon: RiYoutubeLine,       href: '#', label: 'YouTube' },
]

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-[#030303] border-t border-white/5">

      {/* Top strip */}
      <div className="gold-line" />

      <div className="max-w-[1400px] mx-auto px-6 pt-20 pb-10">

        {/* Main grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mb-16">

          {/* Brand column */}
          <div className="col-span-2">
            <a href="/" className="font-display text-3xl font-semibold tracking-[0.15em] text-[#f5f0e8] uppercase mb-5 inline-block">
              Twist<span className="text-[#c8a45c]">Wear</span>
            </a>
            <p className="text-[#f5f0e8]/40 font-sans text-sm leading-relaxed mb-8 max-w-xs">
              Premium fashion for the modern lifestyle. Crafted with passion, worn with purpose.
              Redefine your style with TwistWear.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <motion.a key={label} href={href} aria-label={label}
                  whileHover={{ y: -4, color: '#c8a45c' }} whileTap={{ scale: 0.88 }}
                  className="w-9 h-9 border border-white/10 flex items-center justify-center text-[#f5f0e8]/50 text-base hover:border-[#c8a45c]/40 transition-colors duration-300">
                  <Icon />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-[#c8a45c] text-[10px] tracking-[0.35em] uppercase font-sans font-semibold mb-6">
                {section}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map(({ label, id }) => (
                  <li key={label}>
                    <motion.button
                      onClick={() => scrollTo(id)}
                      whileHover={{ x: 4, color: '#c8a45c' }}
                      className="text-[#f5f0e8]/40 hover:text-[#c8a45c] text-sm font-sans transition-colors duration-300 inline-block">
                      {label}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="gold-line mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col items-center md:flex-row md:justify-between gap-4 text-center md:text-left">
          <p className="text-[#f5f0e8]/25 text-xs font-sans tracking-wide">
            © 2026 TwistWear. All rights reserved. Crafted with elegance.
          </p>

          {/* Payment icons placeholder */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-[#f5f0e8]/20 text-[11px] font-sans tracking-widest uppercase">
            {['Visa', 'Mastercard', 'PayPal', 'Apple Pay'].map(p => (
              <span key={p} className="border border-white/10 px-3 py-1">{p}</span>
            ))}
          </div>

          <div className="flex items-center gap-6 text-[#f5f0e8]/25 text-xs font-sans">
            <a href="#" className="hover:text-[#c8a45c] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#c8a45c] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Scroll to top */}
      <motion.button
        onClick={scrollTop}
        whileHover={{ scale: 1.1, backgroundColor: '#c8a45c', color: '#030303' }}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-8 right-8 w-11 h-11 bg-[#0a0a0a] border border-[#c8a45c]/30 text-[#c8a45c] flex items-center justify-center z-30 transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
      >
        <RiArrowUpLine className="text-lg" />
      </motion.button>
    </footer>
  )
}
