import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import type { Lang, LegalPageId, RouteState } from '../types/site';
import { LEGAL_DOCS } from '../data/contentData';
import { t } from '../data/translations';
import { SectionBackdrop, SectionOrnament } from '../components/SectionMotion';

interface LegalPageProps {
  lang: Lang;
  legalId: LegalPageId;
  onNavigate: (r: RouteState) => void;
}

const TABS: Array<{ id: LegalPageId; label: { en: string; fr: string; es: string } }> = [
  { id: 'privacy', label: { en: 'Privacy', fr: 'Confidentialité', es: 'Privacidad' } },
  { id: 'terms', label: { en: 'Terms', fr: 'Conditions', es: 'Términos' } },
  { id: 'cookies', label: { en: 'Cookies', fr: 'Cookies', es: 'Cookies' } },
  { id: 'gdpr', label: { en: 'GDPR', fr: 'RGPD', es: 'RGPD' } },
  { id: 'refunds', label: { en: 'Refunds', fr: 'Remboursements', es: 'Reembolsos' } },
  { id: 'disclaimer', label: { en: 'Disclaimer', fr: 'Avertissement', es: 'Aviso legal' } },
  { id: 'contact', label: { en: 'Contact', fr: 'Contact', es: 'Contacto' } },
];

export function LegalPage({ lang, legalId, onNavigate }: LegalPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || !name.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F7F9FC] dark:bg-black text-[#202B3C] dark:text-slate-100 min-h-[70vh]">
      <div className="bg-white dark:bg-[#050608] border-b border-[#E5EAF1] dark:border-[#1d232d]">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-6 py-4 flex items-center gap-2 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setSubmitted(false);
                onNavigate({ page: 'legal', legalId: tab.id });
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                tab.id === legalId
                  ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                  : 'text-[#475569] dark:text-slate-300 hover:bg-[#F7F9FC] dark:hover:bg-[#111827]'
              }`}
            >
              {t(tab.label, lang)}
            </button>
          ))}
        </div>
      </div>

      <section className="relative overflow-hidden">
        <SectionBackdrop variant="canvas" withBeams />
        <div
          className="relative mx-auto max-w-[820px] px-5 sm:px-6 py-16"
          style={{ perspective: '1400px' }}
        >
          {legalId === 'contact' ? (
            <div
              key="contact"
              className="relative rounded-2xl border border-[#E5EAF1] dark:border-[#1f2937] bg-white dark:bg-[#0a0f18] p-8 shadow-sm overflow-hidden lb-depth-emerge"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]"
              />
              <SectionOrnament visible kicker="Contact" />
              <p className="sr-only">
                <Mail className="h-3.5 w-3.5" />
                <span>Contact</span>
              </p>
              <h1 className="mt-1 font-display text-3xl font-bold text-[#14213D] dark:text-white lb-headline-enter-right">
                {lang === 'fr' ? 'Parlons de votre projet local' : lang === 'es' ? 'Hablemos de tu negocio local' : 'Contact the LocalBoost team'}
              </h1>
              <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
                {lang === 'fr'
                  ? 'Formulaire en mode aperçu — configurez votre passerelle e-mail côté serveur avant publication.'
                  : lang === 'es'
                  ? 'Formulario en vista previa — conecta el correo de servidor antes de publicar.'
                  : 'Preview contact form — connect your server-side email handler before production launch.'}
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl bg-[#F0FDFA] dark:bg-[#0c1d21] border border-[#16B8A6]/40 p-5 flex items-start gap-3 text-sm text-[#0E7A6E] dark:text-[#2DD4BF]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">
                      {lang === 'fr' ? 'Demande validée (mode aperçu)' : lang === 'es' ? 'Mensaje validado (demo)' : 'Inquiry validated (preview mode)'}
                    </p>
                    <p className="mt-1 text-xs">
                      {lang === 'fr' ? 'Merci ' : lang === 'es' ? 'Gracias ' : 'Thank you, '}
                      {name}. {lang === 'fr' ? 'Connectez un serveur SMTP pour l’envoi réel.' : lang === 'es' ? 'Conecta SMTP para envío real.' : 'Connect SMTP to receive live submissions.'}
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5">
                      {lang === 'fr' ? 'Nom complet' : lang === 'es' ? 'Nombre completo' : 'Full name'}
                    </label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1f2937] bg-white dark:bg-[#05080f] px-3.5 py-2.5 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5">Email</label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1f2937] bg-white dark:bg-[#05080f] px-3.5 py-2.5 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1f2937] bg-white dark:bg-[#05080f] px-3.5 py-2.5 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-6 py-2.5 text-sm font-semibold text-white dark:text-[#0B1426] hover:bg-[#1c2d52] dark:hover:bg-[#19ccb8] transition-colors"
                  >
                    {lang === 'fr' ? 'Envoyer la demande' : lang === 'es' ? 'Enviar mensaje' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div
              key={legalId}
              className="relative rounded-2xl border border-[#E5EAF1] dark:border-[#1f2937] bg-white dark:bg-[#0a0f18] p-8 shadow-sm overflow-hidden lb-depth-emerge"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]"
              />
              <SectionOrnament
                visible
                kicker={
                  lang === 'fr'
                    ? 'À réviser avant publication'
                    : lang === 'es'
                    ? 'Revisar antes de publicar'
                    : 'Review Required Before Launch'
                }
              />
              <h1 className="mt-2 font-display text-3xl font-bold text-[#14213D] dark:text-white lb-headline-enter-right">
                {t(LEGAL_DOCS[legalId].title, lang)}
              </h1>
              <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">{t(LEGAL_DOCS[legalId].summary, lang)}</p>

              <div className="mt-8 space-y-6 border-t border-[#E5EAF1] dark:border-[#1f2937] pt-6">
                {LEGAL_DOCS[legalId].sections.map((sec) => (
                  <section key={sec.heading.en}>
                    <h2 className="font-display text-lg font-bold text-[#14213D] dark:text-white">{t(sec.heading, lang)}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">{t(sec.body, lang)}</p>
                  </section>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
