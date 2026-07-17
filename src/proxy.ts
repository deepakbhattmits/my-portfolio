import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Next.js now uses the 'proxy' naming convention instead of 'middleware'
export function proxy(request: any) {
    const handleRouting = createMiddleware(routing);
    return handleRouting(request);
}

export const config = {
    // Explicitly match all system localization routes
    matcher: ['/', '/(en|es)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)']
};
