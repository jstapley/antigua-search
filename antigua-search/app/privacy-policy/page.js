import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'Privacy Policy — AntiguaSearch.com',
  description: 'Privacy Policy for AntiguaSearch.com — how we collect, use and protect your personal data under the Antigua & Barbuda Data Protection Act 2013.',
}

export default function PrivacyPolicyPage() {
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
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">Privacy Policy</h1>
          <p className="text-brand-100 text-base md:text-lg">Last updated: December 2026 — Antigua &amp; Barbuda Data Protection Act 2013</p>
        </div>
      </section>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-12">

        {/* 1. Data Controller */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Data Controller</h2>
          <p className="text-gray-700 leading-relaxed mb-4">The data controller responsible for your personal information is:</p>
          <div className="bg-brand-50 border border-brand-200 rounded-xl p-5 text-gray-800 space-y-1">
            <p className="font-semibold text-gray-900">Stapley Inc. t/a AntiguaSearch</p>
            <p>Jolly Harbour, Antigua, Antigua and Barbuda</p>
            <p>Email: <a href="mailto:privacy@antiguasearch.com" className="text-brand-600 hover:underline">privacy@antiguasearch.com</a></p>
            <p>Phone: +1 705-905-5610</p>
          </div>
        </section>

        {/* 2. What we collect */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Personal Data We Collect</h2>
          <p className="text-gray-700 leading-relaxed mb-5">
            We collect only the information necessary to provide our services, in accordance with the data minimisation principle (DPA 2013, Schedule 1, Principle 3).
          </p>
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-1">Contact Enquiries</h3>
              <p className="text-gray-700 text-sm">Name, email address, phone number (optional), subject, message, business enquiry flag.</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-1">Account Registration</h3>
              <p className="text-gray-700 text-sm">Full name, email address, password (stored as a secure hash — we never see your plaintext password).</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-1">Business Listing Submissions</h3>
              <p className="text-gray-700 text-sm">Business name, category, parish, description, business phone, business email, website URL, physical address, GPS coordinates, social media profile URLs, business image, and the submitter&apos;s private contact name and email (not shown publicly).</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 mb-1">Website Analytics</h3>
              <p className="text-gray-700 text-sm">IP address, browser type, device type, pages visited, time on site, referral source. Collected automatically via Google Analytics and Ahrefs Analytics when you accept analytics cookies.</p>
            </div>
          </div>
        </section>

        {/* 3. Purpose and legal basis */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Purpose and Legal Basis</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 border border-gray-200 font-semibold">Data Type</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold">Purpose</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold">Legal Basis (DPA 2013)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200">Contact enquiry data</td>
                  <td className="p-3 border border-gray-200">To respond to your enquiry</td>
                  <td className="p-3 border border-gray-200">Consent; Legitimate interest</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200">Account credentials</td>
                  <td className="p-3 border border-gray-200">To authenticate and manage your account</td>
                  <td className="p-3 border border-gray-200">Contract performance</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">Business listing data</td>
                  <td className="p-3 border border-gray-200">To publish your listing in the directory</td>
                  <td className="p-3 border border-gray-200">Contract performance; Consent</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200">Analytics data</td>
                  <td className="p-3 border border-gray-200">To improve site performance and content</td>
                  <td className="p-3 border border-gray-200">Consent (via cookie banner)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Retention */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. How Long We Keep Your Data</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 border border-gray-200 font-semibold">Data Type</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold">Retention Period</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200">Contact enquiry submissions</td>
                  <td className="p-3 border border-gray-200">2 years from submission, or until the matter is fully resolved</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200">User account data</td>
                  <td className="p-3 border border-gray-200">Until you request account deletion</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">Business listing data</td>
                  <td className="p-3 border border-gray-200">Until you remove your listing or request deletion</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200">Analytics data</td>
                  <td className="p-3 border border-gray-200">Per Google Analytics / Ahrefs retention settings (typically 14 months)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 5. Third-party processors */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Third-Party Data Processors</h2>
          <p className="text-gray-700 leading-relaxed mb-5">
            We share data with the following processors only as necessary to deliver our services. Each is bound by their own data processing agreements.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 border border-gray-200 font-semibold">Provider</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold">Purpose</th>
                  <th className="text-left p-3 border border-gray-200 font-semibold">Location</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200 font-medium">Supabase Inc.</td>
                  <td className="p-3 border border-gray-200">Database, authentication, file storage</td>
                  <td className="p-3 border border-gray-200">USA</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200 font-medium">Resend Inc.</td>
                  <td className="p-3 border border-gray-200">Transactional email delivery</td>
                  <td className="p-3 border border-gray-200">USA</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200 font-medium">Vercel Inc.</td>
                  <td className="p-3 border border-gray-200">Website hosting, CDN, serverless functions</td>
                  <td className="p-3 border border-gray-200">USA / Global</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200 font-medium">Stripe Inc.</td>
                  <td className="p-3 border border-gray-200">Payment processing for featured listings</td>
                  <td className="p-3 border border-gray-200">USA</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200 font-medium">Google LLC</td>
                  <td className="p-3 border border-gray-200">Maps / location services; Google Analytics</td>
                  <td className="p-3 border border-gray-200">USA / Global</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200 font-medium">HighLevel Inc. (GoHighLevel)</td>
                  <td className="p-3 border border-gray-200">CRM and contact management</td>
                  <td className="p-3 border border-gray-200">USA</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200 font-medium">Cloudflare Inc.</td>
                  <td className="p-3 border border-gray-200">Bot protection (Turnstile CAPTCHA)</td>
                  <td className="p-3 border border-gray-200">USA / Global</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 border border-gray-200 font-medium">Ahrefs Pte. Ltd.</td>
                  <td className="p-3 border border-gray-200">Website analytics</td>
                  <td className="p-3 border border-gray-200">Singapore</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Data subject rights */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Your Data Subject Rights</h2>
          <p className="text-gray-700 leading-relaxed mb-5">
            Under the Antigua and Barbuda Data Protection Act 2013, you have the following rights:
          </p>
          <div className="space-y-3 mb-6">
            {[
              ['Right of Access', 'Request a copy of the personal data we hold about you.'],
              ['Right to Correction', 'Ask us to correct inaccurate or incomplete data.'],
              ['Right to Erasure', 'Ask us to delete your personal data where there is no longer a lawful basis to retain it.'],
              ['Right to Object', 'Object to processing carried out on the basis of legitimate interest.'],
              ['Right to Withdraw Consent', 'Where processing is based on consent, you can withdraw it at any time — this does not affect the lawfulness of prior processing.'],
            ].map(([title, desc]) => (
              <div key={title} className="flex gap-3">
                <span className="text-brand-600 font-bold mt-0.5 shrink-0">✓</span>
                <p className="text-gray-700 text-sm"><span className="font-semibold text-gray-900">{title}:</span> {desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-brand-50 border border-brand-200 rounded-xl p-5">
            <p className="text-gray-800">
              To exercise any of these rights, email{' '}
              <a href="mailto:privacy@antiguasearch.com?subject=Data Request" className="text-brand-600 font-semibold hover:underline">
                privacy@antiguasearch.com
              </a>{' '}
              with the subject line <strong>&ldquo;Data Request&rdquo;</strong>. We will respond within 30 days.
            </p>
          </div>
        </section>

        {/* 7. Security */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Security</h2>
          <p className="text-gray-700 leading-relaxed">
            We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, accidental loss, or destruction, in accordance with Section 20 of the Data Protection Act 2013. All data is transmitted over encrypted HTTPS connections. Passwords are never stored in plaintext — they are hashed by Supabase Auth. Access to personal data is restricted to authorised personnel only.
          </p>
        </section>

        {/* 8. Cookies */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Cookies</h2>
          <p className="text-gray-700 leading-relaxed">
            We use cookies to operate the site and analyse traffic with your consent. See our{' '}
            <Link href="/cookie-policy" className="text-brand-600 hover:underline font-medium">Cookie Policy</Link>{' '}
            for a full list of cookies and how to manage them.
          </p>
        </section>

        {/* 9. Supervisory authority */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Supervisory Authority</h2>
          <p className="text-gray-700 leading-relaxed">
            If you believe your data protection rights have not been respected, you have the right to lodge a complaint with the{' '}
            <strong>Office of the Information Commissioner, Antigua and Barbuda</strong>. We would, however, appreciate the opportunity to address your concerns directly — please contact us first at{' '}
            <a href="mailto:privacy@antiguasearch.com" className="text-brand-600 hover:underline">privacy@antiguasearch.com</a>.
          </p>
        </section>

        {/* 10. Contact */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Contact</h2>
          <p className="text-gray-700 leading-relaxed mb-4">For all privacy-related queries or data requests:</p>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-gray-800 space-y-1">
            <p className="font-semibold">Stapley Inc. t/a AntiguaSearch</p>
            <p>Jolly Harbour, Antigua, Antigua and Barbuda</p>
            <p>Email: <a href="mailto:privacy@antiguasearch.com?subject=Data Request" className="text-brand-600 hover:underline">privacy@antiguasearch.com</a></p>
            <p>Phone: +1 705-905-5610</p>
          </div>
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
