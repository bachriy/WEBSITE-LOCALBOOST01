import { useState } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import type { Lang } from '../types/site';
import { BLOG_ARTICLES } from '../data/contentData';
import { t } from '../data/translations';
import { SectionBackdrop, SectionOrnament } from '../components/SectionMotion';

interface BlogPageProps {
  lang: Lang;
  initialSlug?: string;
}

export function BlogPage({ lang, initialSlug }: BlogPageProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialSlug || null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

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
    return (
      <article className="bg-[#F7F9FC] text-[#202B3C] py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <button
            type="button"
            onClick={() => setSelectedSlug(null)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14213D] hover:text-[#0E7A6E] mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{lang === 'fr' ? 'Retour aux articles' : lang === 'es' ? 'Volver al blog' : 'Back to all guides'}</span>
          </button>

          <p className="text-xs text-[#64748B]">
            {t(activeArticle.category, lang)} · {activeArticle.date} · {activeArticle.readTime}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D]">
            {t(activeArticle.title, lang)}
          </h1>

          <div className="mt-6 overflow-hidden rounded-2xl border border-[#E5EAF1]">
            <img
              src={activeArticle.image}
              alt={t(activeArticle.title, lang)}
              referrerPolicy="no-referrer"
              className="w-full aspect-[16/9] object-cover"
            />
          </div>

          <div className="mt-8 rounded-xl border border-[#E5EAF1] bg-white p-5">
            <p className="text-xs font-bold text-[#14213D] mb-2">
              {lang === 'fr' ? 'Sommaire' : lang === 'es' ? 'Contenido' : 'Table of contents'}
            </p>
            <ul className="space-y-1.5 text-sm text-[#475569]">
              {activeArticle.toc.map((item) => (
                <li key={item.en}>{t(item, lang)}</li>
              ))}
            </ul>
          </div>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-[#334155]">
            {activeArticle.body.map((para, idx) => (
              <p key={idx}>{t(para, lang)}</p>
            ))}
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="bg-[#F7F9FC] text-[#202B3C]">
      <section className="relative overflow-hidden bg-[#0B1426] text-white py-16 border-b border-white/10">
        <SectionBackdrop variant="dark" withBeams />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <SectionOrnament
              visible
              dark
              kicker={
                lang === 'fr'
                  ? 'Ressources & Blog'
                  : lang === 'es'
                  ? 'Recursos y Blog'
                  : 'Blog & SEO Resources'
              }
            />
            <h1 className="font-display text-4xl font-extrabold tracking-tight lb-headline-enter-right">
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
            <p className="mt-2 text-sm text-slate-300 max-w-2xl animate-fade-up">
              {lang === 'fr'
                ? `${BLOG_ARTICLES.length} articles pratiques pour gagner du temps, ne plus manquer d’appels, offrir un accueil à la voix naturelle et attirer plus de clients locaux.`
                : lang === 'es'
                  ? `${BLOG_ARTICLES.length} artículos prácticos para ahorrar tiempo, no perder llamadas, ofrecer una voz natural y captar más clientes locales.`
                  : `${BLOG_ARTICLES.length} practical guides to save time, never miss a call, greet customers with a natural voice, and win more local business.`}
            </p>
          </div>
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === 'fr' ? 'Rechercher un guide...' : lang === 'es' ? 'Buscar guía...' : 'Search guides...'}
              className="w-full rounded-lg border border-white/15 bg-white/10 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#16B8A6] focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-wrap items-center gap-4 border-b border-[#E5EAF1]">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'border-[#16B8A6] text-[#0E7A6E]'
                : 'border-transparent text-[#64748B] hover:text-[#14213D]'
            }`}
          >
            {lang === 'fr' ? `Tous (${BLOG_ARTICLES.length})` : lang === 'es' ? `Todos (${BLOG_ARTICLES.length})` : `All (${BLOG_ARTICLES.length})`}
          </button>
          {categories.map((cat) => {
            const count = BLOG_ARTICLES.filter((a) => a.category.en === cat.en).length;
            const active = selectedCategory === cat.en;
            return (
              <button
                key={cat.en}
                type="button"
                onClick={() => setSelectedCategory(cat.en)}
                className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#16B8A6] text-[#0E7A6E]'
                    : 'border-transparent text-[#64748B] hover:text-[#14213D]'
                }`}
              >
                {t(cat, lang)} ({count})
              </button>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-12">
        {filtered.length === 0 ? (
          <p className="text-center text-sm text-[#64748B] py-12">
            {lang === 'fr'
              ? 'Aucun article ne correspond à votre recherche.'
              : lang === 'es'
                ? 'Ningún artículo coincide con tu búsqueda.'
                : 'No articles match your search.'}
          </p>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            style={{ perspective: '1400px' }}
          >
            {filtered.map((article, idx) => (
              <button
                key={article.slug}
                type="button"
                style={{ animationDelay: `${Math.min(idx, 8) * 75}ms` }}
                onClick={() => {
                  setSelectedSlug(article.slug);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group relative text-left rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] overflow-hidden hover:border-[#16B8A6]/60 hover:-translate-y-1.5 hover:shadow-[0_20px_48px_rgba(20,33,61,0.12)] dark:hover:shadow-[0_20px_48px_rgba(0,0,0,0.65)] transition-all duration-300 flex flex-col justify-between lb-depth-emerge"
              >
                <div>
                  <div className="relative overflow-hidden aspect-[16/9] bg-[#14213D]">
                    <img
                      src={article.image}
                      alt={t(article.title, lang)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-[#64748B]">
                      {t(article.category, lang)} · {article.date} · {article.readTime}
                    </p>
                    <h2 className="mt-2 font-display text-lg font-bold text-[#14213D] group-hover:text-[#0E7A6E] transition-colors leading-snug">
                      {t(article.title, lang)}
                    </h2>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">{t(article.excerpt, lang)}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#14213D]">
                  <span>{lang === 'fr' ? 'Lire l’article' : lang === 'es' ? 'Leer artículo' : 'Read guide'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
