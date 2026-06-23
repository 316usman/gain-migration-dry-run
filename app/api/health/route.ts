import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  const vars = {
    APP_NAME: process.env.APP_NAME,
    APP_ENV: process.env.APP_ENV,
    NEXT_PUBLIC_APP_TITLE: process.env.NEXT_PUBLIC_APP_TITLE,
    DATABASE_URL: process.env.DATABASE_URL,
    API_SECRET_KEY: process.env.API_SECRET_KEY,
    SALESFORCE_ORG_URL: process.env.SALESFORCE_ORG_URL,
  }

  const envStatus: Record<string, boolean> = {}
  for (const [key, value] of Object.entries(vars)) {
    envStatus[key] = Boolean(value)
  }

  const allSet = Object.values(envStatus).every(Boolean)

  return NextResponse.json({
    status: allSet ? 'healthy' : 'degraded',
    timestamp: new Date().toISOString(),
    app: process.env.APP_NAME || 'gain-migration-dry-run',
    environment: process.env.APP_ENV || 'unknown',
    env_vars: envStatus,
  }, { status: allSet ? 200 : 200 })
}
