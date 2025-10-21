import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_FILE = /\.(.*)$/

export function middleware(req: NextRequest) {
  const { nextUrl, headers } = req
  const pathname = nextUrl.pathname

  if (PUBLIC_FILE.test(pathname) || pathname.startsWith('/api') || pathname.startsWith('/_next')) {
    return
  }

  const pathnameIsMissingLocale = !pathname.startsWith('/pt') && !pathname.startsWith('/en')
  if (!pathnameIsMissingLocale) return

  const acceptLang = headers.get('accept-language') || 'pt'
  const preferred = acceptLang.split(',')[0].split('-')[0].toLowerCase()
  const locale = preferred === 'en' ? 'en' : 'pt'

  const url = req.nextUrl.clone()
  url.pathname = `/${locale}${pathname}`
  return NextResponse.redirect(url)
}
