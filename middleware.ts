import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const MAIL_HOSTS = new Set(['troopermail.com', 'www.troopermail.com']);
const TROOPER_SITE_HOSTS = new Set(['trooper.so', 'www.trooper.so']);

// Keep ordinary search indexing available, while rejecting common AI and SEO
// crawlers that otherwise download the site's public pages in bulk.
const BLOCKED_SCRAPER_USER_AGENT =
  /(?:GPTBot|GoogleOther|Google-Extended|PetalBot|Factset_spyderbot|LINER\s*Bot|ClaudeBot|anthropic-ai|Timpibot|SemrushBot|AhrefsBot|AhrefsSiteAudit|AwarioBot|DotBot|MJ12bot|Bytespider|CCBot|PerplexityBot|cohere-ai)/i;

/** troopermail.com is the agent mailbox domain. Visits go to the product site. */
export function middleware(request: NextRequest) {
  const host = (request.headers.get('host') || '').split(':')[0].toLowerCase();

  const userAgent = request.headers.get('user-agent') || '';
  if (TROOPER_SITE_HOSTS.has(host) && BLOCKED_SCRAPER_USER_AGENT.test(userAgent)) {
    return new NextResponse('Forbidden', {
      status: 403,
      headers: { 'Cache-Control': 'no-store' },
    });
  }

  if (!MAIL_HOSTS.has(host)) return NextResponse.next();
  const destination = new URL(`https://trooper.so${request.nextUrl.pathname}${request.nextUrl.search}`);
  return NextResponse.redirect(destination, 301);
}

export const config = {
  matcher: '/:path*',
};
