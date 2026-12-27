import { useEffect } from 'react';
import type { Lang, RouteState } from '../types/site';
import { getServiceById } from '../data/servicesData';
import { UI_COPY, t } from '../data/translations';
import { getPageSeo } from './seoConfig';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function usePageSeo(route: RouteState, lang: Lang, overrideNoIndex = false) {
  useEffect(() => {
    let cancelled = false;
    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://localboost.app';
    const seo = getPageSeo(route, lang, origin);

    const applySeo = (enrichedLd: Array<Record<string, unknown>>) => {
      if (cancelled) return;
      document.documentElement.lang = lang;
      document.title = seo.title;

      upsertMeta('name', 'description', seo.description);
      upsertMeta('name', 'keywords', seo.keywords);
      upsertMeta('name', 'robots', overrideNoIndex ? 'noindex, nofollow' : seo.robots);
      upsertMeta('name', 'author', 'LocalBoost');

      upsertMeta('property', 'og:site_name', 'LocalBoost');
      upsertMeta('property', 'og:type', seo.ogType);
      upsertMeta('property', 'og:title', seo.title);
      upsertMeta('property', 'og:description', seo.description);
      upsertMeta('property', 'og:url', seo.canonicalUrl);
      upsertMeta('property', 'og:locale', seo.locale);
      upsertMeta('property', 'og:image', seo.ogImage);
      upsertMeta('property', 'og:image:width', '512');
      upsertMeta('property', 'og:image:height', '512');
      upsertMeta('property', 'og:image:alt', seo.ogImageAlt);

      if (seo.articleMeta) {
        upsertMeta('property', 'article:published_time', seo.articleMeta.publishedTime);
        upsertMeta('property', 'article:modified_time', seo.articleMeta.modifiedTime);
        upsertMeta('property', 'article:section', seo.articleMeta.section);
      } else {
        document.head
          .querySelectorAll('meta[property^="article:"]')
          .forEach((n) => n.remove());
      }

      upsertMeta('name', 'twitter:card', 'summary_large_image');
      upsertMeta('name', 'twitter:title', seo.title);
      upsertMeta('name', 'twitter:description', seo.description);
      upsertMeta('name', 'twitter:image', seo.ogImage);
      upsertMeta('name', 'twitter:image:alt', seo.ogImageAlt);

      document.head
        .querySelectorAll('meta[property="og:locale:alternate"]')
        .forEach((n) => n.remove());
      seo.alternateLocales.forEach((loc) => {
        const m = document.createElement('meta');
        m.setAttribute('property', 'og:locale:alternate');
        m.setAttribute('content', loc);
        document.head.appendChild(m);
      });

      upsertLink('canonical', seo.canonicalUrl);
      seo.hreflangs.forEach((h) => upsertLink('alternate', h.href, h.lang));

      let ldEl = document.getElementById('lb-jsonld') as HTMLScriptElement | null;
      if (!ldEl) {
        ldEl = document.createElement('script');
        ldEl.id = 'lb-jsonld';
        ldEl.type = 'application/ld+json';
        document.head.appendChild(ldEl);
      }
      ldEl.textContent = JSON.stringify(enrichedLd);
    };

    const enrichedLd = [...seo.jsonLd];
    if (route.page === 'home') {
      enrichedLd.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: UI_COPY.home.faqs.map((faq) => ({
          '@type': 'Question',
          name: t(faq.q, lang),
          acceptedAnswer: {
            '@type': 'Answer',
            text: t(faq.a, lang),
          },
        })),
      });
      applySeo(enrichedLd);
    } else if (route.page === 'pricing') {
      applySeo(enrichedLd);
      import('../data/pricingOverviewData')
        .then(({ PRICING_FAQS }) => {
          applySeo([
            ...enrichedLd,
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: PRICING_FAQS.map((faq) => ({
                '@type': 'Question',
                name: t(faq.q, lang),
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: t(faq.a, lang),
                },
              })),
            },
          ]);
        })
        .catch(() => {
          // ignore
        });
    } else if (route.page === 'service') {
      const svc = getServiceById(route.serviceId);
      if (svc.faqs?.length) {
        enrichedLd.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: svc.faqs.map((faq) => ({
            '@type': 'Question',
            name: t(faq.q, lang),
            acceptedAnswer: {
              '@type': 'Answer',
              text: t(faq.a, lang),
            },
          })),
        });
      }
      applySeo(enrichedLd);
    } else if (route.page === 'blog' && route.articleSlug) {
      applySeo(enrichedLd);
      import('../data/blogArticles')
        .then(({ BLOG_ARTICLES }) => {
          const article = BLOG_ARTICLES.find((a) => a.slug === route.articleSlug);
          if (article && article.image) {
            const absImg = article.image.startsWith('http')
              ? article.image
              : `${origin}${article.image.startsWith('/') ? '' : '/'}${article.image}`;
            seo.ogImage = absImg;
            const nextLd = [...enrichedLd];
            const idx = nextLd.findIndex((item) => item['@type'] === 'Article');
            if (idx >= 0) {
              nextLd[idx] = { ...nextLd[idx], image: absImg };
            }
            applySeo(nextLd);
          }
        })
        .catch(() => {
          // ignore
        });
    } else {
      applySeo(enrichedLd);
    }

    return () => {
      cancelled = true;
    };
  }, [route, lang, overrideNoIndex]);
}
