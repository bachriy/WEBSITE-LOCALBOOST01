import { useState } from 'react';
import {
  Globe,
  PhoneCall,
  ScanLine,
  QrCode,
  Sparkles,
  Send,
  CheckCircle2,
  ExternalLink,
  UserPlus,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import { RealQrCode } from '../RealQrCode';

interface ServiceProps {
  lang: Lang;
  businessName: string;
  onAction: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

/* ── 1. WEBSITES PRO & 3D ───────────────────────────────────────────────── */
export function WebsitesServiceView({ lang, businessName, onAction }: ServiceProps) {
  const [editNote, setEditNote] = useState('');
  const [requests, setRequests] = useState<string[]>([
    lang === 'fr' ? 'Mise à jour des horaires d’été sur la page d’accueil' : 'Update summer hours on homepage',
  ]);

  const submitEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editNote.trim()) return;
    setRequests((prev) => [editNote.trim(), ...prev]);
    onAction(lang === 'fr' ? `Demande retouche site 48h envoyée (${businessName})` : `48h website revision requested (${businessName})`, 'Plateforme');
    setEditNote('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-5 rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-[#16B8A6]" />
          <h2 className="font-display text-lg font-bold text-[#14213D]">
            {lang === 'fr' ? 'Sites web PRO & 3D' : 'PRO & 3D Websites'}
          </h2>
        </div>
        <div className="rounded-xl border border-[#E5EAF1] bg-[#F7F9FC] p-4 space-y-2 text-xs tabular-nums">
          <div className="flex justify-between">
            <span className="text-[#64748B]">{lang === 'fr' ? 'Statut' : 'Status'}</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">{lang === 'fr' ? 'En ligne (aperçu)' : 'Live (preview)'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#64748B]">SLA retouches</span>
            <span className="font-mono-data font-bold text-[#14213D]">48h</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#64748B]">{lang === 'fr' ? 'Score mobile' : 'Mobile UX'}</span>
            <span className="font-mono-data font-bold text-[#0E7A6E]">96 / 100</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onAction(lang === 'fr' ? 'Vérification vitesse site validée' : 'Website speed check validated', 'Plateforme')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#0E7A6E] hover:underline"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>{lang === 'fr' ? 'Tester l’aperçu du site client' : 'Check client preview'}</span>
        </button>
      </div>

      <div className="lg:col-span-7 rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-4">
        <h3 className="font-display text-base font-bold text-[#14213D]">
          {lang === 'fr' ? 'Demander une modification (délai 48h)' : 'Request a revision (48h SLA)'}
        </h3>
        <form onSubmit={submitEdit} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={editNote}
            onChange={(e) => setEditNote(e.target.value)}
            placeholder={lang === 'fr' ? 'Ex. Ajouter une photo de la nouvelle salle...' : 'e.g. Swap hero photo or update pricing...'}
            className="flex-1 rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-500"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#052E16] hover:bg-emerald-400 shrink-0"
          >
            <Send className="h-4 w-4" />
            <span>{lang === 'fr' ? 'Envoyer' : 'Submit'}</span>
          </button>
        </form>
        <ul className="divide-y divide-[#E5EAF1] text-sm">
          {requests.map((req, idx) => (
            <li key={idx} className="py-2.5 flex items-center justify-between gap-3">
              <span className="text-[#334155]">{req}</span>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
                {lang === 'fr' ? 'Enregistré' : 'Logged'}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ── 2. AI VOICE & MISSED-CALL SMS ──────────────────────────────────────── */
export function AiVoiceServiceView({ lang, businessName, onAction }: ServiceProps) {
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [aiGreeting, setAiGreeting] = useState(true);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-6 rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-4">
        <div className="flex items-center gap-2">
          <PhoneCall className="h-4 w-4 text-[#16B8A6]" />
          <h2 className="font-display text-lg font-bold text-[#14213D]">
            {lang === 'fr' ? 'IA Vocale & SMS appel manqué' : 'AI Voice & Missed-Call SMS'}
          </h2>
        </div>
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => {
              setSmsEnabled((v) => !v);
              onAction(lang === 'fr' ? `SMS appel manqué ${!smsEnabled ? 'activé' : 'coupé'}` : `Missed-call SMS ${!smsEnabled ? 'enabled' : 'paused'}`, 'Plateforme');
            }}
            className="w-full rounded-xl border border-[#E5EAF1] bg-[#F7F9FC] p-4 flex items-center justify-between text-left"
          >
            <div>
              <p className="text-sm font-semibold text-[#14213D]">
                {lang === 'fr' ? 'Rappel SMS automatique' : 'Automatic missed-call SMS'}
              </p>
              <p className="text-xs text-[#64748B]">
                {lang === 'fr' ? 'Envoie un lien de réservation en 5 secondes.' : 'Texts booking link within 5 seconds.'}
              </p>
            </div>
            <span className={`font-mono-data text-xs font-bold ${smsEnabled ? 'text-emerald-600 dark:text-emerald-400' : 'text-[#64748B]'}`}>
              {smsEnabled ? 'ON' : 'OFF'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setAiGreeting((v) => !v);
              onAction(lang === 'fr' ? `Accueil vocal IA ${!aiGreeting ? 'activé' : 'coupé'}` : `AI receptionist ${!aiGreeting ? 'enabled' : 'paused'}`, 'Plateforme');
            }}
            className="w-full rounded-xl border border-[#E5EAF1] bg-[#F7F9FC] p-4 flex items-center justify-between text-left"
          >
            <div>
              <p className="text-sm font-semibold text-[#14213D]">
                {lang === 'fr' ? 'Réceptionniste IA hors horaires' : 'After-hours AI receptionist'}
              </p>
              <p className="text-xs text-[#64748B]">
                {lang === 'fr' ? `Répond pour ${businessName} et qualifie la demande.` : `Answers for ${businessName} & qualifies requests.`}
              </p>
            </div>
            <span className={`font-mono-data text-xs font-bold ${aiGreeting ? 'text-emerald-600 dark:text-emerald-400' : 'text-[#64748B]'}`}>
              {aiGreeting ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>
      </div>

      <div className="lg:col-span-6 rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-3">
        <h3 className="font-display text-base font-bold text-[#14213D]">
          {lang === 'fr' ? 'Journal d’appels (démo)' : 'Recent Call Log (demo)'}
        </h3>
        <div className="divide-y divide-[#E5EAF1] text-sm tabular-nums">
          {[
            { time: '10:12', from: '+33 6 12 •• •• 44', note: lang === 'fr' ? 'SMS envoyé · Rendez-vous réservé' : 'SMS sent · Appointment booked' },
            { time: '09:41', from: '+33 6 88 •• •• 19', note: lang === 'fr' ? 'Qualifié par IA vocale' : 'Qualified by AI voice' },
            { time: '08:55', from: '+33 7 50 •• •• 03', note: lang === 'fr' ? 'Message transmis au CRM' : 'Logged into CRM' },
          ].map((call) => (
            <div key={call.time} className="py-3 flex items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-[#14213D] font-mono-data text-xs">{call.from}</p>
                <p className="text-xs text-[#64748B]">{call.note}</p>
              </div>
              <span className="font-mono-data text-xs text-emerald-600 dark:text-emerald-400">{call.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── 3. BUSINESS CARD SCANNER ───────────────────────────────────────────── */
export function CardScannerServiceView({ lang, onAction }: ServiceProps) {
  const [cards, setCards] = useState([
    { name: 'Claire Moreau', company: 'Atelier Floral', phone: '+33 6 41 20 88 12', synced: false },
    { name: 'Karim Benali', company: 'Immo Horizon', phone: '+33 6 58 90 14 70', synced: true },
  ]);

  const syncCard = (idx: number, name: string) => {
    setCards((prev) => prev.map((c, i) => (i === idx ? { ...c, synced: true } : c)));
    onAction(lang === 'fr' ? `Carte « ${name} » ajoutée au CRM` : `Card "${name}" saved to CRM`, 'Plateforme');
  };

  return (
    <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ScanLine className="h-4 w-4 text-[#16B8A6]" />
          <h2 className="font-display text-lg font-bold text-[#14213D]">
            {lang === 'fr' ? 'Scanner de cartes de visite (OCR)' : 'Business Card Scanner (OCR)'}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => {
            const sample = { name: 'Lucie Martin', company: 'Studio Optique', phone: '+33 6 22 40 91 08', synced: false };
            setCards((prev) => [sample, ...prev]);
            onAction(lang === 'fr' ? 'Nouvelle carte scannée (démo)' : 'New card scanned (demo)', 'Plateforme');
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-3.5 py-2 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8]"
        >
          <UserPlus className="h-3.5 w-3.5" />
          <span>{lang === 'fr' ? 'Simuler un scan' : 'Simulate scan'}</span>
        </button>
      </div>
      <div className="divide-y divide-[#E5EAF1]">
        {cards.map((c, idx) => (
          <div key={`${c.name}-${idx}`} className="py-3.5 flex flex-wrap items-center justify-between gap-3 text-sm">
            <div>
              <p className="font-semibold text-[#14213D]">{c.name} · <span className="font-normal text-[#64748B]">{c.company}</span></p>
              <p className="font-mono-data text-xs text-[#64748B]">{c.phone}</p>
            </div>
            {c.synced ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" /> CRM OK
              </span>
            ) : (
              <button
                type="button"
                onClick={() => syncCard(idx, c.name)}
                className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-[#052E16] hover:bg-emerald-400"
              >
                {lang === 'fr' ? 'Envoyer au CRM' : 'Push to CRM'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── 4. DYNAMIC QR CODES ────────────────────────────────────────────────── */
export function QrCodesServiceView({ lang, businessName, onAction }: ServiceProps) {
  const [target, setTarget] = useState('https://localboost.app/review/demo');
  const [preset, setPreset] = useState<'review' | 'booking' | 'menu'>('review');

  const handlePreset = (next: 'review' | 'booking' | 'menu') => {
    setPreset(next);
    const slug = businessName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    setTarget(`https://localboost.app/${next}/${slug}`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
      <div className="lg:col-span-7 rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-4">
        <div className="flex items-center gap-2">
          <QrCode className="h-4 w-4 text-[#16B8A6]" />
          <h2 className="font-display text-lg font-bold text-[#14213D]">
            {lang === 'fr' ? 'Codes QR dynamiques' : 'Dynamic QR Codes'}
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {([
            ['review', lang === 'fr' ? 'Avis Google' : 'Google Review'],
            ['booking', lang === 'fr' ? 'Réservation' : 'Booking'],
            ['menu', lang === 'fr' ? 'Menu / Catalogue' : 'Menu / Catalog'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => handlePreset(key)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold border transition-colors ${
                preset === key
                  ? 'bg-[#14213D] text-white border-[#14213D]'
                  : 'bg-[#F7F9FC] text-[#475569] border-[#E5EAF1]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <input
          type="url"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          className="w-full rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] px-3.5 py-2.5 text-sm font-mono-data focus:outline-none focus:border-[#16B8A6]"
        />
        <button
          type="button"
          onClick={() => onAction(lang === 'fr' ? `QR Code « ${preset} » enregistré pour ${businessName}` : `QR code "${preset}" saved`, 'Plateforme')}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#052E16] hover:bg-emerald-400"
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{lang === 'fr' ? 'Enregistrer & valider le QR' : 'Save & Validate QR'}</span>
        </button>
      </div>

      <div className="lg:col-span-5 rounded-2xl border border-[#E5EAF1] bg-white p-6 flex flex-col items-center text-center gap-3">
        <RealQrCode value={target} size={184} />
        <p className="text-xs text-[#64748B] truncate max-w-full font-mono-data">{target}</p>
      </div>
    </div>
  );
}

/* ── 5. LOCALBOOST AI ASSISTANT CHAT TAB ────────────────────────────────── */
export function AiAssistantChatView({ lang, businessName, keyword, onAction }: ServiceProps & { keyword: string }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([]);

  const sendPrompt = (promptText: string) => {
    const clean = promptText.trim();
    if (!clean) return;
    const reply =
      lang === 'fr'
        ? `Aperçu LocalBoost : pour « ${businessName} » sur « ${keyword} », je recommande de vérifier vos photos récentes, planifier 1 post hebdomadaire et répondre aux 2 avis en attente.`
        : `LocalBoost preview: for "${businessName}" (${keyword}), focus on fresh photos, 1 weekly Google post, and replying to the 2 pending reviews.`;
    setMessages((prev) => [...prev, { role: 'user', text: clean }, { role: 'assistant', text: reply }]);
    onAction(lang === 'fr' ? `Action Assistant IA préparée : ${clean.slice(0, 32)}` : `AI Assistant prompt logged`, 'Plateforme');
    setInput('');
  };

  return (
    <div className="rounded-2xl border border-[#E5EAF1] bg-white min-h-[520px] flex flex-col justify-between overflow-hidden">
      <div className="p-6 sm:p-8 flex-1 overflow-y-auto space-y-5">
        {messages.length === 0 ? (
          <div className="max-w-xl mx-auto text-center py-10 space-y-4">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16B8A6]/15 text-[#16B8A6]">
              <Sparkles className="h-6 w-6" />
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#14213D]">
              {lang === 'fr' ? 'Bonjour, je suis LocalBoost AI' : 'Hello, I’m LocalBoost AI'}
            </h2>
            <p className="text-sm text-[#64748B]">
              {lang === 'fr'
                ? 'Préparez vos audits, planifiez vos posts Google, analysez vos avis et pilotez vos actions en mode aperçu.'
                : 'Draft audits, schedule posts, review feedback, and prepare local SEO tasks inside this preview chat.'}
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
              {[
                lang === 'fr' ? 'Analyser ma visibilité locale' : 'Analyze my local visibility',
                lang === 'fr' ? 'Préparer un post de la semaine' : 'Draft a weekly post',
                lang === 'fr' ? 'Vérifier mes avis en attente' : 'Check pending reviews',
              ].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendPrompt(s)}
                  className="rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] px-3 py-1.5 text-xs font-medium text-[#334155] hover:border-[#16B8A6] transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto space-y-3">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`rounded-xl px-4 py-3 text-sm ${
                  m.role === 'user'
                    ? 'ml-auto max-w-[85%] bg-[#14213D] text-white'
                    : 'mr-auto max-w-[90%] bg-[#F7F9FC] border border-[#E5EAF1] text-[#202B3C]'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendPrompt(input);
        }}
        className="border-t border-[#E5EAF1] p-4 bg-[#F7F9FC]"
      >
        <div className="max-w-2xl mx-auto flex items-center gap-2.5">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={lang === 'fr' ? `Poser une question sur ${businessName}...` : `Ask about ${businessName}...`}
            className="flex-1 rounded-xl border border-[#E5EAF1] bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-[#16B8A6]"
          />
          <button
            type="submit"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-[#052E16] hover:bg-emerald-400 shrink-0"
            aria-label="Send"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="text-center mt-2 text-[11px] text-[#64748B]">
          {lang === 'fr'
            ? 'Réponses de démonstration avant connexion du fournisseur IA côté serveur.'
            : 'Demonstration replies shown until server-side AI provider is connected.'}
        </p>
      </form>
    </div>
  );
}
