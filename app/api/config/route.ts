import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  // Only expose non-secret config — never expose API_SECRET_KEY or DATABASE_URL values
  return NextResponse.json({
    app_name: process.env.APP_NAME || null,
    app_env: process.env.APP_ENV || null,
    app_title: process.env.NEXT_PUBLIC_APP_TITLE || null,
    salesforce_org_url: process.env.SALESFORCE_ORG_URL || null,
    secrets_configured: {
      DATABASE_URL: Boolean(process.env.DATABASE_URL),
      API_SECRET_KEY: Boolean(process.env.API_SECRET_KEY),
    },
  })
}
