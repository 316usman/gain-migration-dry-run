const ENV_VARS = [
  { key: 'APP_NAME', secret: false },
  { key: 'APP_ENV', secret: false },
  { key: 'NEXT_PUBLIC_APP_TITLE', secret: false },
  { key: 'DATABASE_URL', secret: true },
  { key: 'API_SECRET_KEY', secret: true },
  { key: 'SALESFORCE_ORG_URL', secret: false },
]

function badge(ok: boolean) {
  return ok
    ? { text: '✅ Set', bg: '#dcfce7', color: '#166534' }
    : { text: '❌ Missing', bg: '#fee2e2', color: '#991b1b' }
}

export default function Home() {
  const checks = ENV_VARS.map((v) => {
    const value = process.env[v.key]
    const isSet = Boolean(value)
    return { ...v, isSet, display: v.secret ? (isSet ? '••••••••' : '—') : (value || '—') }
  })

  const allSet = checks.every((c) => c.isSet)
  const setCount = checks.filter((c) => c.isSet).length

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>
        {process.env.APP_NAME || 'GAIN Migration Dry Run'}
      </h1>
      <p style={{ color: '#64748b', marginTop: 0 }}>
        This page confirms the app is deployed and environment variables are wired up correctly.
      </p>

      {/* Overall status banner */}
      <div style={{
        background: allSet ? '#dcfce7' : '#fef9c3',
        border: `1px solid ${allSet ? '#86efac' : '#fde047'}`,
        borderRadius: 8,
        padding: '12px 16px',
        marginBottom: 32,
        fontWeight: 600,
        color: allSet ? '#166534' : '#854d0e',
      }}>
        {allSet
          ? '✅ All environment variables are set — deployment is healthy.'
          : `⚠️ ${setCount} of ${checks.length} environment variables set — see table below for what's missing.`}
      </div>

      {/* Env var table */}
      <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>Environment Variables</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
        <thead>
          <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
            <th style={{ padding: '10px 16px', textAlign: 'left', fontSize: 13, fontWeight: 600 }}>Variable</th>
            <th style={{ padding: '10px 16px', textAlign: 'left', fontSize: 13, fontWeight: 600 }}>Value</th>
            <th style={{ padding: '10px 16px', textAlign: 'left', fontSize: 13, fontWeight: 600 }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {checks.map((c, i) => {
            const b = badge(c.isSet)
            return (
              <tr key={c.key} style={{ borderBottom: i < checks.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                <td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: 13 }}>{c.key}</td>
                <td style={{ padding: '10px 16px', fontFamily: 'monospace', fontSize: 13, color: '#64748b' }}>{c.display}</td>
                <td style={{ padding: '10px 16px' }}>
                  <span style={{ background: b.bg, color: b.color, padding: '2px 8px', borderRadius: 12, fontSize: 12, fontWeight: 600 }}>
                    {b.text}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {/* Links */}
      <div style={{ marginTop: 32, display: 'flex', gap: 12 }}>
        <a href="/api/health" style={{ background: '#0f172a', color: '#fff', padding: '8px 16px', borderRadius: 6, textDecoration: 'none', fontSize: 13 }}>
          GET /api/health →
        </a>
        <a href="/api/config" style={{ background: '#fff', color: '#0f172a', padding: '8px 16px', borderRadius: 6, textDecoration: 'none', fontSize: 13, border: '1px solid #e2e8f0' }}>
          GET /api/config →
        </a>
      </div>

      <p style={{ marginTop: 32, fontSize: 12, color: '#94a3b8' }}>
        Part of the GAIN self-service migration dry run. See <code>self-service-migration-guide.md</code> for context.
      </p>
    </div>
  )
}
