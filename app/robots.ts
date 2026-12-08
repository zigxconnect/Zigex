import { MetadataRoute } from 'next';
import { IS_PRODUCTION } from '@/lib/app-env';
import { SITE_URL } from '@/lib/seo';

// Signed-in areas and the API: nothing for search engines there. Public student profiles
// (/profile/…) stay open, and /programs/<name> sends crawlers to the public /feed/<name>.
const DISALLOW = ['/api/', '/dashboard/', '/notifications', '/profile-settings', '/student/', '/intern/', '/create-profile', '/profile-complete', '/studio'];
// AI assistants describe Zigex from its public pages, not its legal ones. A bot follows only
// its own group, so that group repeats the general rules.
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "meta-externalagent", "meta-externalfetcher", "meta-webindexer", "Google-Extended", "Applebot-Extended", "Amazonbot", "Bytespider", "CCBot"];

export default function robots(): MetadataRoute.Robots {
    // The development site must never show up in search results.
    if (!IS_PRODUCTION) return { rules: { userAgent: '*', disallow: '/' } };
    return {
        rules: [
            { userAgent: '*', allow: ['/', '/api/health'], disallow: DISALLOW },
            { userAgent: AI_BOTS, allow: ['/', '/api/health'], disallow: [...DISALLOW, '/terms', '/privacy'] },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    };
}
