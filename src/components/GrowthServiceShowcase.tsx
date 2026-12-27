import { useState } from 'react';
import {
  Star,
  Bell,
  MessageCircle,
  Mail,
  CalendarDays,
  ArrowRight,
  Check,
  Image as ImageIcon,
  Globe,
} from 'lucide-react';
import type { Lang, RouteState } from '../types/site';
import { ASSETS } from '../data/assets';
import { RevealBlock } from './SectionMotion';

interface CrmFullSuiteShowcaseProps {
  lang: Lang;
  onNavigate: (r: RouteState) => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

type SuiteTab = 'reviews' | 'messaging' | 'social';

export function CrmFullSuiteShowcase({
  lang,
  onNavigate,
  onOpenAuth,
}: CrmFullSuiteShowcaseProps) {
  const [suiteTab, setSuiteTab] = useState<SuiteTab>('reviews');
  const [reviewView, setReviewView] = useState<'reply' | 'visual' | 'alert'>('reply');
  const [msgView, setMsgView] = useState<'instagram' | 'messenger' | 'email'>('instagram');
  const [socialFocus, setSocialFocus] = useState<number>(0);

  const suiteTabs: Array<{ id: SuiteTab; icon: typeof Star; label: string }> = [
    {
      id: 'reviews',
      icon: Star,
      label: lang === 'fr' ? 'Avis & Réputation' : lang === 'es' ? 'Reseñas y Reputación' : 'Reviews & Reputation',
    },
    {
      id: 'messaging',
      icon: MessageCircle,
      label: lang === 'fr' ? 'Messages & E-mails' : lang === 'es' ? 'Mensajes y Correos' : 'Messages & Emails',
    },
    {
      id: 'social',
      icon: CalendarDays,
      label: lang === 'fr' ? 'Réseaux sociaux' : lang === 'es' ? 'Redes sociales' : 'Social Media',
    },
  ];

  const messages = {
    instagram: {
      channel: 'Instagram',
      who: 'Camille M.',
      incoming:
        lang === 'fr'
          ? 'Bonjour ! Avez-vous une place libre vendredi après-midi ?'
          : lang === 'es'
          ? '¡Hola! ¿Tenéis hueco libre el viernes por la tarde?'
          : 'Hi there! Do you have an opening Friday afternoon?',
      reply:
        lang === 'fr'
          ? 'Bonjour Camille ! Oui, 15h00 et 16h30 sont disponibles. Quel créneau préférez-vous ?'
          : lang === 'es'
          ? '¡Hola Camille! Sí, tenemos a las 15:00 y 16:30. ¿Qué hora te viene mejor?'
          : 'Hi Camille! Yes, 3:00 PM and 4:30 PM are open. Which time works best for you?',
    },
    messenger: {
      channel: 'Messenger',
      who: 'Laurent B.',
      incoming:
        lang === 'fr'
          ? 'Intervenez-vous aussi dans le quartier Saint-Clair pour un devis ?'
          : lang === 'es'
          ? '¿También atendéis en el barrio norte para presupuestos?'
          : 'Do you also cover Northside for free estimates?',
      reply:
        lang === 'fr'
          ? 'Avec plaisir ! Nous passons dans votre secteur dès mardi matin. Souhaitez-vous que l’on vous rappelle ?'
          : lang === 'es'
          ? '¡Por supuesto! Pasamos por tu zona el martes por la mañana. ¿Quieres que te llamemos?'
          : 'Gladly! Our team is in your neighborhood Tuesday morning. Shall we save you a slot?',
    },
    email: {
      channel: lang === 'fr' ? 'E-mail de suivi' : lang === 'es' ? 'Correo de seguimiento' : 'Follow-up email',
      who:
        lang === 'fr'
          ? 'Ancienne cliente · 3 mois après visite'
          : lang === 'es'
          ? 'Clienta anterior · 3 meses después'
          : 'Past client · 3 months later',
      incoming:
        lang === 'fr'
          ? 'Objet : Merci encore pour votre confiance — prêt pour votre prochain entretien ?'
          : lang === 'es'
          ? 'Asunto: Gracias por tu confianza — ¿lista para tu próxima revisión?'
          : 'Subject: Thank you again — ready for your seasonal check-in?',
      reply:
        lang === 'fr'
          ? '« Bonjour Nadia, nous espérons que tout fonctionne parfaitement chez vous. Si vous souhaitez planifier un passage cette saison, répondez simplement à ce message ! »'
          : lang === 'es'
          ? '«Hola Nadia, esperamos que todo siga genial. Si te apetece reservar tu visita esta temporada, responde a este correo.»'
          : '“Hi Nadia, we hope everything is running smoothly! If you would like to reserve a quick seasonal check-in, simply reply here.”',
    },
  };

  const weeks = [
    {
      title: lang === 'fr' ? 'Semaine 1' : lang === 'es' ? 'Semana 1' : 'Week 1',
      network: 'Google & Instagram',
      idea:
        lang === 'fr'
          ? 'Partager la photo d’une réalisation récente avec un mot chaleureux.'
          : lang === 'es'
          ? 'Compartir una foto real de un trabajo reciente.'
          : 'Share a fresh photo of a recent finished job.',
    },
    {
      title: lang === 'fr' ? 'Semaine 2' : lang === 'es' ? 'Semana 2' : 'Week 2',
      network: 'Facebook & Google',
      idea:
        lang === 'fr'
          ? 'Mettre en valeur un bel avis 5 étoiles reçu cette semaine.'
          : lang === 'es'
          ? 'Destacar una buena reseña de 5 estrellas.'
          : 'Highlight a favorite 5-star customer review.',
    },
    {
      title: lang === 'fr' ? 'Semaine 3' : lang === 'es' ? 'Semana 3' : 'Week 3',
      network: 'Instagram & LinkedIn',
      idea:
        lang === 'fr'
          ? 'Donner un conseil pratique de saison utile aux habitants.'
          : lang === 'es'
          ? 'Publicar un consejo útil de temporada.'
          : 'Post one quick, helpful seasonal tip.',
    },
    {
      title: lang === 'fr' ? 'Semaine 4' : lang === 'es' ? 'Semana 4' : 'Week 4',
      network: 'Google & Facebook',
      idea:
        lang === 'fr'
          ? 'Annoncer vos disponibilités ou une offre locale du mois.'
          : lang === 'es'
          ? 'Anunciar horarios o una oferta especial del mes.'
          : 'Share upcoming openings or a monthly offer.',
    },
  ];

  const activeMsg = messages[msgView];

  return (
    <RevealBlock variant="depth">
    <div className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-6 sm:p-8 shadow-sm">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#E5EAF1] dark:border-[#1D232D]">
        <div className="max-w-2xl">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#14213D] dark:text-white">
            {lang === 'fr'
              ? 'Avis, messages, e-mails et réseaux sociaux au même endroit'
              : lang === 'es'
              ? 'Reseñas, mensajes, correos y redes en un solo lugar'
              : 'Reviews, messages, emails, and social media in one calm home'}
          </h2>
          <p className="mt-1.5 text-sm text-[#64748B] dark:text-slate-400">
            {lang === 'fr'
              ? 'Une présentation concrète et simple de ce que votre CRM fait gagner à votre entreprise chaque semaine — sans aucun détail technique inutile.'
              : lang === 'es'
              ? 'Una vista práctica y sencilla de cómo tu CRM hace crecer tu negocio cada semana, sin tecnicismos.'
              : 'A clear, everyday view of how your CRM brings in warmer calls, 5-star trust, and repeat clients.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] p-1 rounded-xl shrink-0">
          {suiteTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSuiteTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  suiteTab === tab.id
                    ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                    : 'text-[#475569] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: REVIEWS & REPUTATION */}
      {suiteTab === 'reviews' && (
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setReviewView('reply')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                  reviewView === 'reply'
                    ? 'bg-[#F0FDFA] dark:bg-[#072220] border-[#16B8A6] text-[#0E7A6E] dark:text-[#2DD4BF]'
                    : 'border-[#E5EAF1] dark:border-[#1F2735] text-[#475569] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
                }`}
              >
                <Star className="h-3.5 w-3.5" />
                <span>{lang === 'fr' ? 'Réponse chaleureuse' : lang === 'es' ? 'Respuesta cercana' : 'Warm reply'}</span>
              </button>
              <button
                type="button"
                onClick={() => setReviewView('visual')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                  reviewView === 'visual'
                    ? 'bg-[#F0FDFA] dark:bg-[#072220] border-[#16B8A6] text-[#0E7A6E] dark:text-[#2DD4BF]'
                    : 'border-[#E5EAF1] dark:border-[#1F2735] text-[#475569] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                <span>{lang === 'fr' ? 'Avis en visuel social' : lang === 'es' ? 'Imagen para redes' : 'Social visual'}</span>
              </button>
              <button
                type="button"
                onClick={() => setReviewView('alert')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                  reviewView === 'alert'
                    ? 'bg-[#F0FDFA] dark:bg-[#072220] border-[#16B8A6] text-[#0E7A6E] dark:text-[#2DD4BF]'
                    : 'border-[#E5EAF1] dark:border-[#1F2735] text-[#475569] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
                }`}
              >
                <Bell className="h-3.5 w-3.5" />
                <span>{lang === 'fr' ? 'Alerte avis délicat' : lang === 'es' ? 'Alerta delicada' : 'Sensitive alert'}</span>
              </button>
            </div>

            {reviewView === 'reply' && (
              <div className="space-y-4">
                <div className="rounded-xl bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] p-5">
                  <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
                    Claire D. · {lang === 'fr' ? 'Avis Google · Hier' : lang === 'es' ? 'Reseña Google · Ayer' : 'Google Review · Yesterday'}
                  </p>
                  <p className="mt-1.5 text-amber-500 text-sm tracking-wide" aria-label="5 stars">
                    ★★★★★
                  </p>
                  <p className="mt-2 text-sm text-[#202B3C] dark:text-slate-200 leading-relaxed">
                    {lang === 'fr'
                      ? '« Accueil adorable, intervention rapide et travail impeccable. Je recommande vivement à tout le quartier ! »'
                      : lang === 'es'
                      ? '«Trato estupendo, visita rápida y trabajo impecable. ¡Lo recomiendo a todo el barrio!»'
                      : '“Warm welcome, fast visit, and spotless work. Happily recommending them to our whole neighborhood!”'}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F0FDFA] dark:bg-[#072220] border border-[#16B8A6]/30 p-5">
                  <p className="text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
                    {lang === 'fr' ? 'Réponse prête à valider en un clic' : lang === 'es' ? 'Respuesta lista en un clic' : 'Warm reply ready to approve'}
                  </p>
                  <p className="mt-2 text-sm text-[#202B3C] dark:text-slate-200 leading-relaxed">
                    {lang === 'fr'
                      ? '« Un grand merci Claire pour ce beau retour ! Toute l’équipe est ravie de vous avoir aidée. À très bientôt ! »'
                      : lang === 'es'
                      ? '«¡Muchas gracias Claire por tus palabras! Todo el equipo se alegra de haberte ayudado. ¡Hasta pronto!»'
                      : '“Thank you so much, Claire, for this lovely note! Our whole team is delighted we could help. See you next time!”'}
                  </p>
                </div>
              </div>
            )}

            {reviewView === 'visual' && (
              <div className="rounded-xl bg-[#0B1426] text-white p-7 sm:p-8 flex flex-col justify-between min-h-[240px]">
                <p className="text-xs font-semibold text-[#16B8A6]">
                  {lang === 'fr' ? 'Visuel prêt pour Instagram & Facebook' : lang === 'es' ? 'Imagen lista para Instagram y Facebook' : 'Ready-to-share social visual'}
                </p>
                <div className="my-4 space-y-2.5">
                  <p className="text-amber-400 text-lg tracking-wider" aria-label="5 stars">
                    ★★★★★
                  </p>
                  <p className="font-display text-xl sm:text-2xl font-bold leading-snug text-white">
                    {lang === 'fr'
                      ? '« Travail impeccable et sourire garanti dès la première visite. »'
                      : lang === 'es'
                      ? '«Trabajo impecable y sonrisa asegurada desde la primera visita.»'
                      : '“Spotless work and a warm smile from the very first visit.”'}
                  </p>
                </div>
                <p className="text-xs text-slate-300">
                  — Sophie L. · {lang === 'fr' ? 'Format carré & story inclus' : lang === 'es' ? 'Formato cuadrado y story' : 'Square & story formats ready'}
                </p>
              </div>
            )}

            {reviewView === 'alert' && (
              <div className="space-y-4">
                <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 p-5">
                  <p className="text-xs font-semibold text-[#B45309] dark:text-amber-400">
                    {lang === 'fr' ? 'Alerte immédiate · Avis 2 étoiles détecté' : lang === 'es' ? 'Aviso inmediato · Reseña de 2 estrellas' : 'Instant alert · 2-star review received'}
                  </p>
                  <p className="mt-2 text-sm text-[#202B3C] dark:text-slate-200 leading-relaxed">
                    {lang === 'fr'
                      ? '« Un peu d’attente au téléphone avant de confirmer mon créneau. »'
                      : lang === 'es'
                      ? '«Un poco de espera al teléfono antes de confirmar la cita.»'
                      : '“Slightly long wait on the phone before confirming my time slot.”'}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] p-5">
                  <p className="text-xs font-semibold text-[#14213D] dark:text-white">
                    {lang === 'fr' ? 'Réponse apaisante suggérée' : lang === 'es' ? 'Respuesta serena sugerida' : 'Calm suggested response'}
                  </p>
                  <p className="mt-2 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                    {lang === 'fr'
                      ? '« Merci pour votre retour sincère. Nous sommes désolés pour cette attente et restons joignables pour organiser votre prochaine visite en priorité. »'
                      : lang === 'es'
                      ? '«Gracias por tu sinceridad. Sentimos la espera y quedamos a tu disposición para darte prioridad en tu próxima visita.»'
                      : '“Thank you for sharing this honestly. We apologize for the wait and would love to prioritize your next visit personally.”'}
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-2.5 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap"
              >
                <span>{lang === 'fr' ? 'Activer mon CRM complet' : lang === 'es' ? 'Activar mi CRM completo' : 'Activate Full CRM'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate({ page: 'pricing' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] px-4 py-2.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                {lang === 'fr' ? 'Voir les formules' : lang === 'es' ? 'Ver planes' : 'See Plans'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl overflow-hidden bg-[#14213D] min-h-[240px]">
            <img
              src={ASSETS.serviceReviewsHero}
              alt={lang === 'fr' ? 'Dirigeante souriante consultant les avis positifs de ses clients' : 'Smiling local owner reading positive customer reviews'}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* TAB 2: MESSAGES & EMAILS */}
      {suiteTab === 'messaging' && (
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setMsgView('instagram')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                  msgView === 'instagram'
                    ? 'bg-[#F0FDFA] dark:bg-[#072220] border-[#16B8A6] text-[#0E7A6E] dark:text-[#2DD4BF]'
                    : 'border-[#E5EAF1] dark:border-[#1F2735] text-[#475569] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
                }`}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Instagram</span>
              </button>
              <button
                type="button"
                onClick={() => setMsgView('messenger')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                  msgView === 'messenger'
                    ? 'bg-[#F0FDFA] dark:bg-[#072220] border-[#16B8A6] text-[#0E7A6E] dark:text-[#2DD4BF]'
                    : 'border-[#E5EAF1] dark:border-[#1F2735] text-[#475569] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
                }`}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Messenger</span>
              </button>
              <button
                type="button"
                onClick={() => setMsgView('email')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                  msgView === 'email'
                    ? 'bg-[#F0FDFA] dark:bg-[#072220] border-[#16B8A6] text-[#0E7A6E] dark:text-[#2DD4BF]'
                    : 'border-[#E5EAF1] dark:border-[#1F2735] text-[#475569] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
                }`}
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{lang === 'fr' ? 'E-mails de suivi' : lang === 'es' ? 'Correos' : 'Follow-up emails'}</span>
              </button>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] p-5">
                <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
                  {activeMsg.channel} · {activeMsg.who}
                </p>
                <p className="mt-2 text-sm text-[#202B3C] dark:text-slate-200 leading-relaxed">{activeMsg.incoming}</p>
              </div>
              <div className="rounded-xl bg-[#F0FDFA] dark:bg-[#072220] border border-[#16B8A6]/30 p-5">
                <p className="text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
                  {lang === 'fr' ? 'Réponse chaleureuse prête en 10 secondes' : lang === 'es' ? 'Respuesta lista en 10 segundos' : 'Warm reply ready in seconds'}
                </p>
                <p className="mt-2 text-sm text-[#202B3C] dark:text-slate-200 leading-relaxed">{activeMsg.reply}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-2.5 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap"
              >
                <span>{lang === 'fr' ? 'Découvrir l’offre complète' : lang === 'es' ? 'Descubrir la solución' : 'Start Free Preview'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl overflow-hidden bg-[#14213D] min-h-[240px]">
            <img
              src={ASSETS.serviceMessagingHero}
              alt={lang === 'fr' ? 'Commerçante souriante répondant à ses messages clients' : lang === 'es' ? 'Propietaria local respondiendo mensajes de clientes' : 'Smiling shop owner replying to customer messages'}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* TAB 3: SOCIAL MEDIA */}
      {suiteTab === 'social' && (
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {weeks.map((wk, idx) => (
                <button
                  key={wk.title}
                  type="button"
                  onClick={() => setSocialFocus(idx)}
                  className={`text-left rounded-xl p-4 border transition-all duration-200 ${
                    socialFocus === idx
                      ? 'bg-[#14213D] dark:bg-[#0c1d21] text-white border-[#14213D] dark:border-[#16B8A6]'
                      : 'bg-[#F7F9FC] dark:bg-[#0D121A] text-[#202B3C] dark:text-slate-200 border-[#E5EAF1] dark:border-[#1F2735] hover:border-[#16B8A6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className={socialFocus === idx ? 'text-[#16B8A6]' : 'text-[#0E7A6E] dark:text-[#2DD4BF]'}>{wk.title}</span>
                    {socialFocus === idx && <Check className="h-3.5 w-3.5 text-[#16B8A6]" />}
                  </div>
                  <p className={`text-xs mt-1 ${socialFocus === idx ? 'text-slate-300' : 'text-[#64748B] dark:text-slate-400'}`}>
                    {wk.network}
                  </p>
                  <p className={`text-sm mt-2 leading-snug ${socialFocus === idx ? 'text-white' : 'text-[#202B3C] dark:text-slate-200'}`}>
                    {wk.idea}
                  </p>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#64748B] dark:text-slate-400">
                <Globe className="h-3.5 w-3.5 text-[#0E7A6E] dark:text-[#2DD4BF]" />
                <span>
                  {lang === 'fr'
                    ? 'Google · Facebook · Instagram · TikTok · LinkedIn · YouTube · X'
                    : lang === 'es'
                    ? 'Google · Facebook · Instagram · TikTok · LinkedIn · YouTube · X'
                    : 'Google · Facebook · Instagram · TikTok · LinkedIn · YouTube · X'}
                </span>
              </p>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-2.5 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap"
              >
                <span>{lang === 'fr' ? 'Préparer mon calendrier' : lang === 'es' ? 'Preparar mi calendario' : 'Plan My Month'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl overflow-hidden bg-[#14213D] min-h-[240px]">
            <img
              src={ASSETS.serviceSocialAccounts}
              alt={lang === 'fr' ? 'Deux associés organisant leur présence sociale autour d’un café' : lang === 'es' ? 'Dos socios planificando su presencia en redes sociales' : 'Two co-owners planning social presence over coffee'}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}
    </div>
    </RevealBlock>
  );
}
