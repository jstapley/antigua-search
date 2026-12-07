'use client'

import Script from 'next/script'

const CONSENT_KEY = 'antiguasearch_cookie_consent'

export default function GoogleAnalytics({ measurementId }) {
  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}

            // Default to denied until user consents
            gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              wait_for_update: 500,
            });

            gtag('js', new Date());
            gtag('config', '${measurementId}', { page_path: window.location.pathname });

            // Upgrade consent if user previously accepted analytics
            try {
              var saved = localStorage.getItem('${CONSENT_KEY}');
              if (saved === 'all') {
                gtag('consent', 'update', { analytics_storage: 'granted' });
              }
            } catch(e) {}
          `,
        }}
      />
    </>
  )
}
