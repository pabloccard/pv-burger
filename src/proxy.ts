import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const supportedLocales = ['pt', 'es'] as const
const defaultLocale = 'pt'

function detectPreferredLocale(acceptLanguage: string): 'pt' | 'es' {
  if (!acceptLanguage) return defaultLocale

  const preferences = acceptLanguage
    .split(',')
    .map((item) => {
      const [langTag, qPart] = item.trim().split(';')
      const lang = langTag.trim().toLowerCase().split('-')[0]
      let q = 1.0
      if (qPart && qPart.trim().startsWith('q=')) {
        const parsedQ = parseFloat(qPart.trim().substring(2))
        if (!isNaN(parsedQ)) q = parsedQ
      }
      return { lang, q }
    })
    .sort((a, b) => b.q - a.q)

  for (const pref of preferences) {
    if (pref.lang === 'es' || pref.lang === 'pt') {
      return pref.lang
    }
  }

  return defaultLocale
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Explicit locale prefixes stay untouched
  if (
    supportedLocales.some(
      (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
    )
  ) {
    return NextResponse.next()
  }

  // Root (/) and /packs/burger serve PT directly unless visitor's primary language is ES
  if (pathname === '/' || pathname === '/packs/burger') {
    const acceptLanguage = request.headers.get('accept-language') || ''
    const preferred = detectPreferredLocale(acceptLanguage)

    if (preferred === 'es') {
      request.nextUrl.pathname = pathname === '/' ? '/es' : '/es/packs/burger'
      return NextResponse.redirect(request.nextUrl)
    }

    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|images|.*\\..*).*)',
  ],
}
