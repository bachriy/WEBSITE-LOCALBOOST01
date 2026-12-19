import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import type { Lang, LegalPageId, RouteState } from '../types/site';
import { LEGAL_DOCS } from '../data/contentData';
import { t } from '../data/translations';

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
    <div className="bg-[#F7F9FC] text-[#202B3C] min-h-[70vh]">
      <div className="bg-white border-b border-[#E5EAF1]">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-6 py-4 flex items-center gap-2 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setSubmitted(false);
                onNavigate({ page: 'legal', legalId: tab.id });
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
                tab.id === legalId ? 'bg-[#14213D] text-white' : 'text-[#475569] hover:bg-[#F7F9FC]'
              }`}
            >
              {t(tab.label, lang)}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[820px] px-5 sm:px-6 py-16">
        {legalId === 'contact' ? (
          <div className="rounded-2xl border border-[#E5EAF1] bg-white p-8 shadow-sm">
            <p className="text-xs font-semibold text-[#0E7A6E] inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              <span>Contact</span>
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#14213D]">
              {lang === 'fr' ? 'Parlons de votre projet local' : lang === 'es' ? 'Hablemos de tu negocio local' : 'Contact the LocalBoost team'}
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              {lang === 'fr'
                ? 'Formulaire en mode aperçu — configurez votre passerelle e-mail côté serveur avant publication.'
                : lang === 'es'
                ? 'Formulario en vista previa — conecta el correo de servidor antes de publicar.'
                : 'Preview contact form — connect your server-side email handler before production launch.'}
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl bg-[#F0FDFA] border border-[#16B8A6]/40 p-5 flex items-start gap-3 text-sm text-[#0E7A6E]">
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
                  <label className="block text-xs font-semibold text-[#334155] mb-1.5">
                    {lang === 'fr' ? 'Nom complet' : lang === 'es' ? 'Nombre completo' : 'Full name'}
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-[#E5EAF1] px-3.5 py-2.5 text-sm focus:border-[#16B8A6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1.5">Email</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-[#E5EAF1] px-3.5 py-2.5 text-sm focus:border-[#16B8A6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1.5">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-lg border border-[#E5EAF1] px-3.5 py-2.5 text-sm focus:border-[#16B8A6] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-lg bg-[#14213D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1c2d52]"
                >
                  {lang === 'fr' ? 'Envoyer la demande' : lang === 'es' ? 'Enviar mensaje' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E5EAF1] bg-white p-8 shadow-sm">
            <p className="text-xs font-semibold text-[#F4B942] bg-[#14213D] inline-block px-2.5 py-1 rounded">
              {lang === 'fr' ? 'À réviser avant publication' : lang === 'es' ? 'Revisar antes de publicar' : 'Review Required Before Launch'}
            </p>
            <h1 className="mt-4 font-display text-3xl font-bold text-[#14213D]">
              {t(LEGAL_DOCS[legalId].title, lang)}
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">{t(LEGAL_DOCS[legalId].summary, lang)}</p>

            <div className="mt-8 space-y-6 border-t border-[#E5EAF1] pt-6">
              {LEGAL_DOCS[legalId].sections.map((sec) => (
                <section key={sec.heading.en}>
                  <h2 className="font-display text-lg font-bold text-[#14213D]">{t(sec.heading, lang)}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{t(sec.body, lang)}</p>
                </section>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
