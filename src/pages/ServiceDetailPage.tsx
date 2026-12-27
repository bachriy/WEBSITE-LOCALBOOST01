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
import type { CheckoutSelection, Lang, RouteState, ServiceId } from '../types/site';
import { getServiceById, SERVICES_DATA } from '../data/servicesData';
import { t } from '../data/translations';
import { DynamicQrStudio } from '../components/DynamicQrStudio';
import { VCardCreatorStudio, type VCardToQrPayload } from '../components/vcard/VCardCreatorStudio';
import { WebsitesShowcaseSection } from '../components/WebsitesShowcaseSection';
import { RevealBlock, SectionBackdrop, SectionOrnament } from '../components/SectionMotion';
import { FreeLocalSeoTools } from '../components/FreeLocalSeoTools';
import { PricingSection } from '../components/PricingSection';
import { SeoPillarsMapSection } from '../components/SeoPillarsMapSection';
import { GoogleMapsPin3D } from '../components/GoogleMapsPin3D';
import googleMapsHeroBg from '../assets/images/google_maps_hero_bg_1798397011720.jpg';

interface ServiceDetailPageProps {
  lang: Lang;
  serviceId: ServiceId;
  onNavigate: (r: RouteState) => void;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

export function ServiceDetailPage({ lang, serviceId, onNavigate, onOpenAuth }: ServiceDetailPageProps) {
  const service = getServiceById(serviceId);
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

  const handleScrollToPricing = () => {
    const inlinePricing = document.getElementById('service-pricing');
    if (inlinePricing) {
      inlinePricing.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    onNavigate({ page: 'pricing' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const filteredFeatures = service.features;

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
    <div className="bg-[#F7F9FC] dark:bg-[#05080D] text-[#202B3C] dark:text-slate-200">
      {/* SERVICE SWITCHER BAR (removed on Local SEO & Reviews) */}
      {serviceId !== 'local-seo-gmb' && (
        <div className="bg-white dark:bg-[#0B0F16] border-b border-[#E5EAF1] dark:border-[#1D232D]">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
            <button
              type="button"
              onClick={() => {
                onNavigate({ page: 'home' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] dark:text-slate-400 hover:text-[#14213D] dark:hover:text-white whitespace-nowrap shrink-0 mr-2"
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
                    ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                    : 'text-[#475569] dark:text-slate-300 hover:bg-[#F7F9FC] dark:hover:bg-white/10 hover:text-[#14213D] dark:hover:text-white'
                }`}
              >
                {t(item.navLabel, lang)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* HERO */}
      {serviceId === 'local-seo-gmb' ? (
        <section className="relative flex min-h-[calc(100vh-64px)] w-full flex-col items-center justify-center overflow-hidden bg-[#05080D] text-white">
          <img
            src={googleMapsHeroBg}
            alt={
              lang === 'fr'
                ? 'Illustration cartographique Google Maps'
                : lang === 'es'
                ? 'Ilustración de mapa Google Maps'
                : 'Google Maps visual illustration'
            }
            referrerPolicy="no-referrer"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05080D]/65 via-[#05080D]/28 to-[#05080D]/80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(22,184,166,0.14)_0%,rgba(5,8,13,0)_58%)]"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col items-center justify-center px-5 sm:px-6 lg:px-8 py-12 text-center">
            <h1
              className="font-display font-extrabold tracking-tight leading-[1.05] text-white text-balance drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]"
              style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.4rem)' }}
            >
              {t(service.headline, lang)}
            </h1>
            <div className="mt-4 sm:mt-6 w-full max-w-[540px] h-[340px] sm:h-[400px] lg:h-[430px]">
              <GoogleMapsPin3D
                className="h-full w-full"
                ariaLabel={
                  lang === 'fr'
                    ? 'Épingle 3D Google Maps interactive'
                    : lang === 'es'
                    ? 'Pin 3D interactivo de Google Maps'
                    : 'Interactive 3D Google Maps pin'
                }
              />
            </div>
          </div>
        </section>
      ) : (
      <section className="relative overflow-hidden bg-[#0B1426] text-white">
        <SectionBackdrop variant="dark" withBeams />
        <div
          key={serviceId}
          className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-16 lg:py-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionOrnament visible dark />
              <h1
                className="font-display font-extrabold tracking-tight leading-[1.08] text-white lb-headline-enter-right"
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
                      onClick={() => onOpenAuth('signup', { source: 'service', serviceId })}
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
                      onClick={() => onOpenAuth('signup', { source: 'service', serviceId })}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-3 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
                    >
                      <span>{lang === 'fr' ? 'Commencer avec ce service' : lang === 'es' ? 'Empezar con este servicio' : 'Start Free Preview'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleScrollToPricing}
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
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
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
            <div className="mt-12 pt-8 border-t border-white/10">
              <div className="max-w-3xl mx-auto text-center space-y-2.5">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug text-white text-balance">
                  {t(service.bannerHeadline, lang)}
                </h2>
                {service.bannerSubline && (
                  <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                    {t(service.bannerSubline, lang)}
                  </p>
                )}
              </div>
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
      )}

      {/* MOVED 6-PILLAR SEO, LOCAL & AI SEARCH MAP ON LOCAL SEO & REVIEWS */}
      {serviceId === 'local-seo-gmb' && (
        <SeoPillarsMapSection lang={lang} onNavigate={onNavigate} />
      )}

      {/* BESPOKE INTERACTIVE MODULE PER SERVICE */}
      <section className="relative overflow-hidden bg-[#F7F9FC] dark:bg-[#05080D]">
        <SectionBackdrop variant="canvas" />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-16">
        {serviceId === 'local-seo-gmb' && (
          <FreeLocalSeoTools lang={lang} embedded />
        )}

        {serviceId === 'websites' && (
          <WebsitesShowcaseSection lang={lang} onOpenAuth={onOpenAuth} onNavigate={onNavigate} />
        )}

        {serviceId === 'ai-communication' && (
          <RevealBlock variant="depth">
            <div className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-6 sm:p-8 shadow-sm">
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
              <div className="flex flex-wrap gap-2 pb-6 border-b border-[#E5EAF1] dark:border-[#1D232D]">
              {(['voice', 'tracking', 'missed', 'dms'] as const).map((key) => {
                const Icon = commPanels[key].icon;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCommTab(key)}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                      commTab === key ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]' : 'bg-[#F7F9FC] dark:bg-[#0D121A] text-[#475569] dark:text-slate-300 border border-[#E5EAF1] dark:border-[#1F2735] hover:text-[#14213D] dark:hover:text-white'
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
                  <div key={row.who} className="rounded-xl bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] p-4">
                    <p className="text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">{row.who}</p>
                    <p className="mt-1 text-sm text-[#202B3C] dark:text-slate-200 leading-relaxed">{row.text}</p>
                  </div>
                ))}
                <p className="text-xs text-[#64748B] dark:text-slate-400 pt-1">
                  {lang === 'fr'
                    ? 'Une voix chaleureuse et naturelle accueille vos clients dès que vous êtes occupé, en rendez-vous ou fermé — pour gagner du temps et ne manquer aucune demande.'
                    : lang === 'es'
                      ? 'Una voz cercana y natural atiende a tus clientes cuando estás ocupado o cerrado, para ahorrar tiempo y no perder ninguna solicitud.'
                      : 'A warm, natural voice welcomes every caller whenever you are busy, with a client, or closed — saving you hours and helping every inquiry turn into a booking.'}
                </p>
              </div>
              <div className="relative overflow-hidden lg:w-72 rounded-xl bg-[#0B1426] dark:bg-[#0c1d21] border border-[#14213D] dark:border-[#18383d] text-white p-5 space-y-3 shrink-0">
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
                <p className="text-sm font-semibold leading-snug">
                  {lang === 'fr'
                    ? 'Découvrez nos formules et confiez-nous la mise en place complète de votre accueil vocal.'
                    : lang === 'es'
                      ? 'Descubre nuestros planes y deja que nuestro equipo se encargue de toda la configuración.'
                      : 'Explore our plans and let our team handle the complete setup of your AI receptionist.'}
                </p>
                <button
                  type="button"
                  onClick={handleScrollToPricing}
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
          </RevealBlock>
        )}

        {serviceId === 'crm' && (
          <RevealBlock variant="depth">
            <div className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-6 sm:p-8 shadow-sm">
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E5EAF1] dark:border-[#1D232D]">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr'
                    ? 'Essayez votre suivi de demandes en un clic'
                    : lang === 'es'
                      ? 'Prueba el seguimiento de solicitudes en un clic'
                      : 'See how smoothly every customer moves forward'}
                </h2>
                <p className="text-xs text-[#64748B] dark:text-slate-400">
                  {lang === 'fr'
                    ? 'Cliquez sur une carte client pour la faire avancer d’une étape à l’autre — de la première demande jusqu’à l’avis 5 étoiles.'
                    : lang === 'es'
                      ? 'Pulsa cualquier tarjeta para avanzar un paso — desde la primera llamada hasta la reseña de 5 estrellas.'
                      : 'Click any customer card to advance it — from first inquiry all the way to a completed job and five-star review.'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleScrollToPricing}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426] hover:bg-[#1E3158] dark:hover:bg-[#19ccb8] transition-colors shrink-0"
              >
                <span>
                  {lang === 'fr' ? 'Voir nos tarifs' : lang === 'es' ? 'Ver precios' : 'View Pricing'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stages.map((st, idx) => (
                <div key={st.en} className="rounded-xl bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] p-3.5 min-h-[160px]">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#14213D] dark:text-white mb-3">
                    <span>{t(st, lang)}</span>
                    <span className="font-mono-data text-[#64748B] dark:text-slate-400">{crmLeads.filter((l) => l.stage === idx).length}</span>
                  </div>
                  <div className="space-y-2">
                    {crmLeads
                      .filter((l) => l.stage === idx)
                      .map((lead) => (
                        <button
                          key={lead.id}
                          type="button"
                          onClick={() => moveLead(lead.id)}
                          className="w-full rounded-lg bg-white dark:bg-[#11161F] border border-[#E5EAF1] dark:border-[#242D3D] p-3 text-left hover:border-[#16B8A6] transition-all hover:-translate-y-0.5"
                        >
                          <p className="text-xs font-bold text-[#14213D] dark:text-white">{lead.name}</p>
                          <p className="text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5">{lead.service} · {lead.source}</p>
                        </button>
                      ))}
                  </div>
                </div>
              ))}
              </div>
            </div>
          </RevealBlock>
        )}

        {serviceId === 'card-scanner' && (
          <RevealBlock variant="depth">
            <div className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-6 sm:p-8 shadow-sm">
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5EAF1] dark:border-[#1D232D]">
                <div className="flex items-center gap-2">
                  <ScanLine className="h-5 w-5 text-[#16B8A6]" />
                  <h2 className="font-display text-xl font-bold text-[#14213D] dark:text-white">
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
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      cardIdx === idx ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]' : 'bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] text-[#475569] dark:text-slate-300'
                    }`}
                  >
                    {t(c.label, lang)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="relative overflow-hidden rounded-xl bg-[#14213D] dark:bg-[#0c1d21] border border-white/10 text-white p-7 aspect-[1.7/1] flex flex-col justify-between shadow-lg">
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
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
                  <div className="rounded-lg bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] p-3">
                    <span className="text-[#64748B] dark:text-slate-400 block">Name</span>
                    <strong className="text-[#14213D] dark:text-white">{sampleCards[cardIdx].name}</strong>
                  </div>
                  <div className="rounded-lg bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] p-3">
                    <span className="text-[#64748B] dark:text-slate-400 block">Company</span>
                    <strong className="text-[#14213D] dark:text-white">{sampleCards[cardIdx].company}</strong>
                  </div>
                  <div className="rounded-lg bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] p-3">
                    <span className="text-[#64748B] dark:text-slate-400 block">Phone</span>
                    <strong className="text-[#14213D] dark:text-white font-mono-data">{sampleCards[cardIdx].phone}</strong>
                  </div>
                  <div className="rounded-lg bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] p-3">
                    <span className="text-[#64748B] dark:text-slate-400 block">Tag</span>
                    <strong className="text-[#0E7A6E] dark:text-[#2DD4BF]">{sampleCards[cardIdx].tag}</strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCardSaved(true)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-2.5 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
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
          </RevealBlock>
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
        </div>
      </section>

      {/* FULL FEATURE LIST */}
      {serviceId !== 'websites' && serviceId !== 'local-seo-gmb' && (
      <section className="relative overflow-hidden bg-white dark:bg-[#000000] border-y border-[#E5EAF1] dark:border-[#1D232D]">
        <SectionBackdrop variant="white" />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <RevealBlock variant="slide-right">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Tout ce qui est inclus dans ce service' : lang === 'es' ? 'Todo lo incluido en este servicio' : 'Complete feature breakdown'}
              </h2>
            </RevealBlock>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: '1400px' }}>
            {filteredFeatures.map((feat, idx) => (
              <RevealBlock key={feat.title.en} variant="depth" delayMs={(idx % 3) * 80}>
                <div className="relative h-full rounded-2xl border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#16B8A6]/60">
                  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] z-10 bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
                  <div>
                    {feat.image && (
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B1426]">
                        <img
                          src={feat.image}
                          alt={feat.imageAlt ? t(feat.imageAlt, lang) : t(feat.title, lang)}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-6 pb-0">
                      <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">{t(feat.title, lang)}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">{t(feat.description, lang)}</p>
                    </div>
                  </div>
                  <ul className="m-6 mt-4 pt-4 border-t border-[#E5EAF1] dark:border-[#1F2735] space-y-1.5 text-xs text-[#334155] dark:text-slate-300">
                    {feat.highlights.map((h) => (
                      <li key={h.en} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-[#16B8A6] shrink-0" />
                        <span>{t(h, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ROADMAP */}
      {serviceId !== 'local-seo-gmb' && (
      <section className="relative overflow-hidden bg-[#F7F9FC] dark:bg-[#05080D] border-b border-[#E5EAF1] dark:border-[#1D232D]">
        <SectionBackdrop variant="canvas" />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-16 lg:py-20">
          <RevealBlock variant="slide-right">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
              {lang === 'fr' ? 'Comment cela fonctionne' : lang === 'es' ? 'Cómo funciona' : 'How it works'}
            </h2>
          </RevealBlock>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" style={{ perspective: '1400px' }}>
            {service.roadmap.map((r, idx) => (
              <RevealBlock key={r.title.en} variant="depth" delayMs={idx * 90}>
                <div className="relative h-full overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#0D121A] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#16B8A6]/60">
                  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
                  {r.step === 'check' ? (
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#16B8A6]/15 text-[#0E7A6E] dark:text-[#2DD4BF]">
                      <Check className="h-4 w-4" />
                    </span>
                  ) : (
                    <span className="font-mono-data text-sm font-bold text-[#16B8A6]">{r.step}</span>
                  )}
                  <h3 className="mt-3 font-display text-lg font-bold text-[#14213D] dark:text-white">{t(r.title, lang)}</h3>
                  <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">{t(r.desc, lang)}</p>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* PRICING ON LOCAL SEO */}
      {serviceId === 'local-seo-gmb' && (
        <PricingSection lang={lang} onNavigate={onNavigate} onOpenAuth={onOpenAuth} />
      )}

      {/* FAQ */}
      <section className={`mx-auto max-w-3xl px-5 sm:px-6 pb-20 ${serviceId === 'local-seo-gmb' ? 'pt-12' : 'pt-16'}`}>
        <RevealBlock variant="slide-right">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#14213D] dark:text-white mb-6">FAQ</h2>
        </RevealBlock>
        <div className="space-y-3">
          {service.faqs.map((faq, idx) => (
            <div
              key={faq.q.en}
              className="rounded-2xl border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#0D121A] px-5 py-4 transition-colors hover:border-[#16B8A6]/60"
            >
              <button
                type="button"
                onClick={() => setOpenFaq((prev) => (prev === idx ? null : idx))}
                className="flex w-full items-center justify-between gap-4 text-left font-semibold text-[#14213D] dark:text-white text-sm"
              >
                <span>{t(faq.q, lang)}</span>
                <ChevronDown className={`h-4 w-4 text-[#16B8A6] shrink-0 transition-transform duration-200 ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && <p className="mt-2.5 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">{t(faq.a, lang)}</p>}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
