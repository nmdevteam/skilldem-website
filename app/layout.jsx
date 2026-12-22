import '@fontsource-variable/figtree'
import '@fontsource-variable/unbounded'
import './globals.css'
import { SITE } from './site'

const title = 'Skilldem | Admissions, Training & Online Study in India and Abroad'
const description = 'Admission consulting in India and abroad, industry-oriented training with placements and online study. Call Skilldem on +91 95444 12500.'
export const metadata = {
  metadataBase: new URL(SITE),
  title, description,
  alternates: { canonical: '/' },
  manifest: '/site.webmanifest',
  openGraph: { type: 'website', url: '/', siteName: 'Skilldem', locale: 'en_IN', title, description },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  other: { 'geo.region': 'IN' },
}
export const viewport = { themeColor: '#0d3b2c' }

export default function Layout({ children }) {
  return <html lang="en-IN"><body id="top">{children}</body></html>
}
