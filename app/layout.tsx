import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_APP_TITLE || 'GAIN Migration Dry Run',
  description: 'Dry-run dashboard for the GAIN self-service migration guide',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0, background: '#f5f5f5', color: '#1a1a1a' }}>
        <header style={{ background: '#0f172a', color: '#fff', padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontWeight: 700, fontSize: 18 }}>GAIN</span>
          <span style={{ opacity: 0.4 }}>|</span>
          <span style={{ opacity: 0.8, fontSize: 14 }}>
            {process.env.NEXT_PUBLIC_APP_TITLE || 'Migration Dry Run'}
          </span>
          <span style={{ marginLeft: 'auto', fontSize: 12, opacity: 0.5 }}>
            env: {process.env.APP_ENV || 'not set'}
          </span>
        </header>
        <main style={{ maxWidth: 800, margin: '40px auto', padding: '0 24px' }}>
          {children}
        </main>
      </body>
    </html>
  )
}
