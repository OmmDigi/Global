import { cache } from "react";
import { headers } from "next/headers";

/**
 * Meta Admin API client.
 *
 * Titles, descriptions, keywords, Open Graph / X tags, canonical URLs, robots, JSON-LD and
 * tracking scripts (Google Tag Manager, Facebook Pixel) for every page are managed in the
 * Meta Admin panel and fetched from its public endpoint:
 *   GET {META_API_URL}/api/public/meta?url=<page url>
 * src/app/layout.js applies the result to every page (src/middleware.js passes it the path).
 */

/** Public origin of this website. Page URLs sent to the API are built on it (also in development). */
export const SITE_URL = (process.env.META_SITE_URL || "https://globaltechnicalinstitute.com").replace(/\/+$/, "");

/** Origin of the Meta Admin API. Set META_API_URL to use another one (e.g. http://localhost:4000). */
const META_API_URL = (process.env.META_API_URL || "https://meta.ommdigitalsolution.com").replace(/\/+$/, "");

const DEFAULT_CACHE_SECONDS = 60;
const TIMEOUT_MS = 5000;

/**
 * How long (seconds) a page's meta is kept in the Next.js data cache before it expires
 * and is fetched from the API again. META_CACHE_SECONDS overrides it; 0 disables caching.
 * Always set explicitly on the fetch: never `cache: "force-cache"` or an unlimited cache.
 */
export const META_CACHE_SECONDS = (() => {
  const raw = process.env.META_CACHE_SECONDS;
  if (raw === undefined || raw.trim() === "") return DEFAULT_CACHE_SECONDS;
  const seconds = Number(raw);
  if (Number.isInteger(seconds) && seconds >= 0) return seconds;
  console.warn(`[meta] Invalid META_CACHE_SECONDS "${raw}"; using ${DEFAULT_CACHE_SECONDS}`);
  return DEFAULT_CACHE_SECONDS;
})();

/**
 * Shape of `data` returned by GET /api/public/meta (site defaults already merged with the page's own meta):
 * {
 *   page:    { url, path, registered, id },
 *   meta:    { title, description, keywords[], canonical, robots: { index, follow, content },
 *              openGraph: { title, description, type, url, siteName, locale, image },
 *              twitter: { card, site, creator, title, description, image },
 *              alternates[], jsonLd[], customMeta: [{ attribute, key, content }] },
 *   scripts: { head[], bodyStart[], bodyEnd[] }   // { id, label, placement, enabled, type, src | content }
 * }
 */

/**
 * Resolved meta for a path such as "/about", or null when the API can't be reached.
 *
 * Two cache layers sit in front of the API (which has its own Redis cache):
 *  1. Per request: React `cache()` (plus Next's fetch memoization), so generateMetadata,
 *     the layout and pages share one API call per page render.
 *  2. Across requests: the Next.js data cache, expiring after META_CACHE_SECONDS. The first
 *     request after expiry gets the previous copy while a fresh one is fetched in the
 *     background; if that refresh fails, the previous copy is kept and retried on the next request.
 */
export const getPageMeta = cache(async (path) => {
  const endpoint = new URL("/api/public/meta", META_API_URL);
  endpoint.searchParams.set("url", SITE_URL + path);
  try {
    const res = await fetch(endpoint, {
      // Time-based expiry; the "meta" tag also allows an immediate purge with revalidateTag("meta").
      next: { revalidate: META_CACHE_SECONDS, tags: ["meta"] },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      console.error(`[meta] ${res.status} from the Meta Admin API for ${path}`);
      return null;
    }
    return (await res.json()).data;
  } catch (error) {
    console.error(`[meta] Meta Admin API request failed for ${path}:`, error);
    return null;
  }
});

/** Meta for the page being rendered. The path comes from src/middleware.js (x-pathname header). */
export async function getCurrentPageMeta() {
  const path = (await headers()).get("x-pathname");
  return path ? getPageMeta(path) : null;
}

/** Images uploaded in the panel are returned as "/imgs-og-mca/..." paths served by the API's origin. */
export function assetUrl(url) {
  return url.startsWith("/") ? new URL(url, META_API_URL).toString() : url;
}

/** og:type values Next.js renders itself; any other type (e.g. "product") is rendered by <MetaHead>. */
export const NEXT_OG_TYPES = new Set([
  "website",
  "article",
  "book",
  "profile",
  "music.song",
  "music.album",
  "music.playlist",
  "music.radio_station",
  "video.movie",
  "video.episode",
  "video.tv_show",
  "video.other",
]);

/**
 * Maps the API's resolved meta onto a Next.js Metadata object.
 *
 * For a URL the panel doesn't know (404s, blog posts not added to the panel) the canonical,
 * og:url and a default "index, follow" robots tag are left out: a 404 must not declare
 * itself canonical/indexable next to Next.js's own noindex. A non-default site-wide robots
 * setting (e.g. noindex) still applies to them.
 */
export function toNextMetadata({ page, meta }) {
  const og = meta.openGraph;
  const tw = meta.twitter;
  const robotsIsDefault = meta.robots.index && meta.robots.follow;

  // <meta name="..."> tags go through Next.js so they update on client-side navigation;
  // property / http-equiv tags are rendered by <MetaHead>.
  const other = {};
  for (const tag of meta.customMeta) {
    if (tag.attribute === "name") (other[tag.key] ??= []).push(tag.content);
  }

  return {
    title: meta.title ? { absolute: meta.title } : undefined,
    description: meta.description,
    keywords: meta.keywords,
    robots:
      page.registered || !robotsIsDefault
        ? { index: meta.robots.index, follow: meta.robots.follow }
        : undefined,
    alternates: page.registered
      ? {
          canonical: meta.canonical,
          languages: meta.alternates.length
            ? Object.fromEntries(meta.alternates.map((alt) => [alt.hreflang, alt.href]))
            : undefined,
        }
      : undefined,
    openGraph: {
      title: og.title,
      description: og.description,
      url: page.registered ? og.url : undefined,
      siteName: og.siteName,
      locale: og.locale,
      images: og.image ? [{ ...og.image, url: assetUrl(og.image.url) }] : undefined,
      ...(NEXT_OG_TYPES.has(og.type) ? { type: og.type } : {}),
    },
    twitter: {
      card: tw.card,
      site: tw.site,
      creator: tw.creator,
      title: tw.title,
      description: tw.description,
      images: tw.image ? [{ url: assetUrl(tw.image.url), alt: tw.image.alt }] : undefined,
    },
    other: Object.keys(other).length ? other : undefined,
  };
}
