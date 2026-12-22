import { useState, useRef } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  PhoneMissed,
  MessageSquare,
  Mic,
  BarChart3,
  ScanLine,
  ArrowLeft,
} from 'lucide-react';
import type { Lang, RouteState, ServiceId } from '../types/site';
import { getServiceById, SERVICES_DATA } from '../data/servicesData';
import { WEBSITE_PLANS } from '../data/contentData';
import { t } from '../data/translations';
import {
  GeoGridMockup,
  AuditScoreMockup,
  AiVisibilityMockup,
  ReviewSocialCardMockup,
  RoiCalculator,
} from '../components/InteractiveMockups';
import { DynamicQrStudio } from '../components/DynamicQrStudio';
import { VCardCreatorStudio, type VCardToQrPayload } from '../components/vcard/VCardCreatorStudio';

interface ServiceDetailPageProps {
  lang: Lang;
  serviceId: ServiceId;
  onNavigate: (r: RouteState) => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export function ServiceDetailPage({ lang, serviceId, onNavigate, onOpenAuth }: ServiceDetailPageProps) {
  const service = getServiceById(serviceId);
  const [seoFilter, setSeoFilter] = useState<'all' | 'visibility' | 'reviews'>('all');
  const [webBilling, setWebBilling] = useState<'monthly' | 'buyout'>('monthly');
  const [commTab, setCommTab] = useState<'voice' | 'tracking' | 'missed' | 'dms'>('voice');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Interactive CRM demo state
  const [crmLeads, setCrmLeads] = useState([
    { id: 1, name: 'Sarah Miller', source: 'Google Maps', service: 'HVAC Tune-Up', stage: 0 },
    { id: 2, name: 'David Brooks', source: 'Missed-Call SMS', service: 'Water Heater Repair', stage: 1 },
    { id: 3, name: 'Sofia Navarro', source: 'QR Stand', service: 'Home Cleaning', stage: 2 },
    { id: 4, name: 'Michael Reed', source: 'Website Form', service: 'Roof Inspection', stage: 3 },
  ]);

  // Interactive Card Scanner demo state
  const sampleCards = [
    {
      label: { en: 'Barber Supplier', fr: 'Fournisseur salon', es: 'Proveedor' },
      name: 'Ryan Carter',
      role: 'Regional Account Lead',
      company: 'Austin Grooming Supply',
      phone: '+1 (512) 555-0184',
      email: 'r.carter@austinsupply.example',
      city: 'Austin, TX',
      tag: 'Trade Show · Partner',
    },
    {
      label: { en: 'Local Architect', fr: 'Architecte local', es: 'Arquitecto local' },
      name: 'Elena Costa',
      role: 'Principal Designer',
      company: 'Costa Interior Studio',
      phone: '+1 (305) 555-0142',
      email: 'elena@costastudio.example',
      city: 'Miami, FL',
      tag: 'Referral · Networking',
    },
    {
      label: { en: 'Wellness Clinic', fr: 'Clinique bien-être', es: 'Clínica bienestar' },
      name: 'Daniel Brooks',
      role: 'Clinic Operations',
      company: 'Northside Care Group',
      phone: '+1 (312) 555-0196',
      email: 'dbrooks@northsidecare.example',
      city: 'Chicago, IL',
      tag: 'B2B Lead · Multi-site',
    },
  ];
  const [cardIdx, setCardIdx] = useState(0);
  const [cardSaved, setCardSaved] = useState(false);
  const [qrPrefill, setQrPrefill] = useState<{
    id: number;
    label: string;
    destination: string;
    preset: 'vcard' | 'url';
    color?: string;
  } | null>(null);
  const step3Ref = useRef<HTMLDivElement>(null);

  const handleVCardToQr = (payload: VCardToQrPayload) => {
    setQrPrefill({ id: Date.now(), ...payload });
    window.setTimeout(() => {
      step3Ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const stages = [
    { en: 'New Lead', fr: 'Nouveau', es: 'Nuevo' },
    { en: 'Contacted', fr: 'Contacté', es: 'Contactado' },
    { en: 'Booked', fr: 'Réservé', es: 'Reservado' },
    { en: 'Completed · Review Sent', fr: 'Terminé · Avis envoyé', es: 'Completado · Reseña' },
  ];

  const moveLead = (id: number) => {
    setCrmLeads((prev) =>
      prev.map((lead) => (lead.id === id ? { ...lead, stage: (lead.stage + 1) % 4 } : lead))
    );
  };

  const filteredFeatures =
    serviceId === 'local-seo-gmb' && seoFilter !== 'all'
      ? service.features.filter((f) => f.group === seoFilter)
      : service.features;

  const commPanels = {
    voice: {
      icon: Mic,
      title: { en: '3.1 — Voice AI Receptionist', fr: '3.1 — IA Vocale', es: '3.1 — IA de Voz' },
      transcript: [
        { who: lang === 'fr' ? 'Client' : lang === 'es' ? 'Cliente' : 'Caller', text: lang === 'fr' ? 'Bonjour, avez-vous une disponibilité demain matin pour une intervention ?' : lang === 'es' ? 'Hola, ¿tenéis cita mañana por la mañana?' : 'Hi, do you have an opening tomorrow morning?' },
        { who: lang === 'fr' ? 'Accueil Vocal IA' : lang === 'es' ? 'Recepción Voz IA' : 'AI Voice', text: lang === 'fr' ? 'Oui, 10h15 et 11h30 sont disponibles. Je note vos coordonnées et vous envoie un SMS de confirmation ?' : lang === 'es' ? 'Sí, hay hueco a las 10:15 y 11:30. ¿Tomo tus datos y te envío confirmación por SMS?' : 'Yes, 10:15 AM and 11:30 AM are open. Shall I take your details and send an SMS confirmation?' },
      ],
    },
    tracking: {
      icon: BarChart3,
      title: { en: '3.2 — Call Tracking & Attribution', fr: '3.2 — Suivi des appels', es: '3.2 — Seguimiento de llamadas' },
      transcript: [
        { who: 'Google Business', text: lang === 'fr' ? '42 appels attribués · 38 répondus · 4 rappelés par SMS (démo)' : lang === 'es' ? '42 llamadas atribuidas · 38 atendidas · 4 recuperadas por SMS (demo)' : '42 attributed calls · 38 answered · 4 SMS recovered (demo)' },
        { who: 'QR Stand & Web', text: lang === 'fr' ? '19 appels attribués · durée moyenne 2m 14s (démo)' : lang === 'es' ? '19 llamadas atribuidas · duración media 2m 14s (demo)' : '19 attributed calls · avg duration 2m 14s (demo)' },
      ],
    },
    missed: {
      icon: PhoneMissed,
      title: { en: '3.3 — Missed-Call Text Back', fr: '3.3 — Rappel SMS appel manqué', es: '3.3 — SMS llamada perdida' },
      transcript: [
        { who: 'System', text: lang === 'fr' ? 'Appel manqué détecté à 14:22 — SMS envoyé automatiquement sous 15 secondes.' : lang === 'es' ? 'Llamada perdida a las 14:22 — SMS enviado en 15 segundos.' : 'Missed call logged at 2:22 PM — polite SMS sent automatically in <15s.' },
        { who: 'SMS', text: lang === 'fr' ? 'Bonjour, nous sommes actuellement avec un client. Comment pouvons-nous vous aider ou réserver ?' : lang === 'es' ? 'Hola, ahora estamos con un cliente. ¿Cómo te ayudamos o reservamos tu cita?' : 'Hi! We are with a client right now. Reply here with what you need or tap to pick a time.' },
      ],
    },
    dms: {
      icon: MessageSquare,
      title: { en: '3.4 — Inbound SMS & Social DMs', fr: '3.4 — SMS entrants & DM sociaux', es: '3.4 — SMS entrantes y DMs sociales' },
      transcript: [
        { who: 'Instagram DM', text: lang === 'fr' ? 'Bonjour, quels sont vos tarifs pour un balayage ?' : lang === 'es' ? 'Hola, ¿cuál es el precio del servicio?' : 'Hey, what are your rates for a haircut + beard?' },
        { who: 'Unified Inbox', text: lang === 'fr' ? 'SMS, Instagram, Messenger et Webchat centralisés sur la même fiche client.' : lang === 'es' ? 'SMS, Instagram, Messenger y chat web unidos en un solo hilo.' : 'SMS, Instagram, Messenger & Webchat merged in one single customer thread.' },
      ],
    },
  };

  return (
    <div className="bg-[#F7F9FC] text-[#202B3C]">
      {/* SERVICE SWITCHER BAR */}
      <div className="bg-white border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => {
              onNavigate({ page: 'home' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#14213D] whitespace-nowrap shrink-0 mr-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'fr' ? 'Accueil' : lang === 'es' ? 'Inicio' : 'Home'}</span>
          </button>
          {SERVICES_DATA.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate({ page: 'service', serviceId: item.id });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                item.id === serviceId
                  ? 'bg-[#14213D] text-white'
                  : 'text-[#475569] hover:bg-[#F7F9FC] hover:text-[#14213D]'
              }`}
            >
              {t(item.navLabel, lang)}
            </button>
          ))}
        </div>
      </div>

      {/* HERO */}
      <section className="bg-[#0B1426] text-white">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-[#16B8A6]">{t(service.kicker, lang)}</p>
              <h1
                className="font-display font-extrabold tracking-tight leading-[1.08] text-white"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.35rem)' }}
              >
                {t(service.headline, lang)}
              </h1>
              <p className="text-base leading-relaxed text-slate-300 max-w-2xl">
                {t(service.subheadline, lang)}
              </p>

              <ul className="space-y-2 pt-2 text-sm text-slate-200">
                {service.benefits.map((b) => (
                  <li key={b.en} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
                    <span>{t(b, lang)}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-3">
                {serviceId === 'qr-codes' || serviceId === 'vcard' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        document.getElementById('service-studio')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-3 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
                    >
                      <span>
                        {lang === 'fr'
                          ? 'Ouvrir l’outil gratuit'
                          : lang === 'es'
                          ? 'Abrir herramienta gratis'
                          : 'Open Free Generator'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenAuth('signup')}
                      className="rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                    >
                      {lang === 'fr'
                        ? 'Sauvegarder gratuitement'
                        : lang === 'es'
                        ? 'Guardar gratis'
                        : 'Save Free in Account'}
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onOpenAuth('signup')}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-3 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
                    >
                      <span>{lang === 'fr' ? 'Commencer avec ce service' : lang === 'es' ? 'Empezar con este servicio' : 'Start Free Preview'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate({ page: 'pricing' });
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                    >
                      {lang === 'fr' ? 'Voir les tarifs' : lang === 'es' ? 'Ver precios' : 'See Pricing'}
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              {service.image ? (
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#14213D]">
                  <img
                    src={service.image}
                    alt={t(service.imageAlt, lang)}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-white/15 bg-[#14213D] p-6">
                  <p className="text-xs text-[#16B8A6] font-semibold">
                    {lang === 'fr' ? 'Aperçu du pipeline CRM (démo)' : lang === 'es' ? 'Vista previa del CRM (demo)' : 'CRM Pipeline Preview (demo)'}
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {crmLeads.map((l) => (
                      <div key={l.id} className="flex items-center justify-between rounded-lg bg-[#0B1426] px-3.5 py-2.5 text-xs">
                        <div>
                          <p className="font-semibold text-white">{l.name}</p>
                          <p className="text-slate-400">{l.source} · {l.service}</p>
                        </div>
                        <span className="text-[#16B8A6] font-medium">{stages[l.stage][lang]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {service.bannerHeadline ? (
            <div className="mt-12 pt-8 border-t border-white/10 max-w-3xl space-y-2.5">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug text-white">
                {t(service.bannerHeadline, lang)}
              </h2>
              {service.bannerSubline && (
                <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                  {t(service.bannerSubline, lang)}
                </p>
              )}
            </div>
          ) : (
            <div
              className={`mt-12 pt-8 border-t border-white/10 grid gap-6 ${
                service.metrics.length === 5
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
                  : 'grid-cols-2 md:grid-cols-4'
              }`}
            >
              {service.metrics.map((m) => (
                <div key={m.value} className="space-y-1.5">
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">{m.value}</p>
                  <p className="text-xs font-semibold text-[#16B8A6]">{t(m.label, lang)}</p>
                  {m.detail && (
                    <p className="text-xs leading-relaxed text-slate-400">{t(m.detail, lang)}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BESPOKE INTERACTIVE MODULE PER SERVICE */}
      <section className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-16">
        {serviceId === 'local-seo-gmb' && (
          <div className="space-y-8">
            <GeoGridMockup lang={lang} />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <AuditScoreMockup lang={lang} />
              <AiVisibilityMockup lang={lang} />
              <ReviewSocialCardMockup lang={lang} />
            </div>
          </div>
        )}

        {serviceId === 'websites' && (
          <div className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#0E7A6E]">
                  {lang === 'fr' ? 'Formules Sites Web PRO & 3D' : lang === 'es' ? 'Planes Web PRO y 3D' : 'PRO & 3D Website Packages'}
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold text-[#14213D]">
                  {lang === 'fr' ? 'Payez au mois ou achetez votre site directement.' : lang === 'es' ? 'Paga mensualmente o compra tu web.' : 'Pay monthly with no setup shock — or buy outright.'}
                </h2>
              </div>
              <div className="inline-flex rounded-xl bg-white border border-[#E5EAF1] p-1 self-start">
                <button
                  type="button"
                  onClick={() => setWebBilling('monthly')}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold ${webBilling === 'monthly' ? 'bg-[#14213D] text-white' : 'text-[#475569]'}`}
                >
                  {lang === 'fr' ? 'Mensuel' : lang === 'es' ? 'Mensual' : 'Monthly'}
                </button>
                <button
                  type="button"
                  onClick={() => setWebBilling('buyout')}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold ${webBilling === 'buyout' ? 'bg-[#14213D] text-white' : 'text-[#475569]'}`}
                >
                  {lang === 'fr' ? 'Achat unique' : lang === 'es' ? 'Compra única' : 'Buy Outright'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WEBSITE_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-2xl border p-7 flex flex-col justify-between ${
                    plan.highlight ? 'bg-[#14213D] text-white border-[#14213D]' : 'bg-white text-[#202B3C] border-[#E5EAF1]'
                  }`}
                >
                  <div>
                    <h3 className={`font-display text-xl font-bold ${plan.highlight ? 'text-white' : 'text-[#14213D]'}`}>
                      {t(plan.name, lang)}
                    </h3>
                    <p className={`text-xs mt-1 ${plan.highlight ? 'text-slate-300' : 'text-[#64748B]'}`}>
                      {t(plan.pages, lang)}
                    </p>
                    <p className="mt-5 font-display text-4xl font-extrabold tabular-nums">
                      ${webBilling === 'monthly' ? plan.monthly : plan.buyout.toLocaleString()}
                      {webBilling === 'monthly' && (
                        <span className={`text-xs font-normal ml-1 ${plan.highlight ? 'text-slate-300' : 'text-[#64748B]'}`}>
                          {lang === 'fr' ? '/mois' : lang === 'es' ? '/mes' : '/mo'}
                        </span>
                      )}
                    </p>
                    <ul className={`mt-5 space-y-2.5 text-sm ${plan.highlight ? 'text-slate-200' : 'text-[#334155]'}`}>
                      {plan.features.map((f) => (
                        <li key={f.en} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
                          <span>{t(f, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signup')}
                    className={`mt-7 w-full rounded-lg px-4 py-2.5 text-sm font-semibold ${
                      plan.highlight ? 'bg-[#16B8A6] text-[#0B1426]' : 'bg-[#14213D] text-white'
                    }`}
                  >
                    {lang === 'fr' ? 'Choisir cette formule' : lang === 'es' ? 'Elegir plan' : 'Select Plan'}
                  </button>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#16B8A6]/40 bg-[#F0FDFA] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#0E7A6E]">
                  {lang === 'fr' ? 'Option · Site Booster' : lang === 'es' ? 'Complemento · Site Booster' : 'Add-On · Site Booster'}
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#14213D]">
                  {lang === 'fr'
                    ? '+2 nouvelles pages SEO locales chaque mois — 199 $/mois'
                    : lang === 'es'
                    ? '+2 nuevas páginas SEO locales cada mes — $199/mes'
                    : '+2 new SEO-optimized service or city pages every month — $199/mo'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="rounded-lg bg-[#14213D] px-5 py-2.5 text-xs font-semibold text-white shrink-0"
              >
                {lang === 'fr' ? 'Ajouter à mon projet' : lang === 'es' ? 'Añadir al plan' : 'Add Site Booster'}
              </button>
            </div>
          </div>
        )}

        {serviceId === 'ai-communication' && (
          <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap gap-2 pb-6 border-b border-[#E5EAF1]">
              {(['voice', 'tracking', 'missed', 'dms'] as const).map((key) => {
                const Icon = commPanels[key].icon;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCommTab(key)}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                      commTab === key ? 'bg-[#14213D] text-white' : 'bg-[#F7F9FC] text-[#475569] hover:text-[#14213D]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{t(commPanels[key].title, lang)}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl flex-1">
                {commPanels[commTab].transcript.map((row) => (
                  <div key={row.who} className="rounded-xl bg-[#F7F9FC] border border-[#E5EAF1] p-4">
                    <p className="text-xs font-semibold text-[#0E7A6E]">{row.who}</p>
                    <p className="mt-1 text-sm text-[#202B3C] leading-relaxed">{row.text}</p>
                  </div>
                ))}
                <p className="text-xs text-[#64748B] pt-1">
                  {lang === 'fr'
                    ? 'Une voix chaleureuse et naturelle accueille vos clients dès que vous êtes occupé, en rendez-vous ou fermé — pour gagner du temps et ne manquer aucune demande.'
                    : lang === 'es'
                      ? 'Una voz cercana y natural atiende a tus clientes cuando estás ocupado o cerrado, para ahorrar tiempo y no perder ninguna solicitud.'
                      : 'A warm, natural voice welcomes every caller whenever you are busy, with a client, or closed — saving you hours and helping every inquiry turn into a booking.'}
                </p>
              </div>
              <div className="lg:w-72 rounded-xl bg-[#0B1426] text-white p-5 space-y-3 shrink-0">
                <p className="text-xs font-semibold text-[#16B8A6]">
                  {lang === 'fr' ? 'IA Vocale & Appels' : lang === 'es' ? 'IA de Voz y Llamadas' : 'AI Voice & Calls'}
                </p>
                <p className="text-sm font-semibold leading-snug">
                  {lang === 'fr'
                    ? 'Découvrez nos formules et confiez-nous la mise en place complète de votre accueil vocal.'
                    : lang === 'es'
                      ? 'Descubre nuestros planes y deja que nuestro equipo se encargue de toda la configuración.'
                      : 'Explore our plans and let our team handle the complete setup of your AI receptionist.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ page: 'pricing' });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#16B8A6] px-4 py-2.5 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
                >
                  <span>
                    {lang === 'fr' ? 'Voir nos tarifs' : lang === 'es' ? 'Ver precios' : 'View Pricing'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {serviceId === 'crm' && (
          <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E5EAF1]">
              <div>
                <h2 className="font-display text-xl font-bold text-[#14213D]">
                  {lang === 'fr'
                    ? 'Essayez votre suivi de demandes en un clic'
                    : lang === 'es'
                      ? 'Prueba el seguimiento de solicitudes en un clic'
                      : 'See how smoothly every customer moves forward'}
                </h2>
                <p className="text-xs text-[#64748B]">
                  {lang === 'fr'
                    ? 'Cliquez sur une carte client pour la faire avancer d’une étape à l’autre — de la première demande jusqu’à l’avis 5 étoiles.'
                    : lang === 'es'
                      ? 'Pulsa cualquier tarjeta para avanzar un paso — desde la primera llamada hasta la reseña de 5 estrellas.'
                      : 'Click any customer card to advance it — from first inquiry all the way to a completed job and five-star review.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ page: 'pricing' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3158] transition-colors shrink-0"
              >
                <span>
                  {lang === 'fr' ? 'Voir nos tarifs' : lang === 'es' ? 'Ver precios' : 'View Pricing'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stages.map((st, idx) => (
                <div key={st.en} className="rounded-xl bg-[#F7F9FC] border border-[#E5EAF1] p-3.5 min-h-[160px]">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#14213D] mb-3">
                    <span>{t(st, lang)}</span>
                    <span className="font-mono-data text-[#64748B]">{crmLeads.filter((l) => l.stage === idx).length}</span>
                  </div>
                  <div className="space-y-2">
                    {crmLeads
                      .filter((l) => l.stage === idx)
                      .map((lead) => (
                        <button
                          key={lead.id}
                          type="button"
                          onClick={() => moveLead(lead.id)}
                          className="w-full rounded-lg bg-white border border-[#E5EAF1] p-3 text-left hover:border-[#16B8A6] transition-colors"
                        >
                          <p className="text-xs font-bold text-[#14213D]">{lead.name}</p>
                          <p className="text-[11px] text-[#64748B] mt-0.5">{lead.service} · {lead.source}</p>
                        </button>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {serviceId === 'card-scanner' && (
          <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5EAF1]">
              <div className="flex items-center gap-2">
                <ScanLine className="h-5 w-5 text-[#16B8A6]" />
                <h2 className="font-display text-xl font-bold text-[#14213D]">
                  {lang === 'fr' ? 'Simulateur d’extraction IA (démo)' : lang === 'es' ? 'Simulador de extracción IA (demo)' : 'AI Card-to-CRM Simulator (demo)'}
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {sampleCards.map((c, idx) => (
                  <button
                    key={c.email}
                    type="button"
                    onClick={() => {
                      setCardIdx(idx);
                      setCardSaved(false);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      cardIdx === idx ? 'bg-[#14213D] text-white' : 'bg-[#F7F9FC] text-[#475569]'
                    }`}
                  >
                    {t(c.label, lang)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="rounded-xl bg-[#14213D] text-white p-7 aspect-[1.7/1] flex flex-col justify-between shadow-lg">
                <div>
                  <p className="text-xs text-[#16B8A6] font-semibold">{sampleCards[cardIdx].company}</p>
                  <p className="mt-3 font-display text-2xl font-bold">{sampleCards[cardIdx].name}</p>
                  <p className="text-sm text-slate-300">{sampleCards[cardIdx].role}</p>
                </div>
                <div className="text-xs text-slate-300 space-y-1 font-mono-data">
                  <p>{sampleCards[cardIdx].phone}</p>
                  <p>{sampleCards[cardIdx].email}</p>
                  <p>{sampleCards[cardIdx].city}</p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg bg-[#F7F9FC] border border-[#E5EAF1] p-3">
                    <span className="text-[#64748B] block">Name</span>
                    <strong className="text-[#14213D]">{sampleCards[cardIdx].name}</strong>
                  </div>
                  <div className="rounded-lg bg-[#F7F9FC] border border-[#E5EAF1] p-3">
                    <span className="text-[#64748B] block">Company</span>
                    <strong className="text-[#14213D]">{sampleCards[cardIdx].company}</strong>
                  </div>
                  <div className="rounded-lg bg-[#F7F9FC] border border-[#E5EAF1] p-3">
                    <span className="text-[#64748B] block">Phone</span>
                    <strong className="text-[#14213D] font-mono-data">{sampleCards[cardIdx].phone}</strong>
                  </div>
                  <div className="rounded-lg bg-[#F7F9FC] border border-[#E5EAF1] p-3">
                    <span className="text-[#64748B] block">Tag</span>
                    <strong className="text-[#0E7A6E]">{sampleCards[cardIdx].tag}</strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCardSaved(true)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-2.5 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8]"
                >
                  <Check className="h-4 w-4" />
                  <span>
                    {cardSaved
                      ? lang === 'fr' ? 'Ajouté au pipeline démo' : lang === 'es' ? 'Guardado en demo' : 'Added to demo CRM'
                      : lang === 'fr' ? 'Enregistrer dans le CRM (démo)' : lang === 'es' ? 'Guardar en CRM (demo)' : 'Push to Demo CRM'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {(serviceId === 'qr-codes' || serviceId === 'vcard') && (
          <div id="service-studio" className="space-y-10 scroll-mt-24">
            {serviceId === 'qr-codes' ? (
              <>
                <div ref={step3Ref} className="scroll-mt-24">
                  <DynamicQrStudio
                    lang={lang}
                    businessName="Northside Studio"
                    prefill={qrPrefill}
                    onOpenAuth={onOpenAuth}
                  />
                </div>

                <VCardCreatorStudio
                  lang={lang}
                  defaultCompany="Northside Studio"
                  onSendToQrStep={handleVCardToQr}
                />
              </>
            ) : (
              <>
                <VCardCreatorStudio
                  lang={lang}
                  defaultCompany="Northside Studio"
                  onSendToQrStep={handleVCardToQr}
                />

                <div ref={step3Ref} className="scroll-mt-24">
                  <DynamicQrStudio
                    lang={lang}
                    businessName="Northside Studio"
                    stepBadge={lang === 'fr' ? 'Étape 3' : lang === 'es' ? 'Paso 3' : 'Step 3'}
                    prefill={qrPrefill}
                    onOpenAuth={onOpenAuth}
                  />
                </div>
              </>
            )}
          </div>
        )}
      </section>

      {/* FULL FEATURE LIST */}
      <section className="bg-white border-y border-[#E5EAF1]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#14213D]">
                {lang === 'fr' ? 'Tout ce qui est inclus dans ce service' : lang === 'es' ? 'Todo lo incluido en este servicio' : 'Complete feature breakdown'}
              </h2>
            </div>

            {serviceId === 'local-seo-gmb' && (
              <div className="flex gap-1.5 bg-[#F7F9FC] border border-[#E5EAF1] p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setSeoFilter('all')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${seoFilter === 'all' ? 'bg-[#14213D] text-white' : 'text-[#475569]'}`}
                >
                  {lang === 'fr' ? 'Tout (12)' : lang === 'es' ? 'Todo (12)' : 'All (12)'}
                </button>
                <button
                  type="button"
                  onClick={() => setSeoFilter('visibility')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${seoFilter === 'visibility' ? 'bg-[#14213D] text-white' : 'text-[#475569]'}`}
                >
                  {lang === 'fr' ? '1.1 SEO & GMB' : '1.1 SEO & GMB'}
                </button>
                <button
                  type="button"
                  onClick={() => setSeoFilter('reviews')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${seoFilter === 'reviews' ? 'bg-[#14213D] text-white' : 'text-[#475569]'}`}
                >
                  {lang === 'fr' ? '1.2 Avis' : lang === 'es' ? '1.2 Reseñas' : '1.2 Reviews'}
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFeatures.map((feat) => (
              <div
                key={feat.title.en}
                className="rounded-2xl border border-[#E5EAF1] bg-[#F7F9FC] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {feat.image && (
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B1426]">
                      <img
                        src={feat.image}
                        alt={feat.imageAlt ? t(feat.imageAlt, lang) : t(feat.title, lang)}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 pb-0">
                    <h3 className="font-display text-lg font-bold text-[#14213D]">{t(feat.title, lang)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">{t(feat.description, lang)}</p>
                  </div>
                </div>
                <ul className="m-6 mt-4 pt-4 border-t border-[#E5EAF1] space-y-1.5 text-xs text-[#334155]">
                  {feat.highlights.map((h) => (
                    <li key={h.en} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-[#16B8A6] shrink-0" />
                      <span>{t(h, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-3xl font-bold text-[#14213D]">
          {lang === 'fr' ? 'Comment cela fonctionne' : lang === 'es' ? 'Cómo funciona' : 'How it works'}
        </h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.roadmap.map((r) => (
            <div key={r.title.en} className="pt-4 border-t border-[#14213D]/20">
              {r.step === 'check' ? (
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#16B8A6]/15 text-[#0E7A6E]">
                  <Check className="h-4 w-4" />
                </span>
              ) : (
                <span className="font-mono-data text-sm font-bold text-[#16B8A6]">{r.step}</span>
              )}
              <h3 className="mt-2 font-display text-lg font-bold text-[#14213D]">{t(r.title, lang)}</h3>
              <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">{t(r.desc, lang)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OPTIONAL ROI BLOCK ON LOCAL SEO */}
      {serviceId === 'local-seo-gmb' && (
        <section className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 pb-16">
          <RoiCalculator lang={lang} />
        </section>
      )}

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 sm:px-6 pb-20">
        <h2 className="font-display text-2xl font-bold text-[#14213D] mb-6">FAQ</h2>
        <div className="divide-y divide-[#E5EAF1] border-y border-[#E5EAF1]">
          {service.faqs.map((faq, idx) => (
            <div key={faq.q.en} className="py-4">
              <button
                type="button"
                onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                className="flex w-full items-center justify-between gap-4 text-left font-semibold text-[#14213D] text-sm"
              >
                <span>{t(faq.q, lang)}</span>
                <ChevronDown className={`h-4 w-4 text-[#64748B] transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && <p className="mt-2.5 text-sm text-[#64748B] leading-relaxed">{t(faq.a, lang)}</p>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
