import React, { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RiShoppingBagLine, RiHeartFill, RiCheckLine } from 'react-icons/ri'
import { toastRef } from '../utils/toast'

export default function Toast() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    toastRef.show = (msg, type) => {
      const id = Date.now() + Math.random()
      setToasts(prev => [...prev, { id, msg, type }])
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000)
    }
    return () => { toastRef.show = null }
  }, [])

  return (
    <div style={{
      position: 'fixed', top: '90px', right: '20px',
      zIndex: 99999, display: 'flex', flexDirection: 'column', gap: '10px',
      pointerEvents: 'none',
    }}>
      <AnimatePresence>
        {toasts.map(t => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '12px 16px', minWidth: '260px',
              background: 'rgba(8,8,8,0.98)',
              border: `1px solid ${t.type === 'wishlist' ? '#c8a45c' : 'rgba(200,164,92,0.4)'}`,
              boxShadow: '0 8px 40px rgba(0,0,0,0.8)',
            }}
          >
            {/* Icon */}
            <div style={{
              width: '36px', height: '36px', borderRadius: '50%', flexShrink: 0,
              background: 'rgba(200,164,92,0.15)', border: '1px solid rgba(200,164,92,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {t.type === 'wishlist'
                ? <RiHeartFill style={{ color: '#c8a45c', fontSize: '16px' }} />
                : <RiShoppingBagLine style={{ color: '#c8a45c', fontSize: '16px' }} />
              }
            </div>

            {/* Text */}
            <div style={{ flex: 1 }}>
              <p style={{ color: '#f5f0e8', fontSize: '13px', fontWeight: 500, margin: 0, lineHeight: 1.4 }}>
                {t.msg}
              </p>
              <p style={{ color: '#c8a45c', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', margin: '2px 0 0' }}>
                {t.type === 'wishlist' ? 'Wishlist' : 'Cart'}
              </p>
            </div>

            <RiCheckLine style={{ color: '#c8a45c', fontSize: '18px', flexShrink: 0 }} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
