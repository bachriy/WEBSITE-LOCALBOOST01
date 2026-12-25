import { useState, useEffect, useRef } from 'react';
import { Wrench, QrCode, IdCard } from 'lucide-react';
import type { CheckoutSelection, Lang } from '../types/site';
import { FreeLocalSeoTools } from '../components/FreeLocalSeoTools';
import { DynamicQrStudio } from '../components/DynamicQrStudio';
import { VCardCreatorStudio, type VCardToQrPayload } from '../components/vcard/VCardCreatorStudio';
import { SectionBackdrop, SectionOrnament } from '../components/SectionMotion';

interface ToolsPageProps {
  lang: Lang;
  initialToolId?: string;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

type HubTab = 'seo' | 'qr' | 'vcard';

const resolveTab = (toolId?: string): HubTab => {
  if (toolId === 'qr-codes' || toolId === 'qr') return 'qr';
  if (toolId === 'vcard') return 'vcard';
  return 'seo';
};

export function ToolsPage({ lang, initialToolId, onOpenAuth }: ToolsPageProps) {
  const [activeTab, setActiveTab] = useState<HubTab>(() => resolveTab(initialToolId));
  const [qrPrefill, setQrPrefill] = useState<{
    id: number;
    label: string;
    destination: string;
    preset: 'vcard' | 'url';
    color?: string;
  } | null>(null);
  const qrRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialToolId) {
      setActiveTab(resolveTab(initialToolId));
    }
  }, [initialToolId]);

  const handleVCardToQr = (payload: VCardToQrPayload) => {
    setQrPrefill({ id: Date.now(), ...payload });
    setActiveTab('qr');
    setTimeout(() => {
      qrRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const tabs: Array<{ id: HubTab; icon: typeof Wrench; label: string }> = [
    {
      id: 'seo',
      icon: Wrench,
      label:
        lang === 'fr'
          ? 'Outils SEO Locaux (8)'
          : lang === 'es'
          ? 'Herramientas SEO (8)'
          : 'Local SEO Tools (8)',
    },
    {
      id: 'qr',
      icon: QrCode,
      label: lang === 'fr' ? 'Codes QR Dynamiques' : lang === 'es' ? 'Códigos QR' : 'QR Codes',
    },
    {
      id: 'vcard',
      icon: IdCard,
      label: lang === 'fr' ? 'Carte digitale vCard' : lang === 'es' ? 'Tarjeta vCard' : 'vCard Creator',
    },
  ];

  return (
    <div className="bg-[#F7F9FC] text-[#202B3C]">
      <section className="relative overflow-hidden bg-[#0B1426] text-white py-16 border-b border-white/10">
        <SectionBackdrop variant="dark" withBeams />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 space-y-6">
          <div>
            <SectionOrnament
              visible
              dark
              kicker={
                lang === 'fr'
                  ? '10 outils gratuits · SEO local, Codes QR & vCard'
                  : lang === 'es'
                  ? '10 herramientas gratuitas · SEO local, Códigos QR y vCard'
                  : '10 Free Tools · Local SEO, QR Codes & vCard'
              }
            />
            <h1 className="font-display text-4xl font-extrabold tracking-tight lb-headline-enter-right">
              {lang === 'fr' ? (
                <>
                  Outils gratuits pour votre{' '}
                  <span className="bg-gradient-to-r from-[#2DD4BF] via-[#618EFF] to-[#2DD4BF] bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow">
                    visibilité locale
                  </span>
                </>
              ) : lang === 'es' ? (
                <>
                  Herramientas gratuitas para tu{' '}
                  <span className="bg-gradient-to-r from-[#2DD4BF] via-[#618EFF] to-[#2DD4BF] bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow">
                    visibilidad local
                  </span>
                </>
              ) : (
                <>
                  Free Local{' '}
                  <span className="bg-gradient-to-r from-[#2DD4BF] via-[#618EFF] to-[#2DD4BF] bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow">
                    Growth Tools
                  </span>
                </>
              )}
            </h1>
            <p className="mt-3 text-sm text-slate-300 max-w-2xl leading-relaxed animate-fade-up">
              {lang === 'fr'
                ? 'Profitez librement de nos 8 outils SEO locaux, de notre générateur de Codes QR dynamiques et de notre créateur de cartes de visite digitales vCard — sans frais et sans engagement.'
                : lang === 'es'
                ? 'Accede gratis a nuestras 8 herramientas SEO locales, al generador de códigos QR dinámicos y al creador de tarjetas digitales vCard.'
                : 'Access all 8 local SEO utilities, our dynamic QR Code studio, and our digital vCard creator — completely free right from your browser.'}
            </p>
          </div>

          {/* Hub tab bar */}
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 p-1.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#16B8A6] text-[#0B1426]'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-12">
        {activeTab === 'seo' && (
          <FreeLocalSeoTools lang={lang} initialToolId={initialToolId} />
        )}

        {activeTab === 'qr' && (
          <div ref={qrRef} className="space-y-10 scroll-mt-24">
            <DynamicQrStudio
              lang={lang}
              businessName="Northside Studio"
              prefill={qrPrefill}
              onOpenAuth={onOpenAuth}
            />
          </div>
        )}

        {activeTab === 'vcard' && (
          <div className="space-y-10">
            <VCardCreatorStudio
              lang={lang}
              defaultCompany="Northside Studio"
              onSendToQrStep={handleVCardToQr}
            />
          </div>
        )}
      </section>
    </div>
  );
}
