import { useState } from 'react';
import {
  Star,
  Calendar,
  TrendingUp,
  CheckCircle2,
  Send,
  Plus,
  Users,
  AlertCircle,
} from 'lucide-react';
import type { Lang } from '../../types/site';

interface ActionProps {
  lang: Lang;
  businessName: string;
  onAction: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

/* ── 1. STATS & BENCHMARK ───────────────────────────────────────────────── */
export function StatsView({ lang, businessName, onAction }: ActionProps) {
  const rows = [
    { name: businessName, rank: '#3.4', rating: '4.8', reviews: 128, isYou: true },
    { name: lang === 'fr' ? 'Le Studio Central' : 'Central Studio', rank: '#1.8', rating: '4.9', reviews: 246, isYou: false },
    { name: lang === 'fr' ? 'Atelier du Parc' : 'Parkside Atelier', rank: '#2.6', rating: '4.7', reviews: 184, isYou: false },
    { name: lang === 'fr' ? 'Maison Saint-Claire' : 'Saint-Claire House', rank: '#5.1', rating: '4.5', reviews: 92, isYou: false },
  ];

  const points = [8.2, 7.6, 6.9, 6.2, 5.4, 4.9, 4.3, 3.8, 3.4];
  const polyline = points
    .map((val, idx) => {
      const x = 30 + (idx / (points.length - 1)) * 540;
      const y = 20 + ((val - 1) / 9) * 110;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-[#E5EAF1] bg-white overflow-x-auto">
          <div className="px-5 py-4 border-b border-[#E5EAF1] flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-bold text-[#14213D]">
                {lang === 'fr' ? 'Comparaison locale (30 derniers jours)' : lang === 'es' ? 'Comparativa local (30 días)' : 'Local Benchmark (Last 30 days)'}
              </h2>
              <p className="text-xs text-[#64748B]">
                {lang === 'fr' ? 'Données de démonstration' : 'Demo dataset'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onAction(lang === 'fr' ? 'Statistiques locales actualisées' : 'Local stats refreshed', 'SEO')}
              className="text-xs font-semibold text-[#0E7A6E] hover:underline"
            >
              {lang === 'fr' ? 'Actualiser' : 'Refresh'}
            </button>
          </div>
          <table className="w-full text-left text-sm min-w-[460px] tabular-nums">
            <thead className="border-b border-[#E5EAF1] bg-[#F7F9FC] text-xs font-semibold text-[#14213D]">
              <tr>
                <th className="py-2.5 px-5">{lang === 'fr' ? 'Établissement' : 'Business'}</th>
                <th className="py-2.5 px-4">{lang === 'fr' ? 'Position' : 'Rank'}</th>
                <th className="py-2.5 px-4">{lang === 'fr' ? 'Note' : 'Rating'}</th>
                <th className="py-2.5 px-4">{lang === 'fr' ? 'Avis' : 'Reviews'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF1] text-xs sm:text-sm">
              {rows.map((r) => (
                <tr key={r.name} className={r.isYou ? 'bg-[#F0FDFA]' : ''}>
                  <td className="py-3 px-5 font-semibold text-[#14213D]">
                    {r.name} {r.isYou && <span className="ml-1.5 text-[11px] font-medium text-[#0E7A6E]">({lang === 'fr' ? 'Vous' : 'You'})</span>}
                  </td>
                  <td className="py-3 px-4 font-mono-data font-bold text-[#0E7A6E]">{r.rank}</td>
                  <td className="py-3 px-4 font-mono-data">{r.rating}</td>
                  <td className="py-3 px-4 font-mono-data">{r.reviews}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#E5EAF1] bg-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              <h3 className="font-display text-base font-bold text-[#14213D]">
                {lang === 'fr' ? 'Évolution de position' : 'Ranking Evolution'}
              </h3>
            </div>
            <p className="mt-1 text-xs text-[#64748B]">
              {lang === 'fr' ? 'De #8.2 à #3.4 en 30 jours (aperçu)' : 'From #8.2 to #3.4 in 30 days (preview)'}
            </p>
          </div>
          <svg viewBox="0 0 600 155" className="w-full h-36 mt-4">
            {[20, 75, 130].map((y, idx) => (
              <g key={y}>
                <line x1="30" y1={y} x2="570" y2={y} stroke="#E5EAF1" strokeDasharray="3 4" />
                <text x="6" y={y + 4} fontSize="10" fill="#64748B" fontFamily="JetBrains Mono, monospace">
                  #{idx === 0 ? 1 : idx === 1 ? 5 : 9}
                </text>
              </g>
            ))}
            <polyline
              points={polyline}
              fill="none"
              stroke="#10B981"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="570" cy={20 + ((3.4 - 1) / 9) * 110} r="5.5" fill="#10B981" />
          </svg>
          <div className="flex items-center justify-between text-[11px] text-[#64748B] font-mono-data">
            <span>-30j · #8.2</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              {lang === 'fr' ? 'Aujourd’hui · #3.4' : 'Today · #3.4'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 2. POSTS CALENDAR ──────────────────────────────────────────────────── */
export function PostsCalendarView({ lang, businessName, onAction }: ActionProps) {
  const [title, setTitle] = useState('');
  const [selectedDay, setSelectedDay] = useState(19);
  const [posts, setPosts] = useState<Array<{ day: number; label: string; type: string }>>([
    { day: 4, label: lang === 'fr' ? 'Nouveauté' : 'New', type: 'Update' },
    { day: 9, label: lang === 'fr' ? 'Offre -15%' : 'Offer', type: 'Offer' },
    { day: 14, label: lang === 'fr' ? 'Événement' : 'Event', type: 'Event' },
    { day: 19, label: lang === 'fr' ? 'Coulisses' : 'Studio', type: 'Photo' },
    { day: 25, label: lang === 'fr' ? 'Conseils' : 'Tips', type: 'Guide' },
  ]);

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setPosts((prev) => [...prev, { day: selectedDay, label: title.trim(), type: 'Post' }]);
    onAction(
      lang === 'fr'
        ? `Post Google planifié le ${selectedDay} pour ${businessName}`
        : `Google post scheduled for day ${selectedDay} (${businessName})`,
      'Posts',
    );
    setTitle('');
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-8 rounded-2xl border border-[#E5EAF1] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#16B8A6]" />
            <h2 className="font-display text-base font-bold text-[#14213D]">
              {lang === 'fr' ? 'Calendrier des publications Google' : 'Google Posts Calendar'}
            </h2>
          </div>
          <span className="font-mono-data text-xs font-semibold text-[#0E7A6E]">
            {posts.length} {lang === 'fr' ? 'posts planifiés' : 'scheduled'}
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-[#64748B] mb-2">
          {(lang === 'fr' ? ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']).map((d) => (
            <div key={d} className="py-1">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: 30 }).map((_, idx) => {
            const day = idx + 1;
            const dayPosts = posts.filter((p) => p.day === day);
            const active = selectedDay === day;
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`min-h-[62px] rounded-lg border p-1.5 text-left transition-colors flex flex-col justify-between ${
                  active
                    ? 'border-[#16B8A6] bg-[#F0FDFA]'
                    : 'border-[#E5EAF1] hover:bg-[#F7F9FC]'
                }`}
              >
                <span className="font-mono-data text-[11px] font-semibold text-[#14213D]">{day}</span>
                {dayPosts.length > 0 && (
                  <span className="block truncate rounded px-1.5 py-0.5 text-[10px] font-semibold bg-emerald-500/18 text-emerald-700 dark:text-emerald-300">
                    {dayPosts[dayPosts.length - 1].label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSchedule} className="xl:col-span-4 rounded-2xl border border-[#E5EAF1] bg-white p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <h3 className="font-display text-base font-bold text-[#14213D]">
            {lang === 'fr' ? `Planifier un post (jour ${selectedDay})` : `Schedule post (day ${selectedDay})`}
          </h3>
          <p className="text-xs text-[#64748B]">
            {lang === 'fr'
              ? 'Publiez des actualités, offres et événements optimisés pour votre fiche Google.'
              : 'Draft updates, offers, and events ready for your Google Business Profile.'}
          </p>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={lang === 'fr' ? 'Titre court de la publication...' : 'Short post headline...'}
            className="w-full rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#16B8A6]"
          />
        </div>
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#052E16] hover:bg-emerald-400 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>{lang === 'fr' ? 'Planifier & valider' : 'Schedule & Validate'}</span>
        </button>
      </form>
    </div>
  );
}

/* ── 3. REVIEWS INBOX ───────────────────────────────────────────────────── */
export function ReviewsInboxView({ lang, businessName, onAction }: ActionProps) {
  const [autoReply, setAutoReply] = useState(true);
  const [reviews, setReviews] = useState([
    {
      id: 'r1',
      author: 'Marie L.',
      stars: 5,
      text: lang === 'fr' ? 'Super accueil et service impeccable, je recommande !' : 'Warm welcome and spotless service, highly recommend!',
      reply: lang === 'fr' ? `Merci beaucoup Marie ! Toute l’équipe de ${businessName} vous remercie.` : `Thank you Marie! The ${businessName} team appreciates your visit.`,
      sent: true,
    },
    {
      id: 'r2',
      author: 'Thomas R.',
      stars: 4,
      text: lang === 'fr' ? 'Très bien, un peu d’attente ce midi mais qualité au rendez-vous.' : 'Great quality, slight wait at lunch but worth it.',
      reply: lang === 'fr' ? 'Merci Thomas pour votre retour, nous renforçons l’équipe aux heures de pointe.' : 'Thank you Thomas, we are expanding midday staffing to reduce wait times.',
      sent: false,
    },
    {
      id: 'r3',
      author: 'Sophie M.',
      stars: 5,
      text: lang === 'fr' ? 'Une adresse qu’on recommande les yeux fermés.' : 'Our go-to spot in the neighborhood.',
      reply: lang === 'fr' ? 'Merci Sophie ! À très bientôt.' : 'Thank you Sophie! See you soon.',
      sent: false,
    },
  ]);

  const sendReply = (id: string, author: string) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, sent: true } : r)));
    onAction(lang === 'fr' ? `Réponse envoyée à l’avis de ${author}` : `Reply sent to ${author}`, 'SEO');
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#E5EAF1] bg-white p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[#14213D]">
            {lang === 'fr' ? 'Boîte de réception des avis' : 'Customer Reviews Inbox'}
          </h2>
          <p className="text-xs text-[#64748B]">
            {lang === 'fr' ? 'Validez vos réponses avant envoi ou activez le mode automatique.' : 'Approve drafted replies or enable auto-reply.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setAutoReply((v) => !v);
            onAction(lang === 'fr' ? `Réponse auto avis : ${!autoReply ? 'activée' : 'désactivée'}` : `Auto-reply ${!autoReply ? 'enabled' : 'paused'}`, 'Plateforme');
          }}
          className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
            autoReply
              ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
              : 'border-[#E5EAF1] bg-[#F7F9FC] text-[#475569]'
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>{lang === 'fr' ? `Réponse auto : ${autoReply ? 'ON' : 'OFF'}` : `Auto-reply: ${autoReply ? 'ON' : 'OFF'}`}</span>
        </button>
      </div>

      <div className="space-y-3">
        {reviews.map((rev) => (
          <div key={rev.id} className="rounded-2xl border border-[#E5EAF1] bg-white p-5 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-sm text-[#14213D]">{rev.author}</p>
                <div className="mt-0.5 flex items-center gap-0.5 text-[#F4B942]">
                  {Array.from({ length: rev.stars }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
              {rev.sent ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {lang === 'fr' ? 'Répondu' : 'Replied'}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => sendReply(rev.id, rev.author)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-[#052E16] hover:bg-emerald-400"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{lang === 'fr' ? 'Envoyer la réponse' : 'Send reply'}</span>
                </button>
              )}
            </div>
            <p className="text-sm text-[#334155]">{rev.text}</p>
            <div className="rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] px-3.5 py-2.5 text-xs text-[#475569]">
              <strong className="text-[#14213D]">{lang === 'fr' ? 'Réponse : ' : 'Reply: '}</strong>
              {rev.reply}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── 4. COMPETITORS TRACKING ────────────────────────────────────────────── */
export function CompetitorsView({ lang, onAction }: ActionProps) {
  const gaps = [
    { label: lang === 'fr' ? 'Réservation en ligne' : 'Online booking', count: '8/10' },
    { label: lang === 'fr' ? 'Photos intérieures récentes' : 'Recent interior photos', count: '9/10' },
    { label: lang === 'fr' ? 'FAQ services détaillés' : 'Detailed service FAQ', count: '6/10' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-7 rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-[#16B8A6]" />
          <h2 className="font-display text-base font-bold text-[#14213D]">
            {lang === 'fr' ? 'Activité récente des concurrents (7j)' : 'Competitor Activity (7d)'}
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-3 tabular-nums">
          <div className="rounded-xl bg-[#F7F9FC] border border-[#E5EAF1] p-4">
            <p className="font-display text-2xl font-extrabold text-[#14213D]">+12</p>
            <p className="text-xs text-[#64748B]">{lang === 'fr' ? 'avis reçus' : 'new reviews'}</p>
          </div>
          <div className="rounded-xl bg-[#F7F9FC] border border-[#E5EAF1] p-4">
            <p className="font-display text-2xl font-extrabold text-[#14213D]">+5</p>
            <p className="text-xs text-[#64748B]">{lang === 'fr' ? 'photos ajoutées' : 'photos added'}</p>
          </div>
          <div className="rounded-xl bg-[#F7F9FC] border border-[#E5EAF1] p-4">
            <p className="font-display text-2xl font-extrabold text-[#14213D]">+2</p>
            <p className="text-xs text-[#64748B]">{lang === 'fr' ? 'posts publiés' : 'posts published'}</p>
          </div>
        </div>
        <div className="pt-2 divide-y divide-[#E5EAF1] text-xs sm:text-sm">
          <div className="py-2.5 flex justify-between">
            <span className="font-medium text-[#14213D]">{lang === 'fr' ? 'Le Studio Central' : 'Central Studio'}</span>
            <span className="text-[#0E7A6E] font-mono-data">234 → 246 avis</span>
          </div>
          <div className="py-2.5 flex justify-between">
            <span className="font-medium text-[#14213D]">{lang === 'fr' ? 'Atelier du Parc' : 'Parkside Atelier'}</span>
            <span className="text-[#64748B] font-mono-data">+3 photos · +1 post</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-4">
        <div className="flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-[#F4B942]" />
          <h3 className="font-display text-base font-bold text-[#14213D]">
            {lang === 'fr' ? 'Écarts à combler' : 'Gaps to close'}
          </h3>
        </div>
        <div className="space-y-2.5">
          {gaps.map((gap) => (
            <div key={gap.label} className="rounded-xl border border-[#E5EAF1] bg-[#F7F9FC] p-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#14213D]">{gap.label}</p>
                <p className="text-[11px] text-[#64748B]">
                  {lang === 'fr' ? `Présent chez ${gap.count} concurrents` : `Used by ${gap.count} competitors`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onAction(lang === 'fr' ? `Correction ajoutée : ${gap.label}` : `Gap queued: ${gap.label}`, 'SEO')}
                className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline shrink-0"
              >
                {lang === 'fr' ? 'Rattraper →' : 'Fix →'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
