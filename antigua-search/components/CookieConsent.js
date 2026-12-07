'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const CONSENT_KEY = 'antiguasearch_cookie_consent'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY)
      if (!saved) {
        const timer = setTimeout(() => setVisible(true), 1000)
        return () => clearTimeout(timer)
      }
    } catch (e) {}
  }, [])

  const updateGAConsent = (granted) => {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: granted ? 'granted' : 'denied',
      })
    }
  }

  const acceptAll = () => {
    try {
      localStorage.setItem(CONSENT_KEY, 'all')
    } catch (e) {}
    updateGAConsent(true)
    setVisible(false)
  }

  const necessaryOnly = () => {
    try {
      localStorage.setItem(CONSENT_KEY, 'necessary')
    } catch (e) {}
    updateGAConsent(false)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6">
      <div className="max-w-4xl mx-auto bg-gray-900 text-white rounded-2xl shadow-2xl border border-gray-700 p-5 md:p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🍪</span>
              <h3 className="font-bold text-white text-base">We use cookies</h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              AntiguaSearch.com uses necessary cookies to operate the site, and optional analytics cookies to improve your experience.
              See our{' '}
              <Link href="/cookie-policy" className="text-brand-400 hover:text-brand-300 underline">Cookie Policy</Link>
              {' '}and{' '}
              <Link href="/privacy-policy" className="text-brand-400 hover:text-brand-300 underline">Privacy Policy</Link>.
            </p>
          </div>
          <div className="flex-shrink-0 w-full md:w-auto flex flex-col sm:flex-row md:flex-col gap-2 min-w-[180px]">
            <button
              onClick={acceptAll}
              className="w-full px-6 py-3 rounded-xl font-semibold text-sm bg-brand-600 hover:bg-brand-500 text-white transition whitespace-nowrap"
            >
              Accept All
            </button>
            <button
              onClick={necessaryOnly}
              className="w-full px-6 py-3 rounded-xl font-semibold text-sm bg-gray-700 hover:bg-gray-600 text-white transition whitespace-nowrap"
            >
              Necessary Only
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
