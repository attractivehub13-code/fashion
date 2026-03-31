import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiSearchLine, RiHeartLine, RiHeartFill, RiShoppingBagLine, RiMenuLine, RiCloseLine, RiArrowRightLine } from 'react-icons/ri'
import useStore from '../store/useStore'

const navLinks = [
  { label: 'Home',         id: 'home',         type: 'scroll' },
  { label: 'Men',          id: 'Men',          type: 'category' },
  { label: 'Women',        id: 'Women',        type: 'category' },
  { label: 'Kids',         id: 'Kids',         type: 'category' },
  { label: 'New Arrivals', id: 'new-arrivals', type: 'page' },
  { label: 'About',        id: 'about',        type: 'page' },
  { label: 'Contact',      id: 'contact',      type: 'page' },
]

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [active,     setActive]     = useState('Home')
  const searchRef = useRef(null)

  const { toggleCart, cartCount, wishlist, setCategory, closeCategory, setPage, closePage, closeProduct } = useStore()
  const count     = cartCount()
  const wishCount = wishlist.length

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    const fn = () => { if (window.innerWidth >= 1024) setMenuOpen(false) }
    window.addEventListener('resize', fn)
    return () => window.removeEventListener('resize', fn)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => { if (searchOpen) searchRef.current?.focus() }, [searchOpen])

  const navigate = (label, id, type) => {
    setActive(label)
    setMenuOpen(false)
    closeProduct()
    if (id === 'home') { closeCategory(); closePage(); window.scrollTo({ top: 0, behavior: 'smooth' }); return }
    if (type === 'category') { closePage(); setCategory(id); return }
    if (type === 'page')     { closeCategory(); setPage(id); return }
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999,
          backgroundColor: scrolled ? '#0d0d0d' : '#111111',
          borderBottom: '1px solid rgba(200,164,92,0.15)',
          boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.7)' : '0 1px 0 rgba(255,255,255,0.04)',
          transition: 'background-color 0.3s, box-shadow 0.3s',
        }}
      >
        <div style={{
          maxWidth: '1440px', margin: '0 auto', padding: '0 16px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: '56px',
        }}>

          {/* ── Logo ── */}
          <a
            href="/"
            onClick={e => { e.preventDefault(); navigate('Home', 'home', 'scroll') }}
            style={{
              fontFamily: 'Georgia, serif', fontSize: '16px', fontWeight: 700,
              letterSpacing: '0.28em', textTransform: 'uppercase',
              color: '#f5f0e8', textDecoration: 'none', whiteSpace: 'nowrap', userSelect: 'none',
            }}
          >
            TWIST<span style={{ color: '#c8a45c' }}>WEAR</span>
          </a>

          {/* ── Desktop Nav ── */}
          <nav className="hidden lg:flex" style={{ alignItems: 'center', gap: '28px' }}>
            {navLinks.map(({ label, id, type }) => (
              <button
                key={label}
                onClick={() => navigate(label, id, type)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif', fontSize: '11px',
                  letterSpacing: '0.16em', textTransform: 'uppercase',
                  color: active === label ? '#f5f0e8' : 'rgba(245,240,232,0.45)',
                  padding: '4px 0', position: 'relative', transition: 'color 0.2s', whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = '#f5f0e8' }}
                onMouseLeave={e => { if (active !== label) e.currentTarget.style.color = 'rgba(245,240,232,0.45)' }}
              >
                {label}
                {active === label && (
                  <span style={{ position: 'absolute', bottom: '-1px', left: 0, width: '100%', height: '1.5px', background: '#c8a45c' }} />
                )}
              </button>
            ))}
          </nav>

          {/* ── Right Icons ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>

            {/* Search — hidden on mobile */}
            <button
              className="hidden lg:flex"
              onClick={() => setSearchOpen(v => !v)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(245,240,232,0.55)', fontSize: '19px', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#c8a45c'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(245,240,232,0.55)'}
            >
              <RiSearchLine />
            </button>

            {/* Wishlist — hidden on mobile */}
            <button
              className="hidden lg:flex"
              onClick={() => { closeCategory(); closePage(); setTimeout(() => document.getElementById('new-arrivals')?.scrollIntoView({ behavior: 'smooth' }), 100) }}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: wishCount > 0 ? '#c8a45c' : 'rgba(245,240,232,0.55)', fontSize: '19px', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', position: 'relative', transition: 'color 0.2s' }}
              onMouseEnter={e => { if (!wishCount) e.currentTarget.style.color = '#c8a45c' }}
              onMouseLeave={e => { if (!wishCount) e.currentTarget.style.color = 'rgba(245,240,232,0.55)' }}
            >
              {wishCount > 0 ? <RiHeartFill /> : <RiHeartLine />}
              {wishCount > 0 && (
                <span style={{ position: 'absolute', top: '2px', right: '2px', background: '#c8a45c', color: '#030303', fontSize: '8px', fontWeight: 700, width: '14px', height: '14px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {wishCount}
                </span>
              )}
            </button>

            {/* Cart — visible on all screens */}
            <button
              onClick={toggleCart}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(245,240,232,0.55)', fontSize: '19px', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', position: 'relative', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#c8a45c'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(245,240,232,0.55)'}
            >
              <RiShoppingBagLine />
              {count > 0 && (
                <span style={{ position: 'absolute', top: '2px', right: '2px', background: '#c8a45c', color: '#030303', fontSize: '8px', fontWeight: 700, width: '14px', height: '14px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {count}
                </span>
              )}
            </button>

            {/* Hamburger — mobile only */}
            <motion.button
              className="lg:hidden"
              onClick={() => setMenuOpen(v => !v)}
              whileTap={{ scale: 0.9 }}
              style={{
                background: menuOpen ? 'rgba(200,164,92,0.12)' : 'none',
                border: menuOpen ? '1px solid rgba(200,164,92,0.3)' : '1px solid transparent',
                cursor: 'pointer',
                color: menuOpen ? '#c8a45c' : 'rgba(245,240,232,0.8)',
                fontSize: '20px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: '38px', height: '38px',
                transition: 'all 0.2s',
                borderRadius: '4px',
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? 'close' : 'open'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  style={{ display: 'flex' }}
                >
                  {menuOpen ? <RiCloseLine /> : <RiMenuLine />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Search dropdown — desktop */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{ overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.06)', background: '#111111' }}
            >
              <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <RiSearchLine style={{ color: '#c8a45c', fontSize: '16px', flexShrink: 0 }} />
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="Search styles, collections, brands..."
                  style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', color: '#f5f0e8', fontSize: '13px', fontFamily: 'Inter, sans-serif' }}
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(245,240,232,0.3)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'inherit', flexShrink: 0 }}
                >
                  Esc
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ── Mobile Slide-Down Menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              style={{ position: 'fixed', inset: 0, zIndex: 9998, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
              className="lg:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 260 }}
              style={{
                position: 'fixed', top: '56px', left: 0, right: 0,
                zIndex: 9999,
                background: '#0e0e0e',
                borderBottom: '1px solid rgba(200,164,92,0.18)',
                boxShadow: '0 16px 48px rgba(0,0,0,0.6)',
              }}
              className="lg:hidden"
            >
              {/* Nav links */}
              <div style={{ padding: '8px 0' }}>
                {navLinks.map(({ label, id, type }, i) => (
                  <motion.button
                    key={label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.22 }}
                    onClick={() => navigate(label, id, type)}
                    whileTap={{ backgroundColor: 'rgba(200,164,92,0.08)' }}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '14px 20px',
                      background: 'none', border: 'none', cursor: 'pointer',
                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                      fontFamily: 'Inter, sans-serif', fontSize: '13px',
                      letterSpacing: '0.12em', textTransform: 'uppercase',
                      color: active === label ? '#c8a45c' : 'rgba(245,240,232,0.7)',
                      transition: 'color 0.2s',
                    }}
                  >
                    <span>{label}</span>
                    <RiArrowRightLine style={{ fontSize: '14px', color: active === label ? '#c8a45c' : 'rgba(255,255,255,0.2)' }} />
                  </motion.button>
                ))}
              </div>

              {/* Bottom actions */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0',
                borderTop: '1px solid rgba(200,164,92,0.12)',
                background: 'rgba(200,164,92,0.03)',
              }}>
                <button
                  onClick={() => { setMenuOpen(false); setTimeout(() => setSearchOpen(true), 300) }}
                  style={{
                    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    padding: '14px 0', background: 'none', border: 'none', cursor: 'pointer',
                    color: 'rgba(245,240,232,0.45)', fontSize: '11px',
                    letterSpacing: '0.16em', textTransform: 'uppercase', fontFamily: 'inherit',
                    borderRight: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <RiSearchLine style={{ fontSize: '16px' }} /> Search
                </button>
                <button
                  onClick={() => { closeCategory(); closePage(); setMenuOpen(false); setTimeout(() => document.getElementById('new-arrivals')?.scrollIntoView({ behavior: 'smooth' }), 200) }}
                  style={{
                    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    padding: '14px 0', background: 'none', border: 'none', cursor: 'pointer',
                    color: wishCount > 0 ? '#c8a45c' : 'rgba(245,240,232,0.45)',
                    fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', fontFamily: 'inherit',
                    borderRight: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  {wishCount > 0 ? <RiHeartFill style={{ fontSize: '16px' }} /> : <RiHeartLine style={{ fontSize: '16px' }} />}
                  Wishlist{wishCount > 0 ? ` (${wishCount})` : ''}
                </button>
                <button
                  onClick={() => { setMenuOpen(false); toggleCart() }}
                  style={{
                    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    padding: '14px 0', background: 'none', border: 'none', cursor: 'pointer',
                    color: 'rgba(245,240,232,0.45)', fontSize: '11px',
                    letterSpacing: '0.16em', textTransform: 'uppercase', fontFamily: 'inherit',
                  }}
                >
                  <RiShoppingBagLine style={{ fontSize: '16px' }} /> Cart{count > 0 ? ` (${count})` : ''}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
