import { Globe } from 'lucide-react';
import type { Lang, LegalPageId, RouteState } from '../types/site';
import { SERVICES_DATA } from '../data/servicesData';
import { UI_COPY, t } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import { PaymentIconsStrip } from './PaymentMethodIcons';

interface FooterProps {
  lang: Lang;
  onLangChange: (l: Lang) => void;
  onNavigate: (r: RouteState) => void;
  onOpenCookiePrefs: () => void;
}

const LEGAL_LINKS: Array<{ id: LegalPageId; label: { en: string; fr: string; es: string } }> = [
  { id: 'privacy', label: { en: 'Privacy Policy', fr: 'Confidentialité', es: 'Privacidad' } },
  { id: 'terms', label: { en: 'Terms & Conditions', fr: 'Conditions générales', es: 'Términos' } },
  { id: 'cookies', label: { en: 'Cookie Policy', fr: 'Politique cookies', es: 'Cookies' } },
  { id: 'gdpr', label: { en: 'GDPR', fr: 'RGPD', es: 'RGPD' } },
  { id: 'refunds', label: { en: 'Refund Policy', fr: 'Remboursements', es: 'Reembolsos' } },
  { id: 'disclaimer', label: { en: 'Disclaimer', fr: 'Avertissement', es: 'Aviso legal' } },
  { id: 'contact', label: { en: 'Contact', fr: 'Contact', es: 'Contacto' } },
];

export function Footer({ lang, onLangChange, onNavigate, onOpenCookiePrefs }: FooterProps) {
  const go = (r: RouteState) => {
    onNavigate(r);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1426] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <button type="button" onClick={() => go({ page: 'home' })} aria-label="LocalBoost Home">
              <BrandLogo variant="light" />
            </button>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {t(UI_COPY.footer.desc, lang)}
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-slate-400">
              <Globe className="h-3.5 w-3.5 text-[#16B8A6]" />
              {(['en', 'fr', 'es'] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLangChange(code)}
                  className={`px-2 py-1 rounded transition-colors uppercase font-semibold ${
                    lang === code ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">{t(UI_COPY.footer.colServices, lang)}</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => go({ page: 'service', serviceId: service.id })}
                    className="hover:text-[#16B8A6] transition-colors text-left"
                  >
                    {service.order}. {t(service.navLabel, lang)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">{t(UI_COPY.footer.colPlatform, lang)}</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button type="button" onClick={() => go({ page: 'features' })} className="hover:text-[#16B8A6] transition-colors text-left">
                  {t(UI_COPY.nav.features, lang)}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go({ page: 'solutions' })} className="hover:text-[#16B8A6] transition-colors text-left">
                  {t(UI_COPY.nav.solutions, lang)}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go({ page: 'pricing' })} className="hover:text-[#16B8A6] transition-colors text-left">
                  {t(UI_COPY.nav.pricing, lang)}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go({ page: 'tools', toolId: 'checklist' })} className="hover:text-[#16B8A6] transition-colors text-left">
                  {t(UI_COPY.nav.tools, lang)}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go({ page: 'tools', toolId: 'qr-codes' })} className="hover:text-[#16B8A6] transition-colors text-left">
                  {lang === 'fr' ? 'Codes QR (Gratuit)' : lang === 'es' ? 'Códigos QR (Gratis)' : 'QR Codes (Free)'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go({ page: 'service', serviceId: 'card-scanner' })} className="hover:text-[#16B8A6] transition-colors text-left">
                  {lang === 'fr' ? 'Scanner de cartes (Gratuit)' : lang === 'es' ? 'Escáner (Gratis)' : 'Card Scanner (Free)'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go({ page: 'tools', toolId: 'vcard' })} className="hover:text-[#16B8A6] transition-colors text-left">
                  {lang === 'fr' ? 'vCard (Gratuit)' : lang === 'es' ? 'vCard (Gratis)' : 'vCard (Free)'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go({ page: 'tools', toolId: 'email-signature' })} className="hover:text-[#16B8A6] transition-colors text-left">
                  {lang === 'fr' ? 'Signatures e-mail (Gratuit)' : lang === 'es' ? 'Firmas correo (Gratis)' : 'Email Signatures (Free)'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go({ page: 'tools', toolId: 'logo-studio' })} className="hover:text-[#16B8A6] transition-colors text-left">
                  {lang === 'fr' ? 'Logo & Identité (Gratuit)' : lang === 'es' ? 'Logo e Identidad (Gratis)' : 'Logo & Brand Studio (Free)'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go({ page: 'about' })} className="hover:text-[#16B8A6] transition-colors text-left">
                  {lang === 'fr' ? 'À propos de nous' : lang === 'es' ? 'Sobre nosotros' : 'About Us'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go({ page: 'billing' })} className="hover:text-[#16B8A6] transition-colors text-left">
                  {lang === 'fr' ? 'Facturation & Factures' : lang === 'es' ? 'Facturación y facturas' : 'Billing & Invoices'}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go({ page: 'blog' })} className="hover:text-[#16B8A6] transition-colors text-left">
                  {t(UI_COPY.nav.blog, lang)}
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">{t(UI_COPY.footer.colLegal, lang)}</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              {LEGAL_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => go({ page: 'legal', legalId: item.id })}
                    className="hover:text-[#16B8A6] transition-colors"
                  >
                    {t(item.label, lang)}
                  </button>
                </li>
              ))}
              <li>
                <button type="button" onClick={onOpenCookiePrefs} className="hover:text-[#16B8A6] transition-colors">
                  {t(UI_COPY.footer.cookiePrefs, lang)}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="space-y-1">
            <p className="text-slate-400">
              © {new Date().getFullYear()} LocalBoost · {t(UI_COPY.footer.rights, lang)}
            </p>
            <p>{t(UI_COPY.footer.demoFooter, lang)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <PaymentIconsStrip compact />
          </div>
        </div>
      </div>
    </footer>
  );
}
