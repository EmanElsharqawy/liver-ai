import React, { useEffect, useId } from 'react'
import { Link } from 'react-router-dom'

export default function AuthModal({ isOpen, onClose }) {
  const titleId = useId()

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }

    document.addEventListener('keydown', handleKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-deep-navy/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.()
      }}
    >
      <div className="glass-card p-8 rounded-2xl w-full max-w-md neon-border relative transform scale-100 opacity-100 transition-all duration-300">
        <button
          type="button"
          onClick={() => onClose?.()}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
          aria-label="Close"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-accent-teal/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-accent-teal/20">
            <span className="material-symbols-outlined text-accent-teal text-3xl">lock</span>
          </div>
          <h3 id={titleId} className="text-2xl font-display font-bold text-white mb-2">
            Authentication Required
          </h3>
          <p className="text-slate-400 text-sm">
            Please log in or create an account to use the AI Prediction features.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            to="/login"
            onClick={() => onClose?.()}
            className="w-full py-3 bg-accent-teal text-deep-navy font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all neon-border"
          >
            <span className="material-symbols-outlined">login</span>
            Log In
          </Link>
          <Link
            to="/register"
            onClick={() => onClose?.()}
            className="w-full py-3 bg-white/5 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-white/10 transition-all border border-white/10"
          >
            <span className="material-symbols-outlined">person_add</span>
            Create Account
          </Link>
        </div>
      </div>
    </div>
  )
}