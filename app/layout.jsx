import '@fontsource-variable/figtree'
import '@fontsource-variable/unbounded'
import './globals.css'
import { SITE } from './site'

const title = 'Skilldem | Admission Consultancy for MBBS, Nursing & Paramedical Courses'
const description = 'Admission guidance in India and abroad for MBBS, BDS, Nursing, BPT and paramedical courses, plus industry training with placements. Call +91 95444 12500.'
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
