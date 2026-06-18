import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import '../styles.css'

const gaId = import.meta.env.VITE_GA_ID || ''
const clarityId = import.meta.env.VITE_CLARITY_ID || ''
const metaPixelId = import.meta.env.VITE_META_PIXEL_ID || ''

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Recoveries.io | Instagram, Facebook & Meta Account Recovery Experts' },
      { name: 'description', content: 'Recover hacked, disabled or suspended Instagram, Facebook and Meta accounts with Recoveries.io. Trusted recovery specialists helping creators, businesses and professionals worldwide.' },
      { property: 'og:title', content: 'Recoveries.io | Premium Account Recovery Solutions' },
      { property: 'og:description', content: 'Recover hacked, disabled and suspended accounts with Recoveries.io. Trusted recovery specialists for creators, businesses and professionals.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://recoveries.io' },
      { property: 'og:image', content: 'https://recoveries.io/og-image.svg' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Recoveries.io Account Recovery Experts' },
      { name: 'twitter:description', content: 'Premium Instagram, Facebook, Meta and social account recovery assessments.' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.svg' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.svg' },
      { rel: 'canonical', href: 'https://recoveries.io' },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          name: 'Recoveries.io',
          url: 'https://recoveries.io',
          description: 'Premium account recovery solutions for hacked, disabled and suspended social media accounts.',
          areaServed: 'Worldwide',
          serviceType: ['Instagram account recovery', 'Facebook account recovery', 'Meta Business Manager recovery', 'Social media account recovery'],
        }),
      },
      {
        children: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          if (window.localStorage && localStorage.getItem('recoveries_cookie_ok') === 'yes') {
            var ga='${gaId}';
            if (ga) { var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ga;document.head.appendChild(s); gtag('js', new Date()); gtag('config', ga); }
            var clarity='${clarityId}';
            if (clarity) { (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, 'clarity', 'script', clarity); }
            var pixel='${metaPixelId}';
            if (pixel) { !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init', pixel); fbq('track', 'PageView'); }
          }
          window.addEventListener('analytics:event', function(e){ if (window.gtag) gtag('event', e.detail.name, e.detail); });
        `,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
