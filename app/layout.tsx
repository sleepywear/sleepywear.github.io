import type { Metadata } from 'next'
import { Head } from 'nextra/components'
import 'nextra-theme-docs/style.css'
import './global.css'
export const metadata: Metadata = {
  metadataBase: new URL('https://sleepywear.vercel.app'),
  title: { default: 'sleepywear — Your ring, your data.', template: '%s — sleepywear' },
  description:
    'An iPhone app that reads an Oura ring straight over Bluetooth. No account, no server: your sleep, heart and activity data stay on your iPhone and in your own iCloud.',
  openGraph: { siteName: 'sleepywear', type: 'website' },
  icons: {
    icon: [
      { url: '/brand/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/brand/icon-180.png', sizes: '180x180', type: 'image/png' }],
  },
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <Head color={{ hue: 172, saturation: 64, lightness: { light: 30, dark: 58 } }} />
      <body>{children}</body>
    </html>
  )
}
