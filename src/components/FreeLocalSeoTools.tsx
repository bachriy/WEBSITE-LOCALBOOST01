import { useState, useEffect } from 'react';
import { Copy, Check, Wrench } from 'lucide-react';
import type { Lang } from '../types/site';
import { RealQrCode } from './RealQrCode';

interface FreeLocalSeoToolsProps {
  lang: Lang;
  initialToolId?: string;
  embedded?: boolean;
}

export const SEO_TOOLS = [
  { id: 'checklist', title: { en: '1. Local SEO Checklist', fr: '1. Checklist SEO Local', es: '1. Checklist SEO Local' } },
  { id: 'gbp-audit', title: { en: '2. GBP Audit Checklist', fr: '2. Checklist Fiche Google', es: '2. Checklist Perfil Google' } },
  { id: 'keywords', title: { en: '3. Local Keyword Generator', fr: '3. Générateur Mots-Clés', es: '3. Generador Palabras Clave' } },
  { id: 'review-link', title: { en: '4. Google Review Link', fr: '4. Lien Avis Google + QR', es: '4. Enlace Reseña Google + QR' } },
  { id: 'description', title: { en: '5. Business Description', fr: '5. Générateur Description', es: '5. Generador Descripción' } },
  { id: 'score', title: { en: '6. Local SEO Score Calc', fr: '6. Calculateur Score SEO', es: '6. Calculadora Score SEO' } },
  { id: 'nap', title: { en: '7. NAP Consistency Check', fr: '7. Vérificateur NAP', es: '7. Verificador NAP' } },
  { id: 'schema', title: { en: '8. Local Schema Generator', fr: '8. Générateur Schema JSON-LD', es: '8. Generador Schema JSON-LD' } },
];

const SEO_TOOL_IDS = new Set(SEO_TOOLS.map((t) => t.id));

const SEO_CHECKLIST_ITEMS = [
  'Claim and verify your Google Business Profile',
  'Match your primary category with the top 3 local competitors',
  'Ensure Name, Address, Phone (NAP) match your website footer',
  'Publish dedicated pages for each core service and city',
  'Add fresh real storefront & team photos monthly',
  'Collect authentic 5-star reviews weekly & reply to every review',
  'Embed LocalBusiness JSON-LD schema on your homepage',
  'Submit XML sitemap to Google Search Console',
];

const GBP_ITEMS = [
  'Complete business hours & holiday hours configured',
  'All services and products listed with clear descriptions',
  'Direct booking / appointment URL connected',
  'At least 5 pre-answered Q&A entries published',
  'Weekly Google Posts calendar scheduled',
  'Messaging & missed-call text back linked',
];

export function FreeLocalSeoTools({ lang, initialToolId, embedded = false }: FreeLocalSeoToolsProps) {
  const [activeTool, setActiveTool] = useState(
    initialToolId && SEO_TOOL_IDS.has(initialToolId) ? initialToolId : 'checklist'
  );
  const [copied, setCopied] = useState('');

  useEffect(() => {
    if (initialToolId && SEO_TOOL_IDS.has(initialToolId)) {
      setActiveTool(initialToolId);
    }
  }, [initialToolId]);

  const [checkedSeo, setCheckedSeo] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('lb_seo_checklist') || '[]') as string[];
    } catch {
      return [];
    }
  });
  const [checkedGbp, setCheckedGbp] = useState<string[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem('lb_seo_checklist', JSON.stringify(checkedSeo));
    } catch {
      // ignore
    }
  }, [checkedSeo]);

  const [kwService, setKwService] = useState('Barber');
  const [kwCity, setKwCity] = useState('Austin');
  const generatedKeywords = [
    `${kwService} ${kwCity}`,
    `${kwService} near me ${kwCity}`,
    `best ${kwService} in ${kwCity}`,
    `affordable ${kwService} ${kwCity}`,
    `${kwService} open now ${kwCity}`,
    `${kwService} reviews ${kwCity}`,
    `book ${kwService} ${kwCity}`,
    `top rated ${kwService} downtown ${kwCity}`,
  ];

  const [placeId, setPlaceId] = useState('ChIJN1t_tDeuEmsRUsoyG83frY4');
  const reviewUrl = `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId.trim())}`;

  const [bizName, setBizName] = useState('Northside Studio');
  const [bizTrade, setBizTrade] = useState('barbershop and grooming studio');
  const [bizArea, setBizArea] = useState('downtown Austin');
  const [bizStrength, setBizStrength] = useState('precision cuts, beard care, and easy online booking');
  const generatedDesc = `${bizName} is a dedicated ${bizTrade} serving ${bizArea}. Known for ${bizStrength}, our team welcomes local residents and first-time visitors with transparent pricing and dependable scheduling. Call or book online to reserve your next visit.`;

  const [scores, setScores] = useState({ nap: 80, reviews: 65, photos: 70, posts: 50, website: 75 });
  const overallScore = Math.round(
    (scores.nap + scores.reviews + scores.photos + scores.posts + scores.website) / 5
  );

  const [napBase, setNapBase] = useState({ name: 'Northside Studio', address: '412 Congress Ave', phone: '+1 (512) 555-0192' });
  const [napDir, setNapDir] = useState({ name: 'Northside Studio', address: '412 Congress Ave', phone: '+1 (512) 555-0192' });
  const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');
  const napMatches = {
    name: norm(napBase.name) === norm(napDir.name),
    address: norm(napBase.address) === norm(napDir.address),
    phone: norm(napBase.phone).replace(/[^0-9+]/g, '') === norm(napDir.phone).replace(/[^0-9+]/g, ''),
  };

  const [schemaSite, setSchemaSite] = useState('https://example.com');
  const schemaJson = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: napBase.name,
      url: schemaSite,
      telephone: napBase.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: napBase.address,
        addressLocality: kwCity,
      },
    },
    null,
    2
  );

  const copyText = (text: string, key: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied(''), 1800);
  };

  const toggleItem = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  return (
    <div className="space-y-6">
      {embedded && (
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#0E7A6E] inline-flex items-center gap-1.5">
            <Wrench className="h-3.5 w-3.5" />
            <span>
              {lang === 'fr'
                ? 'Boîte à outils SEO gratuite · 8 outils interactifs'
                : lang === 'es'
                ? 'Caja de herramientas gratuita · 8 herramientas'
                : '8 Free Client-Side SEO Tools'}
            </span>
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14213D]">
            {lang === 'fr'
              ? 'Outils SEO locaux gratuits'
              : lang === 'es'
              ? 'Herramientas SEO locales gratuitas'
              : 'Free Local SEO Tools'}
          </h2>
          <p className="mt-2 text-sm text-[#475569]">
            {lang === 'fr'
              ? 'Ces 8 outils fonctionnent instantanément dans votre navigateur sans API externe.'
              : lang === 'es'
              ? 'Estas 8 herramientas funcionan en tu navegador sin necesidad de API externa.'
              : 'All 8 modular tools run locally in your browser with zero external API keys required.'}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-1.5">
          {SEO_TOOLS.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => setActiveTool(tool.id)}
              className={`w-full rounded-xl px-4 py-3 text-left text-sm font-semibold border transition-colors ${
                activeTool === tool.id
                  ? 'bg-[#14213D] text-white border-[#14213D]'
                  : 'bg-white text-[#334155] border-[#E5EAF1] hover:border-[#16B8A6]'
              }`}
            >
              {tool.title[lang]}
            </button>
          ))}
        </div>

        <div className="lg:col-span-8 rounded-2xl border border-[#E5EAF1] bg-white p-6 sm:p-8 shadow-sm">
          {activeTool === 'checklist' && (
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E5EAF1]">
                <h3 className="font-display text-2xl font-bold text-[#14213D]">Local SEO Checklist</h3>
                <span className="font-mono-data text-sm font-bold text-[#0E7A6E]">
                  {checkedSeo.length}/{SEO_CHECKLIST_ITEMS.length}
                </span>
              </div>
              <div className="mt-4 divide-y divide-[#E5EAF1]">
                {SEO_CHECKLIST_ITEMS.map((item) => (
                  <label key={item} className="flex items-center gap-3 py-3 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checkedSeo.includes(item)}
                      onChange={() => toggleItem(checkedSeo, setCheckedSeo, item)}
                      className="h-4 w-4 accent-[#16B8A6]"
                    />
                    <span className={checkedSeo.includes(item) ? 'line-through text-[#64748B]' : 'text-[#202B3C]'}>
                      {item}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeTool === 'gbp-audit' && (
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E5EAF1]">
                <h3 className="font-display text-2xl font-bold text-[#14213D]">Google Business Profile Checklist</h3>
                <span className="font-mono-data text-sm font-bold text-[#0E7A6E]">
                  {Math.round((checkedGbp.length / GBP_ITEMS.length) * 100)}%
                </span>
              </div>
              <div className="mt-4 divide-y divide-[#E5EAF1]">
                {GBP_ITEMS.map((item) => (
                  <label key={item} className="flex items-center gap-3 py-3 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checkedGbp.includes(item)}
                      onChange={() => toggleItem(checkedGbp, setCheckedGbp, item)}
                      className="h-4 w-4 accent-[#16B8A6]"
                    />
                    <span className="text-[#202B3C]">{item}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeTool === 'keywords' && (
            <div className="space-y-5">
              <h3 className="font-display text-2xl font-bold text-[#14213D]">Local Keyword Generator</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input value={kwService} onChange={(e) => setKwService(e.target.value)} placeholder="Service (e.g. Barber)" className="rounded-lg border border-[#E5EAF1] px-3.5 py-2.5 text-sm" />
                <input value={kwCity} onChange={(e) => setKwCity(e.target.value)} placeholder="City (e.g. Austin)" className="rounded-lg border border-[#E5EAF1] px-3.5 py-2.5 text-sm" />
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {generatedKeywords.map((kw) => (
                  <li key={kw} className="flex items-center justify-between rounded-lg bg-[#F7F9FC] border border-[#E5EAF1] px-3.5 py-2 text-xs font-medium text-[#14213D]">
                    <span>{kw}</span>
                    <button type="button" onClick={() => copyText(kw, kw)} className="text-[#64748B] hover:text-[#0E7A6E]">
                      {copied === kw ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTool === 'review-link' && (
            <div className="space-y-5">
              <h3 className="font-display text-2xl font-bold text-[#14213D]">Google Review Link Generator</h3>
              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1.5">Google Place ID</label>
                <input
                  value={placeId}
                  onChange={(e) => setPlaceId(e.target.value)}
                  className="w-full rounded-lg border border-[#E5EAF1] px-3.5 py-2.5 text-sm font-mono-data"
                />
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-[#F7F9FC] border border-[#E5EAF1] p-3 text-xs font-mono-data break-all">
                <span className="flex-1">{reviewUrl}</span>
                <button type="button" onClick={() => copyText(reviewUrl, 'rev')} className="shrink-0 text-[#0E7A6E] font-semibold inline-flex items-center gap-1">
                  {copied === 'rev' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  Copy
                </button>
              </div>
              <div className="pt-2">
                <RealQrCode value={reviewUrl} size={156} />
              </div>
            </div>
          )}

          {activeTool === 'description' && (
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-[#14213D]">Business Description Generator</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input value={bizName} onChange={(e) => setBizName(e.target.value)} placeholder="Business name" className="rounded-lg border border-[#E5EAF1] px-3.5 py-2 text-sm" />
                <input value={bizArea} onChange={(e) => setBizArea(e.target.value)} placeholder="Neighborhood / City" className="rounded-lg border border-[#E5EAF1] px-3.5 py-2 text-sm" />
              </div>
              <input value={bizTrade} onChange={(e) => setBizTrade(e.target.value)} placeholder="Trade / Category" className="w-full rounded-lg border border-[#E5EAF1] px-3.5 py-2 text-sm" />
              <input value={bizStrength} onChange={(e) => setBizStrength(e.target.value)} placeholder="Key strengths" className="w-full rounded-lg border border-[#E5EAF1] px-3.5 py-2 text-sm" />
              <div className="rounded-xl bg-[#F7F9FC] border border-[#E5EAF1] p-4 text-sm leading-relaxed text-[#202B3C]">
                {generatedDesc}
              </div>
              <button type="button" onClick={() => copyText(generatedDesc, 'desc')} className="inline-flex items-center gap-2 rounded-lg bg-[#14213D] px-4 py-2 text-xs font-semibold text-white">
                {copied === 'desc' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied === 'desc' ? 'Copied' : 'Copy Description'}</span>
              </button>
            </div>
          )}

          {activeTool === 'score' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-[#E5EAF1] pb-4">
                <h3 className="font-display text-2xl font-bold text-[#14213D]">Local SEO Score Calculator</h3>
                <span className="font-display text-3xl font-extrabold text-[#0E7A6E] tabular-nums">{overallScore}/100</span>
              </div>
              {(Object.keys(scores) as Array<keyof typeof scores>).map((k) => (
                <div key={k}>
                  <div className="flex justify-between text-xs font-semibold mb-1.5 uppercase text-[#475569]">
                    <span>{k}</span>
                    <span className="font-mono-data">{scores[k]}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={scores[k]}
                    onChange={(e) => setScores((p) => ({ ...p, [k]: Number(e.target.value) }))}
                    className="lb-slider w-full"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTool === 'nap' && (
            <div className="space-y-5">
              <h3 className="font-display text-2xl font-bold text-[#14213D]">NAP Consistency Checker</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-2.5">
                  <p className="font-semibold text-[#14213D]">Primary Website Record</p>
                  <input value={napBase.name} onChange={(e) => setNapBase((p) => ({ ...p, name: e.target.value }))} className="w-full rounded-lg border border-[#E5EAF1] px-3 py-2 text-sm" />
                  <input value={napBase.address} onChange={(e) => setNapBase((p) => ({ ...p, address: e.target.value }))} className="w-full rounded-lg border border-[#E5EAF1] px-3 py-2 text-sm" />
                  <input value={napBase.phone} onChange={(e) => setNapBase((p) => ({ ...p, phone: e.target.value }))} className="w-full rounded-lg border border-[#E5EAF1] px-3 py-2 text-sm" />
                </div>
                <div className="space-y-2.5">
                  <p className="font-semibold text-[#14213D]">Directory Listing Record</p>
                  <input value={napDir.name} onChange={(e) => setNapDir((p) => ({ ...p, name: e.target.value }))} className="w-full rounded-lg border border-[#E5EAF1] px-3 py-2 text-sm" />
                  <input value={napDir.address} onChange={(e) => setNapDir((p) => ({ ...p, address: e.target.value }))} className="w-full rounded-lg border border-[#E5EAF1] px-3 py-2 text-sm" />
                  <input value={napDir.phone} onChange={(e) => setNapDir((p) => ({ ...p, phone: e.target.value }))} className="w-full rounded-lg border border-[#E5EAF1] px-3 py-2 text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs font-semibold">
                {(['name', 'address', 'phone'] as const).map((field) => (
                  <div
                    key={field}
                    className={`rounded-lg p-3 border text-center uppercase ${
                      napMatches[field] ? 'bg-[#F0FDFA] border-[#16B8A6]/40 text-[#0E7A6E]' : 'bg-rose-50 border-rose-200 text-rose-700'
                    }`}
                  >
                    {field}: {napMatches[field] ? 'Match' : 'Mismatch'}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTool === 'schema' && (
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-[#14213D]">LocalBusiness Schema (JSON-LD)</h3>
              <input value={schemaSite} onChange={(e) => setSchemaSite(e.target.value)} placeholder="https://example.com" className="w-full rounded-lg border border-[#E5EAF1] px-3.5 py-2 text-sm" />
              <pre className="rounded-xl bg-[#0B1426] text-slate-200 p-4 text-xs font-mono-data overflow-x-auto leading-relaxed">
                {schemaJson}
              </pre>
              <button type="button" onClick={() => copyText(schemaJson, 'schema')} className="inline-flex items-center gap-2 rounded-lg bg-[#14213D] px-4 py-2 text-xs font-semibold text-white">
                {copied === 'schema' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied === 'schema' ? 'Copied JSON-LD' : 'Copy JSON-LD'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
