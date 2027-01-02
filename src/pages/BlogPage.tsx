import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock, Search } from 'lucide-react';
import type { Lang, RouteState } from '../types/site';
import { BLOG_ARTICLES, type BlogArticle } from '../data/blogArticles';
import { t } from '../data/translations';
import { SectionBackdrop, SectionOrnament } from '../components/SectionMotion';

interface BlogPageProps {
  lang: Lang;
  initialSlug?: string;
  onNavigate?: (r: RouteState) => void;
}

function getRelatedService(article: BlogArticle): {
  route: RouteState;
  label: { en: string; fr: string; es: string };
} {
  const cat = article.category.en.toLowerCase();
  const slug = article.slug.toLowerCase();
  if (cat.includes('signature') || slug.includes('email-signature')) {
    return {
      route: { page: 'tools', toolId: 'email-signature' },
      label: { en: 'Free Email Signature Studio', fr: 'Studio Signatures E-mail gratuit', es: 'Estudio de Firmas gratis' },
    };
  }
  if (cat.includes('qr') || slug.includes('qr-code')) {
    return {
      route: { page: 'service', serviceId: 'qr-codes' },
      label: { en: 'Dynamic QR Codes', fr: 'Codes QR dynamiques', es: 'Códigos QR dinámicos' },
    };
  }
  if (cat.includes('vcard') || slug.includes('vcard')) {
    return {
      route: { page: 'service', serviceId: 'vcard' },
      label: { en: 'Digital vCards', fr: 'Cartes vCard digitales', es: 'vCards digitales' },
    };
  }
  if (slug.includes('card-scanner')) {
    return {
      route: { page: 'service', serviceId: 'card-scanner' },
      label: { en: 'Business Card Scanner', fr: 'Scanner de cartes', es: 'Escáner de tarjetas' },
    };
  }
  if (cat.includes('web sites') || cat.includes('website')) {
    return {
      route: { page: 'service', serviceId: 'websites' },
      label: { en: 'WEB SITES', fr: 'WEB SITES', es: 'WEB SITES' },
    };
  }
  if (cat.includes('voice') || cat.includes('call')) {
    return {
      route: { page: 'service', serviceId: 'ai-communication' },
      label: { en: 'AI Voice & Missed-Call SMS', fr: 'IA Vocale & SMS appel manqué', es: 'IA de Voz y SMS llamada perdida' },
    };
  }
  if (cat.includes('customer') || cat.includes('crm')) {
    return {
      route: { page: 'service', serviceId: 'crm' },
      label: { en: 'CRM & TOOLS', fr: 'CRM & TOOLS', es: 'CRM & TOOLS' },
    };
  }
  return {
    route: { page: 'service', serviceId: 'local-seo-gmb' },
    label: { en: 'Local SEO, Maps & Reviews', fr: 'SEO local, Maps & Avis', es: 'SEO local, Maps y Reseñas' },
  };
}

export function BlogPage({ lang, initialSlug, onNavigate }: BlogPageProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialSlug || null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    setSelectedSlug(initialSlug || null);
  }, [initialSlug]);

  const openArticle = (slug: string | null) => {
    setSelectedSlug(slug);
    if (onNavigate) {
      onNavigate(slug ? { page: 'blog', articleSlug: slug } : { page: 'blog' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateInternal = (route: RouteState) => {
    if (onNavigate) {
      onNavigate(route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const categories = Array.from(new Map(BLOG_ARTICLES.map((a) => [a.category.en, a.category])).values());

  const activeArticle = selectedSlug ? BLOG_ARTICLES.find((a) => a.slug === selectedSlug) : null;

  const filtered = BLOG_ARTICLES.filter((a) => {
    const matchCat = selectedCategory === 'all' || a.category.en === selectedCategory;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      t(a.title, lang).toLowerCase().includes(q) ||
      t(a.category, lang).toLowerCase().includes(q) ||
      t(a.excerpt, lang).toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (activeArticle) {
    const relatedService = getRelatedService(activeArticle);
    const relatedArticles = BLOG_ARTICLES.filter((a) => a.slug !== activeArticle.slug)
      .sort((a, b) => {
        const aSame = a.category.en === activeArticle.category.en ? 1 : 0;
        const bSame = b.category.en === activeArticle.category.en ? 1 : 0;
        return bSame - aSame;
      })
      .slice(0, 3);

    return (
      <article className="bg-[#F7F9FC] dark:bg-black text-[#202B3C] dark:text-slate-100 py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <nav
            aria-label={lang === 'fr' ? 'Fil d’Ariane' : lang === 'es' ? 'Ruta de navegación' : 'Breadcrumb'}
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-slate-400"
          >
            <button
              type="button"
              onClick={() => navigateInternal({ page: 'home' })}
              className="hover:text-[#0E7A6E] dark:hover:text-[#2DD4BF] transition-colors"
            >
              {lang === 'fr' ? 'Accueil' : lang === 'es' ? 'Inicio' : 'Home'}
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => openArticle(null)}
              className="hover:text-[#0E7A6E] dark:hover:text-[#2DD4BF] transition-colors"
            >
              Blog
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#14213D] dark:text-slate-200 font-medium truncate max-w-[260px]">
              {t(activeArticle.category, lang)}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => openArticle(null)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:text-[#0E7A6E] dark:hover:text-[#2DD4BF] mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{lang === 'fr' ? 'Retour aux articles' : lang === 'es' ? 'Volver al blog' : 'Back to all guides'}</span>
          </button>

          <header>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64748B] dark:text-slate-400">
              <span className="font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
                {t(activeArticle.category, lang)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <time dateTime={activeArticle.date}>{activeArticle.date}</time>
              </span>
              {activeArticle.dateModified && activeArticle.dateModified !== activeArticle.date && (
                <span className="inline-flex items-center gap-1">
                  <span>{lang === 'fr' ? 'Mis à jour :' : lang === 'es' ? 'Actualizado:' : 'Updated:'}</span>
                  <time dateTime={activeArticle.dateModified}>{activeArticle.dateModified}</time>
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activeArticle.readTime}</span>
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white leading-[1.15]">
              {t(activeArticle.title, lang)}
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#475569] dark:text-slate-300">
              {t(activeArticle.excerpt, lang)}
            </p>
          </header>

          <figure className="mt-6 overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D]">
            <img
              src={activeArticle.image}
              alt={activeArticle.imageAlt ? t(activeArticle.imageAlt, lang) : t(activeArticle.title, lang)}
              referrerPolicy="no-referrer"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full aspect-[16/9] object-cover"
            />
          </figure>

          {activeArticle.toc.length > 0 && (
            <nav
              aria-label={lang === 'fr' ? 'Sommaire de l’article' : lang === 'es' ? 'Índice del artículo' : 'Article table of contents'}
              className="mt-8 rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-5"
            >
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14213D] dark:text-white mb-2.5">
                <BookOpen className="h-3.5 w-3.5 text-[#16B8A6]" aria-hidden="true" />
                <span>{lang === 'fr' ? 'Sommaire' : lang === 'es' ? 'Contenido' : 'Table of contents'}</span>
              </p>
              <ul className="space-y-1.5 text-sm text-[#475569] dark:text-slate-300">
                {activeArticle.toc.map((item, idx) => (
                  <li key={item.en}>
                    <a
                      href={`#section-${idx + 1}`}
                      className="hover:text-[#0E7A6E] dark:hover:text-[#2DD4BF] hover:underline transition-colors"
                    >
                      {t(item, lang)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="mt-8 space-y-8 text-base leading-relaxed text-[#334155] dark:text-slate-200">
            {activeArticle.body.map((para, idx) => {
              const heading = activeArticle.toc[idx];
              return (
                <section key={idx} id={`section-${idx + 1}`} className="scroll-mt-24">
                  {heading && (
                    <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#14213D] dark:text-white mb-3">
                      {t(heading, lang)}
                    </h2>
                  )}
                  <p>{t(para, lang)}</p>
                </section>
              );
            })}
          </div>

          {/* Internal Linking Callout — On-Page SEO & Conversion */}
          <aside className="mt-12 rounded-2xl border border-[#16B8A6]/35 bg-white dark:bg-[#0B0F16] p-6 sm:p-7">
            <h2 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
              {lang === 'fr'
                ? 'Passer de la théorie à l’action avec LocalBoost'
                : lang === 'es'
                ? 'Pasa de la guía a la acción con LocalBoost'
                : 'Put this guide into practice with LocalBoost'}
            </h2>
            <p className="mt-1.5 text-sm text-[#475569] dark:text-slate-300">
              {lang === 'fr'
                ? 'Explorez le service correspondant, comparez nos formules ou testez nos outils SEO gratuits.'
                : lang === 'es'
                ? 'Explora el servicio relacionado, compara planes o prueba nuestras herramientas SEO gratuitas.'
                : 'Explore the related service, compare transparent packages, or launch our free local SEO tools.'}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigateInternal(relatedService.route)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
              >
                <span>{t(relatedService.label, lang)}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => navigateInternal({ page: 'tools' })}
                className="rounded-lg border border-[#CBD5E1] dark:border-[#2F3848] px-4 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] transition-colors"
              >
                {lang === 'fr' ? 'Outils gratuits' : lang === 'es' ? 'Herramientas gratis' : 'Free Tools'}
              </button>
              <button
                type="button"
                onClick={() => navigateInternal({ page: 'pricing' })}
                className="rounded-lg border border-[#CBD5E1] dark:border-[#2F3848] px-4 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] transition-colors"
              >
                {lang === 'fr' ? 'Voir les tarifs' : lang === 'es' ? 'Ver precios' : 'View Pricing'}
              </button>
            </div>
          </aside>

          {/* Related Articles — Internal Linking Cluster */}
          {relatedArticles.length > 0 && (
            <section className="mt-12 pt-8 border-t border-[#E5EAF1] dark:border-[#1D232D]">
              <h2 className="font-display text-xl font-bold text-[#14213D] dark:text-white mb-5">
                {lang === 'fr' ? 'Articles recommandés' : lang === 'es' ? 'Artículos recomendados' : 'Related local growth guides'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedArticles.map((rel) => (
                  <button
                    key={rel.slug}
                    type="button"
                    onClick={() => openArticle(rel.slug)}
                    className="group text-left rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-4 hover:border-[#16B8A6]/60 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
                        {t(rel.category, lang)}
                      </p>
                      <h3 className="mt-1.5 font-display text-sm font-bold text-[#14213D] dark:text-white group-hover:text-[#0E7A6E] dark:group-hover:text-[#2DD4BF] leading-snug">
                        {t(rel.title, lang)}
                      </h3>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
                      <span>{rel.readTime}</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    );
  }

  return (
    <div className="bg-[#F7F9FC] dark:bg-black text-[#202B3C] dark:text-slate-100">
      <section className="relative overflow-hidden bg-[#0B1426] text-white py-14 sm:py-16 border-b border-white/10">
        <SectionBackdrop variant="dark" withBeams />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <SectionOrnament visible dark />
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-balance">
            {lang === 'fr' ? (
              <>
                Guides pratiques de{' '}
                <span className="bg-gradient-to-r from-[#2DD4BF] via-[#618EFF] to-[#2DD4BF] bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow">
                  croissance locale
                </span>
              </>
            ) : lang === 'es' ? (
              <>
                Guías prácticas de{' '}
                <span className="bg-gradient-to-r from-[#2DD4BF] via-[#618EFF] to-[#2DD4BF] bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow">
                  crecimiento local
                </span>
              </>
            ) : (
              <>
                Practical{' '}
                <span className="bg-gradient-to-r from-[#2DD4BF] via-[#618EFF] to-[#2DD4BF] bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow">
                  local growth guides
                </span>
              </>
            )}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            {lang === 'fr'
              ? `${BLOG_ARTICLES.length} articles pratiques pour gagner du temps, ne plus manquer d’appels, offrir un accueil à la voix naturelle et attirer plus de clients locaux.`
              : lang === 'es'
                ? `${BLOG_ARTICLES.length} artículos prácticos para ahorrar tiempo, no perder llamadas, ofrecer una voz natural y captar más clientes locales.`
                : `${BLOG_ARTICLES.length} practical guides to save time, never miss a call, greet customers with a natural voice, and win more local business.`}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
          {/* Editorial Sticky Left Sidebar */}
          <aside className="lg:sticky lg:top-24 space-y-6">
            {/* Search Input */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B] dark:text-slate-400" aria-hidden="true" />
              <input
                type="search"
                aria-label={lang === 'fr' ? 'Rechercher un guide' : lang === 'es' ? 'Buscar guía' : 'Search guides'}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={lang === 'fr' ? 'Rechercher un guide...' : lang === 'es' ? 'Buscar guía...' : 'Search guides...'}
                className="w-full rounded-xl border border-[#E5EAF1] dark:border-[#1f2735] bg-white dark:bg-[#0B0F16] pl-10 pr-4 py-2.5 text-sm text-[#0B1426] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-slate-500 focus:border-[#16B8A6] focus:outline-none transition-colors"
              />
            </div>

            {/* Category Navigation Card */}
            <nav
              aria-label={lang === 'fr' ? 'Catégories du blog' : lang === 'es' ? 'Categorías del blog' : 'Blog categories'}
              className="rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-white dark:bg-[#0B0F16] p-4"
            >
              <div className="flex items-center justify-between px-2.5 pb-3 border-b border-[#E5EAF1] dark:border-white/10">
                <p className="text-xs font-bold text-[#0B1426] dark:text-white">
                  {lang === 'fr' ? 'Catégories' : lang === 'es' ? 'Categorías' : 'Categories'}
                </p>
                {(selectedCategory !== 'all' || search.trim() !== '') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearch('');
                    }}
                    className="text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline whitespace-nowrap"
                  >
                    {lang === 'fr' ? 'Réinitialiser' : lang === 'es' ? 'Limpiar' : 'Reset'}
                  </button>
                )}
              </div>

              <ul className="mt-2.5 space-y-0.5 max-h-[340px] lg:max-h-none overflow-y-auto pr-0.5">
                <li>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('all')}
                    className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors ${
                      selectedCategory === 'all'
                        ? 'bg-[#16B8A6]/12 dark:bg-[#16B8A6]/18 text-[#0E7A6E] dark:text-[#2DD4BF] font-semibold'
                        : 'text-[#475569] dark:text-slate-300 hover:bg-[#F1F5F9] dark:hover:bg-white/5 hover:text-[#0B1426] dark:hover:text-white'
                    }`}
                  >
                    <span className="truncate">
                      {lang === 'fr' ? 'Tous les guides' : lang === 'es' ? 'Todas las guías' : 'All guides'}
                    </span>
                    <span className="font-mono-data text-[11px] tabular-nums opacity-80 shrink-0">
                      {BLOG_ARTICLES.length}
                    </span>
                  </button>
                </li>
                {categories.map((cat) => {
                  const count = BLOG_ARTICLES.filter((a) => a.category.en === cat.en).length;
                  const active = selectedCategory === cat.en;
                  return (
                    <li key={cat.en}>
                      <button
                        type="button"
                        onClick={() => setSelectedCategory(cat.en)}
                        className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors ${
                          active
                            ? 'bg-[#16B8A6]/12 dark:bg-[#16B8A6]/18 text-[#0E7A6E] dark:text-[#2DD4BF] font-semibold'
                            : 'text-[#475569] dark:text-slate-300 hover:bg-[#F1F5F9] dark:hover:bg-white/5 hover:text-[#0B1426] dark:hover:text-white'
                        }`}
                      >
                        <span className="truncate">{t(cat, lang)}</span>
                        <span className="font-mono-data text-[11px] tabular-nums opacity-80 shrink-0">
                          {count}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Quiet Editorial CTA in Sidebar */}
            <div className="hidden lg:block rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-white dark:bg-[#0B0F16] p-5 space-y-3">
              <p className="font-display text-sm font-bold text-[#0B1426] dark:text-white leading-snug">
                {lang === 'fr'
                  ? 'Prêt à passer à l’action ?'
                  : lang === 'es'
                    ? '¿Listo para aplicarlo?'
                    : 'Ready to put these guides to work?'}
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                {lang === 'fr'
                  ? 'Découvrez nos tarifs SEO local, sites web, CRM PRO et outils gratuits.'
                  : lang === 'es'
                    ? 'Consulta nuestros precios de SEO local, webs, CRM PRO y herramientas gratis.'
                    : 'Compare pricing for Local SEO, Websites, PRO CRM, and free tools.'}
              </p>
              <button
                type="button"
                onClick={() => navigateInternal({ page: 'pricing' })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
              >
                <span>{lang === 'fr' ? 'Voir les tarifs' : lang === 'es' ? 'Ver precios' : 'View pricing'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </aside>

          {/* Main Article Feed */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#E5EAF1] dark:border-white/10">
              <p className="text-sm font-semibold text-[#0B1426] dark:text-white">
                {selectedCategory === 'all'
                  ? lang === 'fr'
                    ? 'Tous les articles'
                    : lang === 'es'
                      ? 'Todos los artículos'
                      : 'All guides'
                  : t(
                      categories.find((c) => c.en === selectedCategory) ?? {
                        en: selectedCategory,
                        fr: selectedCategory,
                        es: selectedCategory,
                      },
                      lang
                    )}
                <span className="ml-2 font-mono-data text-xs font-normal text-[#64748B] dark:text-slate-400 tabular-nums">
                  · {filtered.length}{' '}
                  {filtered.length === 1
                    ? lang === 'fr' ? 'guide' : lang === 'es' ? 'guía' : 'guide'
                    : lang === 'fr' ? 'guides' : lang === 'es' ? 'guías' : 'guides'}
                </span>
              </p>
              {search.trim() !== '' && (
                <p className="text-xs text-[#64748B] dark:text-slate-400">
                  {lang === 'fr'
                    ? `Recherche : « ${search.trim()} »`
                    : lang === 'es'
                      ? `Búsqueda: «${search.trim()}»`
                      : `Filtered by “${search.trim()}”`}
                </p>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-white dark:bg-[#0B0F16] px-6 py-16 text-center">
                <p className="text-sm font-medium text-[#0B1426] dark:text-white">
                  {lang === 'fr'
                    ? 'Aucun article ne correspond à votre recherche.'
                    : lang === 'es'
                      ? 'Ningún artículo coincide con tu búsqueda.'
                      : 'No articles match your search.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearch('');
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
                >
                  <span>
                    {lang === 'fr' ? 'Afficher tous les articles' : lang === 'es' ? 'Ver todos los artículos' : 'Show all guides'}
                  </span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filtered.map((article, idx) => (
                  <button
                    key={article.slug}
                    type="button"
                    style={{ animationDelay: `${Math.min(idx, 6) * 55}ms` }}
                    onClick={() => openArticle(article.slug)}
                    className="group relative text-left rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] overflow-hidden hover:border-[#16B8A6]/60 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(20,33,61,0.10)] dark:hover:shadow-[0_18px_42px_rgba(0,0,0,0.55)] transition-all duration-200 flex flex-col justify-between lb-depth-emerge"
                  >
                    <div>
                      <div className="relative overflow-hidden aspect-[16/9] bg-[#14213D]">
                        <img
                          src={article.image}
                          alt={article.imageAlt ? t(article.imageAlt, lang) : t(article.title, lang)}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-6">
                        <p className="text-xs text-[#64748B] dark:text-slate-400">
                          <span className="font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
                            {t(article.category, lang)}
                          </span>
                          {' · '}
                          <time dateTime={article.date}>{article.date}</time>
                          {' · '}
                          {article.readTime}
                        </p>
                        <h2 className="mt-2 font-display text-lg font-bold text-[#14213D] dark:text-white group-hover:text-[#0E7A6E] dark:group-hover:text-[#2DD4BF] transition-colors leading-snug">
                          {t(article.title, lang)}
                        </h2>
                        <p className="mt-2 text-sm text-[#475569] dark:text-slate-300 leading-relaxed line-clamp-3">
                          {t(article.excerpt, lang)}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 group-hover:text-[#0E7A6E] dark:group-hover:text-[#2DD4BF] transition-colors">
                      <span>{lang === 'fr' ? 'Lire l’article' : lang === 'es' ? 'Leer artículo' : 'Read guide'}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
