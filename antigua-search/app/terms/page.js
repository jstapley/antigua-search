import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'Terms & Conditions — AntiguaSearch.com',
  description: 'Terms and Conditions for using AntiguaSearch.com, the Antigua & Barbuda business directory.',
}

export default function TermsPage() {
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
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">Terms &amp; Conditions</h1>
          <p className="text-brand-100 text-base md:text-lg">Last updated: December 2026 — Governing law: Antigua and Barbuda</p>
        </div>
      </section>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-12">

        {/* 1. Acceptance */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
          <p className="text-gray-700 leading-relaxed">
            By accessing or using AntiguaSearch.com (the &ldquo;Site&rdquo;), operated by <strong>Stapley Inc. t/a AntiguaSearch</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;), you agree to be bound by these Terms &amp; Conditions. If you do not agree, please do not use the Site. We may update these terms from time to time — continued use of the Site after any changes constitutes acceptance of the revised terms.
          </p>
        </section>

        {/* 2. Description of service */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Description of Service</h2>
          <p className="text-gray-700 leading-relaxed">
            AntiguaSearch.com is an online business directory for Antigua &amp; Barbuda. We allow businesses to submit listings for publication in the directory, and allow visitors to browse, search, and contact listed businesses. We also offer featured listing and advertising services on a paid basis.
          </p>
        </section>

        {/* 3. Acceptable use */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Acceptable Use</h2>
          <p className="text-gray-700 leading-relaxed mb-4">When using the Site you agree <strong>not</strong> to:</p>
          <ul className="space-y-2 text-gray-700 text-sm list-none">
            {[
              'Scrape, harvest, or systematically download content from the Site without prior written permission.',
              'Submit false, fraudulent, or misleading listing information.',
              'Impersonate any person, business, or organisation.',
              'Use the Site to send unsolicited commercial messages (spam).',
              'Attempt to gain unauthorised access to any part of the Site or its underlying systems.',
              'Upload content that is defamatory, obscene, or infringes the intellectual property rights of any third party.',
              'Use automated bots or scripts to interact with the Site in a way that places undue load on our servers.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-red-500 font-bold shrink-0 mt-0.5">✗</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Listings disclaimer */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Listing Submissions — Not a Binding Contract</h2>
          <p className="text-gray-700 leading-relaxed">
            Submitting a business listing to AntiguaSearch.com is a request for publication — it does not constitute a binding booking, reservation, or commercial agreement between you and any listed business or between you and us. All listings are subject to review and approval. We reserve the right to reject, edit, or remove any listing at our sole discretion, including for inaccurate, inappropriate, or duplicate content.
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            Business information displayed on the Site is provided by the business owners themselves. We do not independently verify the accuracy of listing content and accept no liability for errors or omissions in business information.
          </p>
        </section>

        {/* 5. Intellectual property */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Intellectual Property</h2>
          <p className="text-gray-700 leading-relaxed">
            All content on this Site that is created by us — including but not limited to the Site design, logo, written copy, blog articles, and software — is the intellectual property of Stapley Inc. and is protected by applicable copyright and trademark law. You may not reproduce, distribute, or create derivative works from our content without prior written consent.
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            By submitting a business listing or image to the Site, you grant us a non-exclusive, royalty-free licence to display that content on the Site and in related promotional materials.
          </p>
        </section>

        {/* 6. Payments */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Payments and Featured Listings</h2>
          <p className="text-gray-700 leading-relaxed">
            Certain features of the Site, including featured listing placements, are available on a paid basis. All payments are processed securely by Stripe Inc. By purchasing a paid feature, you agree to Stripe&apos;s terms of service in addition to these Terms &amp; Conditions. Fees are non-refundable unless we are unable to deliver the purchased service.
          </p>
        </section>

        {/* 7. Limitation of liability */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Limitation of Liability</h2>
          <p className="text-gray-700 leading-relaxed">
            To the fullest extent permitted by law, Stapley Inc. shall not be liable for any indirect, incidental, special, or consequential damages arising out of your use of the Site, including but not limited to loss of revenue, loss of data, or business interruption. This includes disruptions caused by third-party services such as Supabase, Vercel, Stripe, or Resend.
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            The Site is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of any kind. We do not guarantee that the Site will be uninterrupted, error-free, or free of viruses.
          </p>
        </section>

        {/* 8. Privacy */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Privacy</h2>
          <p className="text-gray-700 leading-relaxed">
            Your use of the Site is also governed by our{' '}
            <Link href="/privacy-policy" className="text-brand-600 hover:underline font-medium">Privacy Policy</Link>,
            which is incorporated into these Terms by reference. By using the Site, you consent to the collection and use of your personal data as described in the Privacy Policy.
          </p>
        </section>

        {/* 9. Third-party links */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Third-Party Links</h2>
          <p className="text-gray-700 leading-relaxed">
            The Site may contain links to third-party websites (including business websites, social media profiles, and payment processors). We are not responsible for the content, privacy practices, or availability of those external sites. Links are provided for convenience only and do not constitute an endorsement.
          </p>
        </section>

        {/* 10. Governing law */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Governing Law</h2>
          <p className="text-gray-700 leading-relaxed">
            These Terms &amp; Conditions are governed by and construed in accordance with the laws of <strong>Antigua and Barbuda</strong>. Any disputes arising from your use of the Site shall be subject to the exclusive jurisdiction of the courts of Antigua and Barbuda.
          </p>
        </section>

        {/* 11. Contact */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Contact</h2>
          <p className="text-gray-700 leading-relaxed mb-4">For questions about these Terms &amp; Conditions, please contact:</p>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-gray-800 space-y-1">
            <p className="font-semibold">Stapley Inc. t/a AntiguaSearch</p>
            <p>Jolly Harbour, Antigua, Antigua and Barbuda</p>
            <p>Email: <a href="mailto:privacy@antiguasearch.com" className="text-brand-600 hover:underline">privacy@antiguasearch.com</a></p>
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
