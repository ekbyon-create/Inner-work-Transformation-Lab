/**
 * Builds canonical URL and absolute OpenGraph image URL from window location parts.
 */
export function buildSeoUrls(origin: string, pathname: string): {
  canonicalUrl: string;
  ogImageUrl: string;
} {
  const normalizedOrigin = origin.replace(/\/+$/, '');
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return {
    canonicalUrl: `${normalizedOrigin}${normalizedPath}`,
    ogImageUrl: `${normalizedOrigin}/og-image.png`,
  };
}

function upsertMetaTag(attrName: 'property' | 'name', attrValue: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attrName}="${attrValue}"]`
  );
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Syncs dynamic og:url, canonical link, and absolute og:image URLs on the client.
 */
export function syncRuntimeSeoUrls(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const { canonicalUrl, ogImageUrl } = buildSeoUrls(
    window.location.origin,
    window.location.pathname
  );

  let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:image', ogImageUrl);
  upsertMetaTag('name', 'twitter:image', ogImageUrl);
}
