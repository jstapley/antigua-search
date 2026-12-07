import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'Cookie Policy — AntiguaSearch.com',
  description: 'Cookie Policy for AntiguaSearch.com — what cookies we set, why we use them, and how to manage them.',
}

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/antigua-flag.png" alt="Antigua Flag" width={50} height={50} className="rounded-full" />
              <div>
                <div className="text-lg md:text-xl font-bold text-gray-900">ANTIGUA &amp; BARBUDA</div>
                <div className="text-xs md:text-sm text-brand-600 font-semibold">ANTIGUA SEARCH</div>
              </div>
            </Link>
            <nav className="hidden lg:flex gap-6 items-center">
              <Link href="/" className="text-gray-700 hover:text-brand-600 font-medium">Home</Link>
              <Link href="/parishes" className="text-gray-700 hover:text-brand-600 font-medium">Browse Parishes</Link>
              <Link href="/categories" className="text-gray-700 hover:text-brand-600 font-medium">Categories</Link>
              <Link href="/about" className="text-gray-700 hover:text-brand-600 font-medium">About Us</Link>
              <Link href="/contact" className="text-gray-700 hover:text-brand-600 font-medium">Contact</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-brand-600 text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">Cookie Policy</h1>
          <p className="text-brand-100 text-base md:text-lg">Last updated: December 2026</p>
        </div>
      </section>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-12">

        {/* What are cookies */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What Are Cookies?</h2>
          <p className="text-gray-700 leading-relaxed">
            Cookies are small text files placed on your device by websites you visit. They allow the site to remember your preferences and understand how you use it. Cookies are not programs — they cannot install software or carry viruses.
          </p>
        </section>

        {/* What we use */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies We Use</h2>
          <p className="text-gray-700 leading-relaxed mb-5">
            We use two categories of cookies: <strong>Necessary</strong> cookies that are essential for the site to work, and <strong>Analytics</strong> cookies that help us understand how visitors use the site (only set with your consent).
          </p>

          <h3 className="text-lg font-bold text-gray-900 mb-3">Necessary Cookies</h3>
          <p className="text-gray-700 text-sm mb-4">These cookies are required for core site functionality. The site cannot function properly without them. They are set without your consent as permitted under applicable law.</p>
          <div className="overflow-x-auto mb-8">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 border border-gray-200 font-semibold">Cookie Name</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold">Provider</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold">Purpose</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200 font-mono text-xs">sb-*</td>
                  <td className="p-3 border border-gray-200">Supabase</td>
                  <td className="p-3 border border-gray-200">User authentication session management</td>
                  <td className="p-3 border border-gray-200">Session / up to 30 days</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200 font-mono text-xs">antiguasearch_cookie_consent</td>
                  <td className="p-3 border border-gray-200">AntiguaSearch</td>
                  <td className="p-3 border border-gray-200">Stores your cookie preference (necessary only or all)</td>
                  <td className="p-3 border border-gray-200">1 year</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-3">Analytics Cookies</h3>
          <p className="text-gray-700 text-sm mb-4">These cookies help us understand how visitors interact with the Site so we can improve the experience. They are only set if you click <strong>&ldquo;Accept All&rdquo;</strong> in the cookie banner.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 border border-gray-200 font-semibold">Cookie Name</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold">Provider</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold">Purpose</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200 font-mono text-xs">_ga</td>
                  <td className="p-3 border border-gray-200">Google Analytics</td>
                  <td className="p-3 border border-gray-200">Distinguishes unique visitors</td>
                  <td className="p-3 border border-gray-200">2 years</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200 font-mono text-xs">_gid</td>
                  <td className="p-3 border border-gray-200">Google Analytics</td>
                  <td className="p-3 border border-gray-200">Distinguishes users within the same session</td>
                  <td className="p-3 border border-gray-200">24 hours</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200 font-mono text-xs">_gat</td>
                  <td className="p-3 border border-gray-200">Google Analytics</td>
                  <td className="p-3 border border-gray-200">Throttles the request rate to Google</td>
                  <td className="p-3 border border-gray-200">1 minute</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200 font-mono text-xs">ahrefs_*</td>
                  <td className="p-3 border border-gray-200">Ahrefs Analytics</td>
                  <td className="p-3 border border-gray-200">Website traffic and performance analytics</td>
                  <td className="p-3 border border-gray-200">Up to 2 years</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Managing cookies */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Manage Your Cookie Preferences</h2>

          <h3 className="text-lg font-bold text-gray-900 mb-2">On This Site</h3>
          <p className="text-gray-700 leading-relaxed mb-5">
            When you first visit the Site, a cookie banner will appear. You can choose <strong>Accept All</strong> (necessary + analytics cookies) or <strong>Necessary Only</strong> (only the cookies required for the site to function). You can change your preference at any time by clearing your browser&apos;s localStorage and refreshing the page, which will cause the banner to reappear.
          </p>

          <h3 className="text-lg font-bold text-gray-900 mb-3">In Your Browser</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            You can also control cookies through your browser settings. Note that blocking necessary cookies may prevent parts of the site from working correctly.
          </p>
          <div className="space-y-3">
            {[
              ['Google Chrome', 'Settings → Privacy and security → Cookies and other site data'],
              ['Mozilla Firefox', 'Settings → Privacy & Security → Cookies and Site Data'],
              ['Apple Safari', 'Settings → Privacy → Manage Website Data'],
              ['Microsoft Edge', 'Settings → Cookies and site permissions → Cookies and site data'],
            ].map(([browser, path]) => (
              <div key={browser} className="flex gap-3 items-start">
                <span className="text-brand-600 font-bold shrink-0 mt-0.5">→</span>
                <p className="text-gray-700 text-sm"><span className="font-semibold">{browser}:</span> {path}</p>
              </div>
            ))}
          </div>
        </section>

        {/* More info */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">More Information</h2>
          <p className="text-gray-700 leading-relaxed">
            For more information about how we handle your personal data, see our{' '}
            <Link href="/privacy-policy" className="text-brand-600 hover:underline font-medium">Privacy Policy</Link>.
            For questions about this Cookie Policy, contact us at{' '}
            <a href="mailto:privacy@antiguasearch.com" className="text-brand-600 hover:underline">privacy@antiguasearch.com</a>.
          </p>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 md:py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-gray-800 pt-6 text-center">
            <p className="text-gray-400 text-sm">© 2026 Stapley Inc. t/a AntiguaSearch. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-3 text-xs text-gray-500">
              <Link href="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition">Terms &amp; Conditions</Link>
              <Link href="/cookie-policy" className="hover:text-white transition">Cookie Policy</Link>
              <a href="mailto:privacy@antiguasearch.com?subject=Data Request" className="hover:text-white transition">Data Request</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}
