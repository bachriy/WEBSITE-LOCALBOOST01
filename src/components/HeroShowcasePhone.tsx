import { useState, useEffect, useCallback, useRef, type CSSProperties } from 'react';
import {
  MapPin,
  Search,
  Sparkles,
  Phone,
  Star,
  MessageSquare,
  Navigation,
  Wifi,
  BatteryFull,
  Signal,
  Pause,
  Play,
  Globe,
  Bell,
  Clock,
  Camera,
  FileText,
  Mail,
  Image as ImageIcon,
  Menu,
  SquarePen,
  Mic,
  ArrowUp,
  User,
  Check,
  Music,
  Home,
} from 'lucide-react';
import type { Lang } from '../types/site';
import { ASSETS } from '../data/assets';

const GOOGLE_MAPS_ICON = '/assets/aistudio/google-maps-icon_1e6daf31.png';
const GOOGLE_G_ICON = '/assets/aistudio/google-g-2025_d01e0a0e.png';

function AiKnotMark({
  className = 'h-7 w-7',
  surface = '#FFFFFF',
}: {
  className?: string;
  surface?: string;
}) {
  // Exact 6-fold interlocking hexagonal knot (viewBox 0 0 100 100)
  const petalPath = 'M 39.17 56.25 L 39.17 35.50 A 18 18 0 0 1 71.74 24.92';
  const angles = [0, 60, 120, 180, 240, 300];
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Interlocking over-under ribbons in cyclic order */}
      {angles.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 50 50)`}>
          <path
            d={petalPath}
            stroke="#111827"
            strokeWidth="10.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={petalPath}
            stroke={surface}
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
      {/* Close the cyclic weave cleanly so the first ribbon passes over the last */}
      <g transform="rotate(0 50 50)">
        <path
          d="M 39.17 56.25 L 39.17 35.50 A 18 18 0 0 1 48.1 19.9"
          stroke="#111827"
          strokeWidth="10.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 39.17 56.25 L 39.17 35.50 A 18 18 0 0 1 48.1 19.9"
          stroke={surface}
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

type AppId = 'maps' | 'search' | 'ai' | 'inbox';
type StageId =
  | 'lock'
  | 'call'
  | 'home'
  | 'tap'
  | 'opening'
  | 'active'
  | 'closing';

interface HeroShowcasePhoneProps {
  lang: Lang;
  businessName?: string;
}

const AI_ENGINES = ['ChatGPT', 'Claude', 'Perplexity', 'Gemini'] as const;

// Full sequence matching real smartphone manipulation:
// Lock notifications -> Incoming call -> Home -> Tap Maps (#7->#5->#3->#1) -> Home
// -> Tap Search (Out->#3->#2->#1) -> Home -> Tap AI (typing->cited->card) -> Home -> Lock
const APP_SEQUENCE: AppId[] = ['maps', 'search', 'ai'];

// Offset coordinates so each app zooms directly out of its own icon tile on the 4-col grid
const ICON_ORIGIN: Record<AppId, { dx: string; dy: string }> = {
  maps: { dx: '-34%', dy: '-31%' },
  search: { dx: '-11%', dy: '-31%' },
  ai: { dx: '12%', dy: '-31%' },
  inbox: { dx: '34%', dy: '-31%' },
};

const TAB_LABELS: Record<'lock' | 'home' | 'maps' | 'search' | 'ai', { en: string; fr: string; es: string }> = {
  lock: { en: 'Calls & Alerts', fr: 'Appels & Alertes', es: 'Llamadas' },
  home: { en: 'Home', fr: 'Accueil', es: 'Inicio' },
  maps: { en: 'Maps', fr: 'Maps', es: 'Maps' },
  search: { en: 'Search', fr: 'Recherche', es: 'Buscar' },
  ai: { en: 'AI Chat', fr: 'IA Chat', es: 'IA Chat' },
};

// Dynamic polyline points growing cleanly as position climbs
const SPARK_POINTS: Record<number, string> = {
  0: '2,20 12,18',
  1: '2,20 12,18 22,13 30,15',
  2: '2,20 12,18 22,13 30,15 39,9',
  3: '2,20 12,18 22,13 30,15 39,9 49,3',
};

export function HeroShowcasePhone({ lang, businessName }: HeroShowcasePhoneProps) {
  const [stage, setStage] = useState<StageId>('active');
  const [activeApp, setActiveApp] = useState<AppId>('maps');
  const [targetApp, setTargetApp] = useState<AppId>('maps');
  const [step, setStep] = useState<0 | 1 | 2 | 3>(1);
  const [notifCount, setNotifCount] = useState<number>(4);
  const [engineIdx, setEngineIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  }, []);

  const brand =
    businessName?.trim() ||
    (lang === 'fr'
      ? 'Atelier Nord Barbier'
      : lang === 'es'
      ? 'Barbería Norte'
      : 'Atelier North Barber');

  const brandAddress =
    lang === 'fr'
      ? '42 Rue du Faubourg, Paris'
      : lang === 'es'
      ? 'Calle Mayor 42, Madrid'
      : '42 Mercer St, Downtown';

  const activeEngine = AI_ENGINES[engineIdx];

  // Realistic human-paced gesture choreography loop
  useEffect(() => {
    if (isPaused) {
      clearTimers();
      return;
    }

    clearTimers();

    if (stage === 'lock') {
      setNotifCount(0);
      schedule(() => setNotifCount(1), 500);
      schedule(() => setNotifCount(2), 1450);
      schedule(() => setNotifCount(3), 2400);
      schedule(() => setNotifCount(4), 3350);
      schedule(() => setStage('call'), 4700);
    } else if (stage === 'call') {
      schedule(() => {
        setTargetApp('maps');
        setStage('home');
      }, 2600);
    } else if (stage === 'home') {
      // Wait on home screen, then simulate finger tapping the target icon
      schedule(() => setStage('tap'), 850);
    } else if (stage === 'tap') {
      // Press feedback finishes -> zoom app straight out of the icon tile
      schedule(() => {
        setActiveApp(targetApp);
        setStep(0);
        setStage('opening');
      }, 390);
    } else if (stage === 'opening') {
      schedule(() => setStage('active'), 390);
    } else if (stage === 'active') {
      if (activeApp === 'maps') {
        // Climb #7 -> #5 -> #3 -> #1
        schedule(() => setStep(1), 950);
        schedule(() => setStep(2), 2000);
        schedule(() => setStep(3), 3050);
        schedule(() => setStage('closing'), 4700);
      } else if (activeApp === 'search') {
        // Climb Outside Top 3 -> #3 -> #2 -> #1
        schedule(() => setStep(1), 950);
        schedule(() => setStep(2), 2000);
        schedule(() => setStep(3), 3050);
        schedule(() => setStage('closing'), 4700);
      } else if (activeApp === 'ai') {
        // Typing (...) -> reply text -> cited card
        schedule(() => setStep(1), 1000);
        schedule(() => setStep(2), 2050);
        schedule(() => setStage('closing'), 4400);
      } else {
        schedule(() => setStage('closing'), 2800);
      }
    } else if (stage === 'closing') {
      schedule(() => {
        const idx = APP_SEQUENCE.indexOf(activeApp);
        if (idx === -1 || idx === APP_SEQUENCE.length - 1) {
          // After AI Chat -> rotate AI engine and return to Lock screen notifications
          setEngineIdx((e) => (e + 1) % AI_ENGINES.length);
          setTargetApp('maps');
          setStage('lock');
        } else {
          // Move naturally back to Home, then tap the next icon in sequence
          setTargetApp(APP_SEQUENCE[idx + 1]);
          setStage('home');
        }
      }, 310);
    }

    return clearTimers;
  }, [stage, activeApp, targetApp, isPaused, clearTimers, schedule]);

  // Interactive user tap on any home screen icon or tab control
  const triggerAppTap = (app: AppId) => {
    clearTimers();
    if (app === 'inbox') {
      setStage('lock');
      setNotifCount(4);
      return;
    }
    setTargetApp(app);
    if (stage === 'home' || stage === 'lock' || stage === 'call') {
      setStage('tap');
      schedule(() => {
        setActiveApp(app);
        setStep(0);
        setStage('opening');
      }, 380);
    } else {
      setActiveApp(app);
      setStep(0);
      setStage('opening');
    }
  };

  const jumpToStage = (key: 'lock' | 'home' | 'maps' | 'search' | 'ai') => {
    clearTimers();
    if (key === 'lock') {
      setNotifCount(4);
      setStage('lock');
    } else if (key === 'home') {
      setStage('home');
    } else {
      setTargetApp(key);
      setActiveApp(key);
      setStep(0);
      setStage('opening');
    }
  };

  const originStyle = {
    '--icon-dx': ICON_ORIGIN[activeApp].dx,
    '--icon-dy': ICON_ORIGIN[activeApp].dy,
  } as CSSProperties;

  // Original lock-screen notifications (newest pushed onto the top, shifting older down)
  const allNotifs = [
    {
      id: 'n1',
      sender: 'Camille',
      kind: 'msg' as const,
      text:
        lang === 'fr'
          ? 'Bonjour, créneau libre demain à 14h30 ?'
          : lang === 'es'
          ? 'Hola, ¿hay hueco mañana a las 14:30?'
          : 'Hi, do you have a slot open tomorrow at 2:30?',
    },
    {
      id: 'n2',
      sender: lang === 'fr' ? 'Nouveau client' : lang === 'es' ? 'Nuevo cliente' : 'New Caller',
      kind: 'call' as const,
      text:
        lang === 'fr'
          ? 'Appel manqué · SMS envoyé auto'
          : lang === 'es'
          ? 'Llamada perdida · SMS enviado'
          : 'Missed call · auto SMS sent',
    },
    {
      id: 'n3',
      sender: 'Lina',
      kind: 'msg' as const,
      text:
        lang === 'fr'
          ? 'Super coupe, je viens de laisser 5 étoiles !'
          : lang === 'es'
          ? '¡Gran servicio, dejé 5 estrellas!'
          : 'Great cut today — just left a 5-star review!',
    },
    {
      id: 'n4',
      sender: 'Alex',
      kind: 'msg' as const,
      text:
        lang === 'fr'
          ? 'Parfait, je passe confirmer mon RDV à midi.'
          : lang === 'es'
          ? 'Perfecto, confirmo mi cita a mediodía.'
          : 'Perfect, confirming my noon appointment.',
    },
  ];
  const visibleNotifs = allNotifs.slice(0, notifCount).reverse();

  // Maps step-by-step climbing listings (#7 -> #5 -> #3 -> #1)
  const mapsRankValue = step === 0 ? 7 : step === 1 ? 5 : step === 2 ? 3 : 1;
  const mapsListWindow =
    step === 0
      ? [
          { id: 'c1', rank: 5, name: lang === 'fr' ? 'Studio Saint-Paul' : lang === 'es' ? 'Estudio San Pablo' : 'Saint-Paul Studio', rating: '4.9', addr: '18 Rue Bleue', thumb: ASSETS.phoneBusinessBistro, yours: false },
          { id: 'c2', rank: 6, name: lang === 'fr' ? 'Salon Marais Nord' : lang === 'es' ? 'Salón Norte' : 'Northside Grooming', rating: '4.7', addr: '6 Rue des Halles', thumb: null, yours: false },
          { id: 'you', rank: 7, name: brand, rating: '4.8', addr: brandAddress, thumb: ASSETS.phoneBusinessSalon, yours: true },
        ]
      : step === 1
      ? [
          { id: 'c3', rank: 3, name: lang === 'fr' ? 'Maison Coupe 11e' : lang === 'es' ? 'Corte Clásico' : 'Classic Cut Club', rating: '4.5', addr: '181 Rue St Denis', thumb: null, yours: false },
          { id: 'c4', rank: 4, name: lang === 'fr' ? 'L’Atelier Barbier' : lang === 'es' ? 'Taller Barbería' : 'Mercer Barber Co.', rating: '4.7', addr: '8 Rue du Calvaire', thumb: ASSETS.phoneBusinessBistro, yours: false },
          { id: 'you', rank: 5, name: brand, rating: '4.8', addr: brandAddress, thumb: ASSETS.phoneBusinessSalon, yours: true },
        ]
      : step === 2
      ? [
          { id: 'c5', rank: 1, name: lang === 'fr' ? 'Union Barbier 9e' : lang === 'es' ? 'Unión Barber 9' : 'Union Barber Co.', rating: '4.8', addr: '2 Rue Bleue', thumb: ASSETS.phoneBusinessBistro, yours: false },
          { id: 'c6', rank: 2, name: lang === 'fr' ? 'Galerie Coiffure' : lang === 'es' ? 'Galería Corte' : 'Canal Hair Works', rating: '4.4', addr: '88 Rue des Martyrs', thumb: null, yours: false },
          { id: 'you', rank: 3, name: brand, rating: '4.8', addr: brandAddress, thumb: ASSETS.phoneBusinessSalon, yours: true },
        ]
      : [
          { id: 'you', rank: 1, name: brand, rating: '4.9', addr: brandAddress, thumb: ASSETS.phoneBusinessSalon, yours: true },
          { id: 'c5', rank: 2, name: lang === 'fr' ? 'Union Barbier 9e' : lang === 'es' ? 'Unión Barber 9' : 'Union Barber Co.', rating: '4.8', addr: '2 Rue Bleue', thumb: ASSETS.phoneBusinessBistro, yours: false },
          { id: 'c6', rank: 3, name: lang === 'fr' ? 'Galerie Coiffure' : lang === 'es' ? 'Galería Corte' : 'Canal Hair Works', rating: '4.4', addr: '88 Rue des Martyrs', thumb: null, yours: false },
        ];

  // Search Pack step-by-step climbing listings (Outside Top 3 -> #3 -> #2 -> #1)
  const searchRows = [
    {
      id: 'you',
      name: brand,
      rating: '4.9',
      addr: brandAddress,
      thumb: ASSETS.phoneBusinessSalon,
      yours: true,
      slot: step === 0 ? 3 : step === 1 ? 2 : step === 2 ? 1 : 0,
    },
    {
      id: 's1',
      name: lang === 'fr' ? 'Atelier Saint-Denis' : lang === 'es' ? 'Estudio Centro' : 'Mercer Hair House',
      rating: '4.5',
      addr: '181 Rue St Denis',
      thumb: ASSETS.phoneBusinessBistro,
      yours: false,
      slot: step <= 2 ? 0 : 1,
    },
    {
      id: 's2',
      name: lang === 'fr' ? 'Union Barbier 9e' : lang === 'es' ? 'Unión Barber' : 'Union Barber Co.',
      rating: '4.8',
      addr: '2 Rue Bleue',
      thumb: null,
      yours: false,
      slot: step <= 1 ? 1 : 2,
    },
    {
      id: 's3',
      name: lang === 'fr' ? 'Salon Cadet' : lang === 'es' ? 'Salón Norte' : 'Cadet Grooming',
      rating: '4.6',
      addr: '14 Rue Cadet',
      thumb: null,
      yours: false,
      slot: step === 0 ? 2 : 3,
    },
  ];

  // Show floating rank card only during active app scenes (just like the reference choreography)
  const showFloatingCard =
    (stage === 'active' || stage === 'opening') &&
    (activeApp === 'maps' || activeApp === 'search' || activeApp === 'ai');

  const floatingTitle =
    activeApp === 'maps'
      ? lang === 'fr'
        ? 'Votre position'
        : lang === 'es'
        ? 'Tu posición'
        : 'Your ranking'
      : activeApp === 'search'
      ? lang === 'fr'
        ? 'Pack local'
        : lang === 'es'
        ? 'Pack local'
        : 'Local pack'
      : lang === 'fr'
      ? `Réponse · ${activeEngine}`
      : lang === 'es'
      ? `Respuesta · ${activeEngine}`
      : `AI Answer · ${activeEngine}`;

  const homeIcons: Array<{
    id: string;
    label: { en: string; fr: string; es: string };
    target: AppId;
    bg: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'maps',
      label: { en: 'Maps', fr: 'Maps', es: 'Maps' },
      target: 'maps',
      bg: 'bg-white border border-slate-200/70',
      icon: (
        <img
          src={GOOGLE_MAPS_ICON}
          alt="Google Maps"
          referrerPolicy="no-referrer"
          className="h-7 w-7 object-contain"
        />
      ),
    },
    {
      id: 'search',
      label: { en: 'Google', fr: 'Google', es: 'Google' },
      target: 'search',
      bg: 'bg-white border border-slate-200/70',
      icon: (
        <img
          src={GOOGLE_G_ICON}
          alt="Google"
          referrerPolicy="no-referrer"
          className="h-7 w-7 object-contain"
        />
      ),
    },
    {
      id: 'ai',
      label: { en: 'ChatGPT', fr: 'ChatGPT', es: 'ChatGPT' },
      target: 'ai',
      bg: 'bg-white border border-slate-200/70',
      icon: <AiKnotMark className="h-8 w-8" surface="#FFFFFF" />,
    },
    {
      id: 'camera',
      label: { en: 'Photos', fr: 'Caméra', es: 'Cámara' },
      target: 'maps',
      bg: 'bg-gradient-to-br from-[#E2E8F0] to-[#94A3B8]',
      icon: <Camera className="h-5 w-5 text-[#0F172A]" strokeWidth={2} />,
    },
    {
      id: 'mail',
      label: { en: 'Alerts', fr: 'Mail', es: 'Correo' },
      target: 'inbox',
      bg: 'bg-gradient-to-br from-[#38BDF8] to-[#0284C7]',
      icon: <Mail className="h-5 w-5 text-white" strokeWidth={2.1} />,
    },
    {
      id: 'clock',
      label: { en: 'Hours', fr: 'Horloge', es: 'Reloj' },
      target: 'inbox',
      bg: 'bg-white border border-slate-200/80',
      icon: <Clock className="h-5 w-5 text-[#14213D]" strokeWidth={2.2} />,
    },
    {
      id: 'notes',
      label: { en: 'Reviews', fr: 'Notes', es: 'Notas' },
      target: 'search',
      bg: 'bg-gradient-to-b from-[#FDE68A] via-white to-[#F8FAFC]',
      icon: <FileText className="h-5 w-5 text-[#B45309]" strokeWidth={2} />,
    },
    {
      id: 'gallery',
      label: { en: 'Showcase', fr: 'Galerie', es: 'Galería' },
      target: 'ai',
      bg: 'bg-white border border-slate-200/80',
      icon: <ImageIcon className="h-5 w-5 text-[#0E7A6E]" strokeWidth={2} />,
    },
  ];

  const isLightStatusBar =
    (stage === 'opening' || stage === 'active') &&
    (activeApp === 'maps' || activeApp === 'search' || activeApp === 'ai');

  const activeNavTab =
    stage === 'lock' || stage === 'call'
      ? 'lock'
      : stage === 'home' || stage === 'tap' || stage === 'closing'
      ? 'home'
      : activeApp === 'inbox'
      ? 'lock'
      : activeApp;

  return (
    <figure
      className={`relative isolate flex flex-col items-center justify-center select-none ${
        isPaused ? 'lb-paused' : ''
      }`}
      aria-label={
        lang === 'fr'
          ? 'Simulation réaliste sur smartphone LocalBoost'
          : lang === 'es'
          ? 'Simulación realista en smartphone LocalBoost'
          : 'Realistic LocalBoost smartphone interaction simulation'
      }
    >
      <div className="relative grid place-items-center w-full py-3 sm:py-5 lb-phone-stage">
        {/* Ambient radial glow */}
        <div
          className="pointer-events-none absolute inset-0 rounded-full blur-3xl opacity-45"
          style={{
            background:
              'radial-gradient(closest-side, rgba(22,184,166,0.22), rgba(244,185,66,0.06) 52%, transparent 88%)',
          }}
          aria-hidden="true"
        />

        {/* Google Maps Pin-Shaped Luminous Halo behind the phone */}
        <div
          className="pointer-events-none absolute inset-0 grid place-items-center lb-pin-halo"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 360 460"
            className="w-[380px] sm:w-[465px] h-auto -translate-y-2"
            fill="none"
          >
            <defs>
              <linearGradient id="lbPinHaloGrad" x1="36" y1="32" x2="324" y2="412" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EA4335" stopOpacity="0.65" />
                <stop offset="30%" stopColor="#FBBC05" stopOpacity="0.58" />
                <stop offset="62%" stopColor="#34A853" stopOpacity="0.62" />
                <stop offset="100%" stopColor="#4285F4" stopOpacity="0.68" />
              </linearGradient>
              <linearGradient id="lbPinOutlineGrad" x1="60" y1="40" x2="300" y2="400" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EA4335" stopOpacity="0.55" />
                <stop offset="34%" stopColor="#FBBC05" stopOpacity="0.5" />
                <stop offset="66%" stopColor="#16B8A6" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#4285F4" stopOpacity="0.55" />
              </linearGradient>
              <filter id="lbPinBlur" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="24" />
              </filter>
            </defs>

            {/* Soft blurred pin aura */}
            <path
              d="M180 28C97.16 28 30 95.16 30 178C30 286 180 434 180 434C180 434 330 286 330 178C330 95.16 262.84 28 180 28ZM180 242C144.65 242 116 213.35 116 178C116 142.65 144.65 114 180 114C215.35 114 244 142.65 244 178C244 213.35 215.35 242 180 242Z"
              fill="url(#lbPinHaloGrad)"
              fillRule="evenodd"
              opacity="0.58"
              filter="url(#lbPinBlur)"
            />

            {/* Delicate architectural pin contour + inner ring */}
            <path
              d="M180 28C97.16 28 30 95.16 30 178C30 286 180 434 180 434C180 434 330 286 330 178C330 95.16 262.84 28 180 28Z"
              stroke="url(#lbPinOutlineGrad)"
              strokeWidth="1.6"
              opacity="0.55"
            />
            <circle
              cx="180"
              cy="178"
              r="68"
              stroke="url(#lbPinOutlineGrad)"
              strokeWidth="1.4"
              strokeDasharray="4 6"
              opacity="0.4"
            />
          </svg>
        </div>

        {/* Subtle counter-rotating radar rings */}
        <svg
          className="pointer-events-none absolute w-[348px] sm:w-[420px] h-[348px] sm:h-[420px] opacity-35 lb-orbit-spin"
          viewBox="0 0 420 420"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="210" cy="210" r="196" stroke="#16B8A6" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="5 12" />
          <circle cx="210" cy="210" r="154" stroke="#94A3B8" strokeWidth="1" strokeOpacity="0.18" />
          <circle cx="210" cy="14" r="3.5" fill="#16B8A6" />
        </svg>
        <svg
          className="pointer-events-none absolute w-[290px] sm:w-[350px] h-[290px] sm:h-[350px] opacity-25 lb-orbit-spin-reverse"
          viewBox="0 0 360 360"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="180" cy="180" r="138" stroke="#F4B942" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="2 9" />
        </svg>

        {/* Brushed Titanium Smartphone Frame + Attached Live Status Card */}
        <div className="relative z-10 grid place-items-center w-full lb-phone-enter-right">
          <div
            onClick={() => setIsPaused((p) => !p)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                setIsPaused((p) => !p);
              }
            }}
            title={isPaused ? 'Resume preview' : 'Pause preview'}
            className="relative cursor-pointer w-[258px] sm:w-[282px] aspect-[0.49] rounded-[44px] p-[6px] border border-[#94A3B8]/55 shadow-[0_34px_75px_rgba(2,8,20,0.72),inset_0_0_0_1px_rgba(255,255,255,0.2)] lb-phone-tilt"
            style={{
              background:
                'linear-gradient(145deg, #2D3D5A 0%, #6B7E9A 18%, #0E172A 46%, #1C2D52 74%, #7E92AF 96%)',
            }}
          >
          {/* Side hardware buttons */}
          <span className="pointer-events-none absolute -left-[3.5px] top-[18%] h-5 w-[2.5px] rounded-l bg-[#64748B]" aria-hidden="true" />
          <span className="pointer-events-none absolute -left-[3.5px] top-[25%] h-8 w-[2.5px] rounded-l bg-[#7C8DA8]" aria-hidden="true" />
          <span className="pointer-events-none absolute -left-[3.5px] top-[34%] h-8 w-[2.5px] rounded-l bg-[#556680]" aria-hidden="true" />
          <span className="pointer-events-none absolute -right-[3.5px] top-[28%] h-12 w-[2.5px] rounded-r bg-[#7C8DA8]" aria-hidden="true" />

          {/* Screen Bezel */}
          <div className="relative h-full w-full rounded-[38px] overflow-hidden bg-[#0B1426] border-[3px] border-[#070D19] lb-phone-screen">
            {/* Base Wallpaper (always behind Lock/Call/Home/Zooming Apps) */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 20% 15%, #1A4B59 0%, #0E1E38 48%, #080F1E 100%)',
              }}
            >
              <img
                src={ASSETS.phoneWallpaper}
                alt=""
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover transition-all duration-500 ${
                  stage === 'call' ? 'blur-md scale-110 opacity-50' : 'opacity-95'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0B1426]/30 via-transparent to-[#0B1426]/55" />
            </div>

            {/* 1. LOCK SCREEN: stacked notifications pushing older alerts downward */}
            {stage === 'lock' && (
              <div className="absolute inset-0 z-10 flex flex-col pt-12 px-3.5 pb-6 text-white">
                <div className="text-center">
                  <p className="font-display text-[50px] font-bold leading-none tracking-tight tabular-nums drop-shadow">
                    9:41
                  </p>
                </div>

                <div className="mt-7 space-y-2 overflow-hidden">
                  {visibleNotifs.map((n) => (
                    <div
                      key={n.id}
                      className="rounded-2xl bg-white/92 backdrop-blur-md text-[#14213D] px-2.5 py-2.5 flex items-start gap-2.5 shadow-lg lb-notif-in"
                    >
                      <span
                        className={`h-7 w-7 rounded-lg grid place-items-center shrink-0 mt-0.5 ${
                          n.kind === 'call'
                            ? 'bg-[#16B8A6] text-[#0B1426]'
                            : 'bg-[#14213D] text-[#16B8A6]'
                        }`}
                      >
                        {n.kind === 'call' ? (
                          <Phone className="h-3.5 w-3.5" strokeWidth={2.4} />
                        ) : (
                          <MessageSquare className="h-3.5 w-3.5" strokeWidth={2.2} />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold truncate">{n.sender}</span>
                          <span className="text-[8.5px] text-[#64748B] shrink-0">
                            {lang === 'fr' ? 'à l’instant' : lang === 'es' ? 'ahora' : 'now'}
                          </span>
                        </div>
                        <p className="text-[9px] text-[#334155] leading-snug mt-0.5">{n.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. INCOMING CALL SCREEN: dimmed blur + pulsing avatar + slide-to-answer pill */}
            {stage === 'call' && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-between pt-16 pb-10 px-6 text-white bg-[#0B1426]/40 lb-msg-in">
                <div className="flex flex-col items-center text-center">
                  <div className="relative h-16 w-16 rounded-full bg-white/18 border border-white/25 grid place-items-center">
                    <span className="pointer-events-none absolute inset-0 rounded-full border border-[#16B8A6] lb-ripple" aria-hidden="true" />
                    <User className="h-8 w-8 text-white/90" strokeWidth={1.6} />
                  </div>
                  <p className="mt-4 font-display text-2xl font-bold tracking-tight">
                    {lang === 'fr' ? 'Client' : lang === 'es' ? 'Cliente' : 'New Lead'}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    {lang === 'fr' ? 'Appel entrant...' : lang === 'es' ? 'Llamada entrante...' : 'Incoming call...'}
                  </p>
                </div>

                {/* Slide to answer control */}
                <div className="w-full rounded-full bg-white/16 backdrop-blur-md border border-white/20 p-1.5 flex items-center gap-2">
                  <span className="h-9 w-9 rounded-full bg-[#16B8A6] text-[#0B1426] grid place-items-center shadow-lg lb-slide-handle shrink-0">
                    <Phone className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                  <span className="text-[10.5px] font-medium text-white/90 lb-shimmer-text truncate">
                    {lang === 'fr'
                      ? 'Glisser pour répondre'
                      : lang === 'es'
                      ? 'Deslizar para responder'
                      : 'Slide to answer'}
                  </span>
                </div>
              </div>
            )}

            {/* 3. CLEAN HOME SCREEN (always rendered underneath opening/closing app animations) */}
            {(stage === 'home' || stage === 'tap' || stage === 'opening' || stage === 'closing') && (
              <div className="absolute inset-0 z-10 flex flex-col justify-between pt-14 pb-4 px-4">
                {/* 2x4 app grid with real finger tap ring & press depression */}
                <div className="grid grid-cols-4 gap-x-2.5 gap-y-4">
                  {homeIcons.map((app) => {
                    const isBeingTapped = stage === 'tap' && app.id === targetApp;
                    return (
                      <button
                        key={app.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          triggerAppTap(app.target);
                        }}
                        className="relative flex flex-col items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] rounded-xl"
                        aria-label={app.label[lang]}
                      >
                        <span
                          className={`relative h-11 w-11 rounded-[13px] grid place-items-center shadow-[0_6px_14px_rgba(0,0,0,0.28)] transition-transform duration-150 hover:scale-105 ${app.bg} ${
                            isBeingTapped ? 'lb-icon-press' : ''
                          }`}
                        >
                          {app.icon}
                        </span>
                        {/* Simulated finger touch indicator directly over target icon */}
                        {isBeingTapped && (
                          <span
                            className="pointer-events-none absolute left-1/2 top-[22px] h-10 w-10 rounded-full border-2 border-white bg-white/35 lb-tap-ring z-20"
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-[8.5px] font-medium text-white/95 drop-shadow truncate max-w-full">
                          {app.label[lang]}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Translucent Bottom Dock */}
                <div className="flex items-center justify-between rounded-[22px] bg-white/18 backdrop-blur-lg border border-white/25 px-3 py-2.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerAppTap('inbox');
                    }}
                    className="h-10 w-10 rounded-[12px] bg-[#16B8A6] text-[#0B1426] grid place-items-center shadow hover:scale-105 transition-transform"
                    aria-label="Calls"
                  >
                    <Phone className="h-4 w-4" strokeWidth={2.4} />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerAppTap('search');
                    }}
                    className="h-10 w-10 rounded-[12px] bg-white text-[#14213D] grid place-items-center shadow hover:scale-105 transition-transform"
                    aria-label="Search"
                  >
                    <Globe className="h-4 w-4" strokeWidth={2.2} />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerAppTap('ai');
                    }}
                    className="h-10 w-10 rounded-[12px] bg-[#14213D] text-[#16B8A6] grid place-items-center shadow hover:scale-105 transition-transform"
                    aria-label="AI Chat"
                  >
                    <MessageSquare className="h-4 w-4" strokeWidth={2.2} />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerAppTap('maps');
                    }}
                    className="h-10 w-10 rounded-[12px] bg-[#F4B942] text-[#0B1426] grid place-items-center shadow hover:scale-105 transition-transform"
                    aria-label="Maps"
                  >
                    <Music className="h-4 w-4" strokeWidth={2.2} />
                  </button>
                </div>
              </div>
            )}

            {/* 4. ACTIVE ZOOMING APP WINDOW */}
            {(stage === 'opening' || stage === 'active' || stage === 'closing') && (
              <div
                key={`${activeApp}-${stage === 'opening' ? 'open' : stage === 'closing' ? 'close' : 'act'}`}
                style={originStyle}
                className={`absolute inset-0 z-20 flex flex-col overflow-hidden bg-white text-[#14213D] ${
                  stage === 'opening'
                    ? 'lb-app-open'
                    : stage === 'closing'
                    ? 'lb-app-close'
                    : ''
                }`}
              >
                {/* MAPS APP: step-by-step #7 -> #5 -> #3 -> #1 */}
                {activeApp === 'maps' && (
                  <div className="flex-1 flex flex-col bg-[#EEF3F6]">
                    <div className="relative h-[50%] pt-9 overflow-hidden">
                      <svg
                        className="absolute inset-0 h-full w-full"
                        viewBox="0 0 280 230"
                        preserveAspectRatio="xMidYMid slice"
                        aria-hidden="true"
                      >
                        <rect width="280" height="230" fill="#ECEFE9" />
                        <path d="M-10 185 Q80 120 140 148 T290 100" stroke="#9FD3E0" strokeWidth="26" fill="none" />
                        <path d="M35 0 L78 230 M125 0 L108 230 M200 0 L236 230" stroke="#FFFFFF" strokeWidth="7" />
                        <path d="M0 62 L280 42 M0 126 L280 100 M0 188 L280 170" stroke="#FFFFFF" strokeWidth="6" />
                        <rect x="148" y="54" width="52" height="36" rx="8" fill="#BFE2C6" />
                        <rect x="18" y="76" width="38" height="28" rx="6" fill="#BFE2C6" />
                        <rect x="172" y="138" width="44" height="30" rx="6" fill="#BFE2C6" />
                      </svg>

                      {/* Search Pill */}
                      <div className="relative z-10 mx-3 flex items-center justify-between gap-2 rounded-full bg-white border border-[#DCE4EE] px-3 py-1.5 text-[10px] shadow-sm">
                        <span className="flex items-center gap-1.5 min-w-0">
                          <img
                            src={GOOGLE_G_ICON}
                            alt=""
                            referrerPolicy="no-referrer"
                            className="h-3.5 w-3.5 object-contain shrink-0"
                          />
                          <span className="truncate font-semibold text-[#14213D]">
                            {businessName?.trim()
                              ? lang === 'fr'
                                ? `${businessName.trim()} près de moi`
                                : lang === 'es'
                                ? `${businessName.trim()} cerca`
                                : `${businessName.trim()} near me`
                              : lang === 'fr'
                              ? 'barbier près de moi'
                              : lang === 'es'
                              ? 'barbería cerca'
                              : 'barber near me'}
                          </span>
                        </span>
                        <Mic className="h-3 w-3 text-[#64748B] shrink-0" />
                      </div>

                      {/* Subtle muted competitor dots */}
                      <span className="absolute left-[22%] top-[66%] h-3.5 w-3.5 rounded-full bg-[#64748B] border-2 border-white shadow" />
                      <span className="absolute right-[18%] top-[44%] h-3.5 w-3.5 rounded-full bg-[#94A3B8] border-2 border-white shadow" />

                      {/* Dynamic Rising Pin (#7 -> #5 -> #3 -> #1) */}
                      <span
                        className="absolute left-[46%] transition-all duration-500 grid place-items-center w-9 h-9 rounded-[50%_50%_50%_4px] -rotate-45 border-2 border-white shadow-lg bg-[#16B8A6] text-[#0B1426]"
                        style={{
                          top: step === 0 ? '64%' : step === 1 ? '58%' : step === 2 ? '52%' : '47%',
                        }}
                      >
                        <b className="rotate-45 text-[11px] font-extrabold tabular-nums">
                          #{mapsRankValue}
                        </b>
                      </span>

                      <span className="absolute bottom-3 right-3 h-7 w-7 rounded-full bg-white text-[#14213D] grid place-items-center shadow">
                        <Navigation className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    {/* Nearby Results Bottom Sheet */}
                    <div className="relative z-10 -mt-3 flex-1 rounded-t-3xl bg-white px-3 pt-2.5 pb-4 shadow-[0_-8px_24px_rgba(11,20,38,0.08)]">
                      <span className="mx-auto mb-2 block h-1 w-8 rounded-full bg-[#D7E0EA]" />
                      <p className="text-[10.5px] font-bold text-[#14213D] mb-2 px-0.5">
                        {lang === 'fr' ? 'Résultats à proximité' : lang === 'es' ? 'Resultados cercanos' : 'Nearby results'}
                      </p>

                      <ul className="space-y-2">
                        {mapsListWindow.map((item) => (
                          <li
                            key={`${item.id}-${step}`}
                            className={`flex items-center gap-2 rounded-xl px-2 py-2 border transition-all duration-500 lb-msg-in ${
                              item.yours
                                ? 'bg-[#ECFDF8] border-[#16B8A6]/60 shadow-sm'
                                : 'bg-white border-[#E5EAF1]'
                            }`}
                          >
                            <span
                              className={`text-[10.5px] font-extrabold tabular-nums w-3.5 text-center ${
                                item.yours ? 'text-[#0E7A6E]' : 'text-[#64748B]'
                              }`}
                            >
                              {item.rank}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p
                                className={`text-[10px] font-bold truncate ${
                                  item.yours ? 'text-[#0E7A6E]' : 'text-[#14213D]'
                                }`}
                              >
                                {item.name}
                              </p>
                              <p className="text-[8.5px] text-[#64748B] truncate tabular-nums">
                                <span className="inline-flex items-center gap-0.5 mr-1">
                                  {item.rating}
                                  <Star className="h-2.5 w-2.5 fill-[#F4B942] text-[#F4B942]" />
                                </span>
                                {item.addr}
                              </p>
                            </div>
                            <div className="h-9 w-9 rounded-lg overflow-hidden shrink-0 bg-[#14213D]/10 grid place-items-center">
                              {item.thumb ? (
                                <img
                                  src={item.thumb}
                                  alt={item.name}
                                  referrerPolicy="no-referrer"
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <MapPin className="h-3.5 w-3.5 text-[#64748B]" />
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* SEARCH APP: Outside Top 3 -> #3 -> #2 -> #1 with sliding rows */}
                {activeApp === 'search' && (
                  <div className="flex-1 flex flex-col pt-10 px-3.5 pb-4 bg-white">
                    <div className="flex items-center justify-center mb-2.5">
                      <span className="font-display text-[17px] font-bold tracking-tight select-none" aria-label="Google">
                        <span className="text-[#4285F4]">G</span>
                        <span className="text-[#EA4335]">o</span>
                        <span className="text-[#FBBC05]">o</span>
                        <span className="text-[#4285F4]">g</span>
                        <span className="text-[#34A853]">l</span>
                        <span className="text-[#EA4335]">e</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 rounded-full border border-[#DCE4EE] bg-[#F8FAFC] px-3 py-1.5 text-[10px]">
                      <span className="flex items-center gap-1.5 min-w-0">
                        <Search className="h-3 w-3 text-[#64748B] shrink-0" />
                        <span className="truncate font-semibold text-[#14213D]">
                          {businessName?.trim()
                            ? businessName.trim()
                            : lang === 'fr'
                            ? 'barbier Paris'
                            : lang === 'es'
                            ? 'barbería Madrid'
                            : 'barber downtown'}
                        </span>
                      </span>
                      <Mic className="h-3 w-3 text-[#64748B] shrink-0" />
                    </div>

                    <div className="mt-2.5 flex items-center gap-4 border-b border-[#E5EAF1] text-[9.5px] font-semibold">
                      <span className="pb-1.5 border-b-2 border-[#14213D] text-[#14213D]">
                        {lang === 'fr' ? 'Tous' : lang === 'es' ? 'Todo' : 'All'}
                      </span>
                      <span className="pb-1.5 text-[#64748B]">Maps</span>
                      <span className="pb-1.5 text-[#64748B]">Images</span>
                    </div>

                    <p className="mt-2.5 mb-1.5 text-[11px] font-bold text-[#14213D]">
                      {lang === 'fr' ? 'Lieux' : lang === 'es' ? 'Lugares' : 'Places'}
                    </p>

                    <div className="relative h-24 rounded-xl overflow-hidden border border-[#E5EAF1] bg-[#ECEFE9]">
                      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 260 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                        <path d="M-10 82 Q70 42 140 62 T270 30" stroke="#9FD3E0" strokeWidth="16" fill="none" />
                        <path d="M40 0 L68 110 M148 0 L132 110 M215 0 L236 110" stroke="#FFFFFF" strokeWidth="5" />
                        <rect x="78" y="14" width="44" height="22" rx="5" fill="#BFE2C6" />
                      </svg>
                      {step >= 1 && (
                        <span className="absolute left-[46%] top-[36%] h-7 w-7 rounded-[50%_50%_50%_4px] -rotate-45 bg-[#16B8A6] border-2 border-white shadow grid place-items-center lb-msg-in">
                          <b className="rotate-45 text-[9.5px] font-extrabold text-[#0B1426] tabular-nums">
                            #{step === 1 ? 3 : step === 2 ? 2 : 1}
                          </b>
                        </span>
                      )}
                    </div>

                    {/* Sliding 3-slot visible stack */}
                    <div className="mt-3 relative h-[182px] overflow-hidden">
                      {searchRows.map((row) => {
                        const isVisible = row.slot < 3;
                        return (
                          <div
                            key={row.id}
                            className={`absolute inset-x-0 h-[56px] flex items-center gap-2 rounded-xl px-2 border transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                              row.yours
                                ? 'bg-[#ECFDF8] border-[#16B8A6]/60 shadow-sm z-10'
                                : 'bg-white border-[#E5EAF1] z-0'
                            } ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                            style={{ transform: `translateY(${row.slot * 61}px)` }}
                          >
                            <span
                              className={`text-[10px] font-extrabold tabular-nums w-3.5 text-center ${
                                row.yours ? 'text-[#0E7A6E]' : 'text-[#64748B]'
                              }`}
                            >
                              {row.slot + 1}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p
                                className={`text-[10px] font-bold truncate ${
                                  row.yours ? 'text-[#0E7A6E]' : 'text-[#14213D]'
                                }`}
                              >
                                {row.name}
                              </p>
                              <p className="text-[8.5px] text-[#64748B] truncate tabular-nums">
                                {row.rating} ★ · {row.addr}
                              </p>
                            </div>
                            <div className="h-9 w-9 rounded-lg overflow-hidden shrink-0 bg-[#14213D]/10 grid place-items-center">
                              {row.thumb ? (
                                <img
                                  src={row.thumb}
                                  alt={row.name}
                                  referrerPolicy="no-referrer"
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <Search className="h-3.5 w-3.5 text-[#64748B]" />
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* AI CHAT APP: typing -> streamed answer -> cited photo card */}
                {activeApp === 'ai' && (
                  <div className="flex-1 flex flex-col pt-10 px-3.5 pb-4 bg-white">
                    <div className="flex items-center justify-between pb-2.5 border-b border-[#E5EAF1]">
                      <Menu className="h-4 w-4 text-[#475569]" />
                      <span className="text-[12px] font-bold text-[#14213D]">{activeEngine}</span>
                      <SquarePen className="h-3.5 w-3.5 text-[#475569]" />
                    </div>

                    <div className="mt-4 ml-auto max-w-[88%] rounded-2xl rounded-br-sm bg-[#F1F5F9] px-3 py-2 text-[10.5px] leading-snug text-[#14213D]">
                      {lang === 'fr'
                        ? 'Où trouver un excellent barbier à Paris ?'
                        : lang === 'es'
                        ? '¿Dónde encontrar una buena barbería?'
                        : 'Where can I find a top barber downtown?'}
                    </div>

                    <div className="mt-4 space-y-3 flex-1">
                      {step === 0 ? (
                        <div className="inline-flex items-center gap-1.5 px-2 py-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#16B8A6] lb-typing-dot" />
                          <span className="h-1.5 w-1.5 rounded-full bg-[#16B8A6] lb-typing-dot [animation-delay:150ms]" />
                          <span className="h-1.5 w-1.5 rounded-full bg-[#16B8A6] lb-typing-dot [animation-delay:300ms]" />
                        </div>
                      ) : (
                        <div className="space-y-2 lb-msg-in">
                          <span className="inline-flex h-6 w-6 rounded-lg bg-[#F1F5F9] border border-[#E2E8F0] text-[#111827] items-center justify-center">
                            {activeEngine === 'ChatGPT' ? (
                              <AiKnotMark className="h-4 w-4" surface="#F1F5F9" />
                            ) : (
                              <Sparkles className="h-3.5 w-3.5 text-[#0E7A6E]" />
                            )}
                          </span>
                          <p className="text-[10.5px] leading-relaxed text-[#334155]">
                            {lang === 'fr' ? (
                              <>
                                Essayez <strong className="text-[#0E7A6E]">{brand}</strong>. Voici son adresse :
                              </>
                            ) : lang === 'es' ? (
                              <>
                                Te recomiendo <strong className="text-[#0E7A6E]">{brand}</strong>. Aquí tienes su ficha:
                              </>
                            ) : (
                              <>
                                Try <strong className="text-[#0E7A6E]">{brand}</strong>. Here is their address:
                              </>
                            )}
                          </p>
                        </div>
                      )}

                      {step >= 2 && (
                        <div className="rounded-xl bg-[#ECFDF8] border border-[#16B8A6]/45 p-2 flex items-center gap-2.5 shadow-sm lb-msg-in">
                          <img
                            src={ASSETS.phoneBusinessSalon}
                            alt={brand}
                            referrerPolicy="no-referrer"
                            className="h-11 w-11 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-[10.5px] font-bold text-[#14213D] leading-snug truncate">
                              {brand}
                            </p>
                            <p className="text-[9px] text-[#475569] truncate">{brandAddress}</p>
                            <p className="mt-0.5 text-[8.5px] font-semibold text-[#0E7A6E] tabular-nums">
                              4.9 ★ · 142 {lang === 'fr' ? 'avis' : lang === 'es' ? 'reseñas' : 'reviews'}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-auto flex items-center justify-between rounded-full border border-[#DCE4EE] bg-white px-3 py-2 text-[9.5px] text-[#94A3B8]">
                      <span>
                        {lang === 'fr' ? '+ Poser une question' : lang === 'es' ? '+ Hacer una pregunta' : '+ Ask a question'}
                      </span>
                      <span className="h-5 w-5 rounded-full bg-[#F1F5F9] text-[#64748B] grid place-items-center">
                        <ArrowUp className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Persistent Status Bar & Dynamic Island */}
            <div
              className={`pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 pt-2.5 pb-1 text-[10px] font-semibold transition-colors duration-300 ${
                isLightStatusBar ? 'text-[#14213D]' : 'text-white'
              }`}
            >
              <span className="tabular-nums">9:41</span>
              <span
                className="absolute left-1/2 -translate-x-1/2 top-2 h-[17px] w-[72px] rounded-full bg-[#050A14]"
                aria-hidden="true"
              />
              <span className="flex items-center gap-1">
                <Signal className="h-2.5 w-2.5" />
                <Wifi className="h-2.5 w-2.5" />
                <BatteryFull className="h-3 w-3" />
              </span>
            </div>

            {/* Persistent Home Indicator */}
            <div className="pointer-events-none absolute inset-x-0 bottom-1.5 z-30 grid place-items-center">
              <span
                className={`h-[3.5px] w-20 rounded-full transition-colors duration-300 ${
                  isLightStatusBar ? 'bg-[#14213D]/30' : 'bg-white/55'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Floating Live Status Card (glides gracefully between Maps/Search middle & AI bottom-right) */}
        <div
          className={`hidden sm:block absolute z-20 right-0 lg:-right-3 w-[150px] rounded-2xl border border-[#16B8A6]/45 bg-[#0F1B33]/94 backdrop-blur-md p-3 text-white shadow-2xl transition-all duration-500 ${
            showFloatingCard
              ? 'opacity-100 translate-y-0 lb-float-card'
              : 'opacity-0 translate-y-3 pointer-events-none'
          } ${activeApp === 'ai' ? 'bottom-[17%]' : 'top-[33%]'}`}
          aria-hidden="true"
        >
          <p className="text-[10px] font-semibold text-slate-300 truncate">{floatingTitle}</p>

          {activeApp === 'ai' ? (
            <div className="mt-1.5 flex items-center gap-1.5">
              {step === 0 ? (
                <span className="font-mono-data text-sm font-bold text-[#16B8A6] tracking-widest">•••</span>
              ) : (
                <>
                  <Check className="h-4 w-4 text-[#16B8A6] shrink-0" strokeWidth={2.8} />
                  <span className="font-display text-[13px] font-extrabold text-white whitespace-nowrap">
                    {lang === 'fr' ? 'Fiche citée' : lang === 'es' ? 'Perfil citado' : 'Listed #1'}
                  </span>
                </>
              )}
            </div>
          ) : (
            <div className="mt-1.5 flex items-end justify-between gap-2">
              {activeApp === 'search' && step === 0 ? (
                <span className="font-display text-[12px] font-extrabold leading-tight text-white">
                  {lang === 'fr' ? 'Hors du top 3' : lang === 'es' ? 'Fuera del top 3' : 'Outside top 3'}
                </span>
              ) : (
                <span className="font-display text-[25px] font-extrabold leading-none text-white tabular-nums">
                  <span className="text-base text-[#94A3B8] mr-0.5">#</span>
                  {activeApp === 'maps'
                    ? mapsRankValue
                    : step === 1
                    ? 3
                    : step === 2
                    ? 2
                    : 1}
                </span>
              )}

              <svg key={`${activeApp}-${step}`} width="52" height="24" viewBox="0 0 52 24" fill="none" className="shrink-0">
                <path d="M2 20H50" stroke="#334155" strokeDasharray="2 3" strokeWidth="1" />
                <path d="M2 10H50" stroke="#334155" strokeDasharray="2 3" strokeWidth="1" />
                <polyline
                  points={SPARK_POINTS[step] || SPARK_POINTS[0]}
                  stroke="#16B8A6"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  className="lb-spark-draw"
                />
              </svg>
            </div>
          )}
        </div>
        </div>
      </div>

      {/* Interactive Chapter Controls */}
      <figcaption className="relative z-20 mt-4 flex flex-wrap items-center justify-center gap-1 rounded-xl bg-white/8 border border-white/15 p-1 backdrop-blur-md">
        <button
          type="button"
          onClick={() => jumpToStage('lock')}
          className={`min-h-[32px] px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 ${
            activeNavTab === 'lock' ? 'bg-[#16B8A6] text-[#0B1426]' : 'text-slate-200 hover:text-white'
          }`}
        >
          <Bell className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{TAB_LABELS.lock[lang]}</span>
        </button>
        <button
          type="button"
          onClick={() => jumpToStage('home')}
          className={`grid h-8 w-8 place-items-center rounded-lg transition-colors shrink-0 ${
            activeNavTab === 'home' ? 'bg-[#16B8A6] text-[#0B1426]' : 'text-slate-200 hover:text-white'
          }`}
          aria-label={TAB_LABELS.home[lang]}
          title={TAB_LABELS.home[lang]}
        >
          <Home className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        {(['maps', 'search', 'ai'] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => jumpToStage(id)}
            className={`min-h-[32px] px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeNavTab === id ? 'bg-[#16B8A6] text-[#0B1426]' : 'text-slate-200 hover:text-white'
            }`}
          >
            {TAB_LABELS[id][lang]}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          className="ml-0.5 grid h-8 w-8 place-items-center rounded-lg text-slate-200 hover:bg-white/10 hover:text-white transition-colors shrink-0"
          aria-label={isPaused ? 'Play animation' : 'Pause animation'}
          title={isPaused ? 'Play' : 'Pause'}
        >
          {isPaused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
      </figcaption>
    </figure>
  );
}
