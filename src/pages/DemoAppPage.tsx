import { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  BarChart3,
  Megaphone,
  Star,
  Users,
  MapPin,
  FileCheck2,
  Sparkles,
  UserPlus,
  Plug,
  Share2,
  Globe,
  CreditCard,
  Coins,
  Compass,
  Percent,
  PhoneCall,
  ScanLine,
  QrCode,
  ArrowLeft,
  Moon,
  Sun,
  Menu,
  X,
  ChevronDown,
  Search,
  Plus,
  CheckCircle2,
  Send,
  ExternalLink,
  MessageSquare,
  LogOut,
  LogIn,
  IdCard,
  ShieldCheck,
  Layers,
  FilePlus2,
  KeyRound,
  ShieldAlert,
  PenTool,
  Mail,
} from 'lucide-react';
import {
  collection,
  query,
  where,
  limit,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  serverTimestamp,
  type Timestamp,
  db,
  clampText,
  handleFirestoreError,
  OperationType,
} from '../lib/localStore';
import type { Lang, RouteState } from '../types/site';
import { BrandLogo } from '../components/BrandLogo';
import { AiVisibilityMockup } from '../components/InteractiveMockups';
import { GeoRadialScanner } from '../components/platform/GeoRadialScanner';
import { UpdateLevelBar } from '../components/platform/UpdateLevelBar';
import { AddLocationWizardModal, type NewLocationPayload } from '../components/platform/AddLocationWizardModal';
import { CompareProfileView } from '../components/platform/CompareProfileView';
import { LocalSeoAuditView } from '../components/platform/LocalSeoAuditView';
import { CompetitorsIntelligenceView } from '../components/platform/CompetitorsIntelligenceView';
import { GmbProfileCreatorView } from '../components/platform/GmbProfileCreatorView';
import { LocalKeywordsView } from '../components/platform/LocalKeywordsView';
import { GmbProtectionShieldView } from '../components/platform/GmbProtectionShieldView';
import { ContentStudioView } from '../components/platform/ContentStudioView';
import { EmailSignatureStudioView } from '../components/platform/EmailSignatureStudioView';
import { buildAuditFactors } from '../components/platform/localSeoIntelligenceData';
import {
  StatsView,
  PostsCalendarView,
  ReviewsInboxView,
} from '../components/platform/GrowthModules';
import { CardScannerServiceView } from '../components/platform/CoreServicesModules';
import { AiAssistantChatView } from '../components/platform/AiAssistantChatView';
import { AiWebsiteBuilderApp } from '../components/website-builder/AiWebsiteBuilderApp';
import { ConnectedVoiceAiStudio } from '../components/crm/VoiceAiStudioView';
import {
  EarnCreditsView,
  AffiliateView,
  BillingPlansView,
  RoadmapView,
} from '../components/platform/AccountModules';
import { UI_COPY, t } from '../data/translations';
import { useAuth } from '../context/AuthContext';
import { VCardCreatorStudio, type VCardToQrPayload } from '../components/vcard/VCardCreatorStudio';
import { DynamicQrStudio } from '../components/DynamicQrStudio';
import { FieldServiceCrmApp } from '../components/crm/FieldServiceCrmApp';
import { CrmAdminModulesPanel } from '../components/crm/CrmAdminModulesPanel';
import { PWAInstallButton } from '../components/pwa/PWAInstallButton';
import { ClientPortalView } from '../components/client/ClientPortalView';
import { LocalSeoSuite } from '../components/platform/LocalSeoSuite';
import { AdminAccessConsole } from '../components/admin/AdminAccessConsole';
import { LogoStudioApp } from '../components/logo-studio/LogoStudioApp';
import { FreeLocalSeoTools } from '../components/FreeLocalSeoTools';
import { ProspectingConsole } from '../components/prospecting/ProspectingConsole';
import { McpAutopilotConsole } from '../components/mcp/McpAutopilotConsole';
import { ALL_SERVICE_IDS, type ManagedUserSummary } from '../types/rbac';

interface DemoAppPageProps {
  lang: Lang;
  initialView?: 'client' | 'admin';
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onNavigate: (r: RouteState) => void;
  onLangChange: (l: Lang) => void;
  onOpenAuth?: (mode: 'login' | 'signup') => void;
}

type AppSection =
  | 'overview'
  | 'prospecting'
  | 'mcp-autopilot'
  | 'local-seo'
  | 'access-control'
  | 'logo-studio'
  | 'seo-tools'
  | 'updates'
  | 'assistant'
  | 'rankings'
  | 'audit'
  | 'ai'
  | 'stats'
  | 'posts'
  | 'reviews'
  | 'competitors'
  | 'compare-profile'
  | 'gmb-creator'
  | 'keywords'
  | 'gbp-shield'
  | 'content-studio'
  | 'email-signature'
  | 'websites'
  | 'ai-voice'
  | 'crm'
  | 'crm-admin'
  | 'card-scanner'
  | 'vcard-creator'
  | 'qr-codes'
  | 'integrations'
  | 'shared'
  | 'gbp'
  | 'billing'
  | 'credits'
  | 'affiliate'
  | 'roadmap';

interface ClientLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  keyword: string;
  score: string;
  reviews: number;
  plan: string;
  status: 'active' | 'pending';
  persisted?: boolean;
}

interface UpdateEntry {
  id: string;
  title: string;
  category: string;
  role: 'admin' | 'client';
  at: string;
}

function formatTimeFromTimestamp(ts?: Timestamp | null): string {
  const d = ts && typeof ts.toDate === 'function' ? ts.toDate() : new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

const DEFAULT_LOCATIONS: ClientLocation[] = [
  {
    id: 'northside-studio',
    name: 'Northside Barber Studio',
    address: '412 Congress Ave',
    city: 'Austin, TX',
    keyword: 'barber',
    score: '72/100',
    reviews: 128,
    plan: 'Professional',
    status: 'active',
  },
  {
    id: 'bright-salon',
    name: 'Brightside Hair Salon',
    address: '218 W Superior St',
    city: 'Chicago, IL',
    keyword: 'hair salon',
    score: '84/100',
    reviews: 214,
    plan: 'Agency',
    status: 'active',
  },
  {
    id: 'bayside-dental',
    name: 'Bayside Dental Care',
    address: '1500 Brickell Ave',
    city: 'Miami, FL',
    keyword: 'dentist',
    score: '68/100',
    reviews: 89,
    plan: 'Starter',
    status: 'active',
  },
  {
    id: 'harbor-coffee',
    name: 'Harbor Coffee Roasters',
    address: '904 Pike St',
    city: 'Seattle, WA',
    keyword: 'coffee shop',
    score: '76/100',
    reviews: 162,
    plan: 'Professional',
    status: 'pending',
  },
];

const STORAGE_KEY_UPDATES = 'localboost_platform_updates_v1';
const STORAGE_KEY_CREDITS = 'localboost_platform_credits_v1';
const STORAGE_KEY_CLIENTS = 'localboost_platform_clients_v1';

export function DemoAppPage({
  lang,
  darkMode,
  onToggleDarkMode,
  onNavigate,
  onLangChange,
  onOpenAuth,
}: DemoAppPageProps) {
  const { authReady, user, profile, isAdmin, isStaff, isStaffOrAdmin, hasPermission, logout, setLocalCredits } = useAuth();
  // Workspace console unlocks solely for server-verified admin or supervised staff accounts.
  const roleView: 'client' | 'admin' = user && isStaffOrAdmin ? 'admin' : 'client';
  const [section, setSection] = useState<AppSection>('local-seo');
  const [inspectedClient, setInspectedClient] = useState<ManagedUserSummary | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [locDropdownOpen, setLocDropdownOpen] = useState(false);
  const [locDropdownSearch, setLocDropdownSearch] = useState('');
  const [addLocOpen, setAddLocOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const autoSwitchedAdminRef = useRef(false);

  const [clients, setClients] = useState<ClientLocation[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CLIENTS);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return DEFAULT_LOCATIONS;
  });

  const [activeLocId, setActiveLocId] = useState<string>(DEFAULT_LOCATIONS[0].id);
  const activeLoc = clients.find((c) => c.id === activeLocId) || clients[0] || DEFAULT_LOCATIONS[0];
  const [keyword, setKeyword] = useState<string>(activeLoc.keyword);

  const [credits, setCredits] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CREDITS);
      if (saved !== null) return Number(saved) || 0;
    } catch {
      // ignore
    }
    return 60;
  });

  const [updates, setUpdates] = useState<UpdateEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_UPDATES);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  const [draftUpdate, setDraftUpdate] = useState('');
  const [draftCategory, setDraftCategory] = useState<'SEO' | 'Posts' | 'Plateforme'>('SEO');
  const [justUpdated, setJustUpdated] = useState(false);
  const [clientSearch, setClientSearch] = useState('');
  const [newClientName, setNewClientName] = useState('');
  const [newClientCity, setNewClientCity] = useState('');
  const [sharedCopied, setSharedCopied] = useState(false);
  const [qrPrefill, setQrPrefill] = useState<{
    id: number;
    label: string;
    destination: string;
    preset: 'vcard' | 'url';
    color?: string;
  } | null>(null);

  const handleVCardToQr = (payload: VCardToQrPayload) => {
    setQrPrefill({ id: Date.now(), ...payload });
    setSection('qr-codes');
    pushUpdate(
      lang === 'fr'
        ? `Carte vCard envoyée vers le Studio QR : ${payload.label}`
        : `vCard sent to QR Studio: ${payload.label}`,
      'Plateforme',
    );
  };

  const locRef = useRef<HTMLDivElement>(null);
  const accRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setKeyword(activeLoc.keyword);
  }, [activeLoc.id, activeLoc.keyword]);

  // Switch verified admin straight to the Overview console once per sign-in.
  useEffect(() => {
    if (user && isAdmin) {
      if (!autoSwitchedAdminRef.current) {
        autoSwitchedAdminRef.current = true;
        setSection('overview');
      }
    } else {
      autoSwitchedAdminRef.current = false;
    }
  }, [user, isAdmin]);

  // Sync credits from Firestore user profile when signed in.
  useEffect(() => {
    if (user && profile) {
      setCredits(profile.credits);
    }
  }, [user, profile]);

  // Load Firestore locations & updates when authenticated (strict owner/admin scoped queries).
  useEffect(() => {
    if (!authReady || !user) return;
    let cancelled = false;

    const loadWorkspace = async () => {
      try {
        const locQuery = isAdmin
          ? query(collection(db, 'locations'), limit(50))
          : query(collection(db, 'locations'), where('ownerId', '==', user.uid), limit(50));
        const locSnap = await getDocs(locQuery);
        if (!cancelled) {
          if (!locSnap.empty) {
            const loaded: ClientLocation[] = locSnap.docs.map((d) => {
              const data = d.data();
              return {
                id: d.id,
                name: String(data.name || 'Sans nom'),
                address: String(data.address || ''),
                city: String(data.city || ''),
                keyword: String(data.keyword || 'service local'),
                score: String(data.score || '—'),
                reviews: typeof data.reviews === 'number' ? data.reviews : 0,
                plan: String(data.plan || 'Starter'),
                status: data.status === 'active' ? 'active' : 'pending',
                persisted: true,
              };
            });
            setClients(loaded);
            setActiveLocId((prev) => (loaded.some((c) => c.id === prev) ? prev : loaded[0].id));
          } else {
            setClients(DEFAULT_LOCATIONS);
            setActiveLocId(DEFAULT_LOCATIONS[0].id);
          }
        }
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.LIST, 'locations');
        } catch {
          // Structured diagnostics already logged; keep local preview fallback.
        }
      }

      try {
        const updQuery = isAdmin
          ? query(collection(db, 'updates'), limit(40))
          : query(collection(db, 'updates'), where('ownerId', '==', user.uid), limit(40));
        const updSnap = await getDocs(updQuery);
        if (!cancelled) {
          const loadedUpdates: Array<UpdateEntry & { _ms: number }> = updSnap.docs.map((d) => {
            const data = d.data();
            const ts = data.createdAt as Timestamp | undefined;
            const ms = ts && typeof ts.toMillis === 'function' ? ts.toMillis() : 0;
            return {
              id: d.id,
              title: String(data.title || ''),
              category: String(data.category || 'SEO'),
              role: isAdmin ? 'admin' : 'client',
              at: formatTimeFromTimestamp(ts),
              _ms: ms,
            };
          });
          loadedUpdates.sort((a, b) => b._ms - a._ms);
          setUpdates(loadedUpdates.map(({ _ms: _ignored, ...rest }) => rest));
        }
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.LIST, 'updates');
        } catch {
          // Structured diagnostics already logged; keep local preview fallback.
        }
      }
    };

    void loadWorkspace();
    return () => {
      cancelled = true;
    };
  }, [authReady, user, isAdmin]);

  // Persist local preview state only when signed out.
  useEffect(() => {
    if (user) return;
    try {
      localStorage.setItem(STORAGE_KEY_UPDATES, JSON.stringify(updates));
    } catch {
      // ignore
    }
  }, [updates, user]);

  useEffect(() => {
    if (user) return;
    try {
      localStorage.setItem(STORAGE_KEY_CREDITS, String(credits));
    } catch {
      // ignore
    }
  }, [credits, user]);

  useEffect(() => {
    if (user) return;
    try {
      localStorage.setItem(STORAGE_KEY_CLIENTS, JSON.stringify(clients));
    } catch {
      // ignore
    }
  }, [clients, user]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (locRef.current && !locRef.current.contains(e.target as Node)) setLocDropdownOpen(false);
      if (accRef.current && !accRef.current.contains(e.target as Node)) setAccountOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const updateCount = updates.length;
  const updateLevel = Math.floor(updateCount / 5) + 1;
  const lastUpdateLabel = updates[0]?.title;

  const pushUpdate = (title: string, category: 'SEO' | 'Posts' | 'Plateforme' = draftCategory) => {
    const cleanTitle = clampText(title, 200);
    if (!cleanTitle) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const optimisticId = `local-${Date.now()}`;
    const entry: UpdateEntry = {
      id: optimisticId,
      title: cleanTitle,
      category,
      role: roleView,
      at: `${hh}:${mm}`,
    };
    setUpdates((prev) => [entry, ...prev].slice(0, 40));
    setJustUpdated(true);
    window.setTimeout(() => setJustUpdated(false), 1800);

    // Persist to Firestore when signed in and targeting a persisted location document.
    if (user && activeLoc.persisted) {
      void addDoc(collection(db, 'updates'), {
        ownerId: user.uid,
        locationId: activeLoc.id,
        title: cleanTitle,
        category,
        createdAt: serverTimestamp(),
      })
        .then((ref) => {
          setUpdates((prev) => prev.map((u) => (u.id === optimisticId ? { ...u, id: ref.id } : u)));
        })
        .catch((err) => {
          try {
            handleFirestoreError(err, OperationType.CREATE, 'updates');
          } catch {
            // Structured diagnostics logged; keep optimistic entry in UI.
          }
        });
    }
  };

  const persistCredits = (nextCredits: number) => {
    const clamped = Math.min(100000, Math.max(0, Math.round(nextCredits)));
    setCredits(clamped);
    if (!user) return;
    setLocalCredits(clamped);
    void updateDoc(doc(db, 'users', user.uid), {
      credits: clamped,
      updatedAt: serverTimestamp(),
    }).catch((err) => {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
      } catch {
        // Structured diagnostics logged.
      }
    });
  };

  const handlePublishUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftUpdate.trim()) return;
    pushUpdate(draftUpdate, draftCategory);
    setDraftUpdate('');
  };

  const handleAddCredits = (amount: number) => {
    // Non-admin Firestore rules cap credit increments at +200 per write.
    const safeDelta = user && !isAdmin ? Math.min(amount, 200) : amount;
    persistCredits(credits + safeDelta);
    pushUpdate(
      lang === 'fr'
        ? `+${safeDelta} crédits ajoutés (${activeLoc.name})`
        : lang === 'es'
        ? `+${safeDelta} créditos añadidos (${activeLoc.name})`
        : `+${safeDelta} credits added (${activeLoc.name})`,
      'Plateforme',
    );
  };

  const handleScanComplete = (cost: number, label: string) => {
    persistCredits(Math.max(0, credits - cost));
    pushUpdate(label, 'SEO');
  };

  const handleAddDemoClient = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = clampText(newClientName, 120);
    if (!cleanName) return;
    const cleanCity = clampText(newClientCity || 'Austin, TX', 80);
    const defaultAddress =
      lang === 'fr' ? 'Adresse à configurer' : lang === 'es' ? 'Dirección pendiente' : 'Address pending';

    setNewClientName('');
    setNewClientCity('');

    if (user) {
      try {
        const ref = await addDoc(collection(db, 'locations'), {
          ownerId: user.uid,
          name: cleanName,
          address: defaultAddress,
          city: cleanCity,
          keyword: 'service local',
          score: '—',
          reviews: 0,
          plan: 'Starter',
          status: 'pending',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        const created: ClientLocation = {
          id: ref.id,
          name: cleanName,
          address: defaultAddress,
          city: cleanCity,
          keyword: 'service local',
          score: '—',
          reviews: 0,
          plan: 'Starter',
          status: 'pending',
          persisted: true,
        };
        setClients((prev) => [created, ...prev.filter((c) => c.persisted)]);
        setActiveLocId(ref.id);
        pushUpdate(
          lang === 'fr' ? `Nouveau client ajouté : ${created.name}` : `New client added: ${created.name}`,
          'Plateforme',
        );
        return;
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.CREATE, 'locations');
        } catch {
          // Structured diagnostics logged; fall back to local preview item below.
        }
      }
    }

    const created: ClientLocation = {
      id: `loc-${Date.now()}`,
      name: cleanName,
      address: defaultAddress,
      city: cleanCity,
      keyword: 'service local',
      score: '—',
      reviews: 0,
      plan: 'Starter',
      status: 'pending',
      persisted: false,
    };
    setClients((prev) => [created, ...prev]);
    pushUpdate(
      lang === 'fr' ? `Nouveau client ajouté : ${created.name}` : `New client added: ${created.name}`,
      'Plateforme',
    );
  };

  const canSeo = isAdmin || hasPermission('manage_local_seo');
  const canReviews = isAdmin || hasPermission('manage_reviews');
  const canPosts = isAdmin || hasPermission('manage_posts');
  const canWeb = isAdmin || hasPermission('manage_websites');
  const canCrm = isAdmin || hasPermission('manage_crm');
  const canVoice = isAdmin || hasPermission('manage_voice_ai');
  const canReports = isAdmin || hasPermission('view_reports');
  const canAccessConsole =
    isAdmin ||
    hasPermission('manage_clients') ||
    hasPermission('manage_entitlements') ||
    hasPermission('view_security_logs');

  const navGroups: Array<{
    title: { en: string; fr: string; es: string };
    items: Array<{
      id: AppSection;
      icon: typeof LayoutDashboard;
      label: { en: string; fr: string; es: string };
      badge?: string;
    }>;
  }> = [
    {
      title: { en: 'Local SEO Hub', fr: 'Pilotage local', es: 'Gestión local' },
      items: [
        { id: 'local-seo', icon: Sparkles, label: { en: 'Local SEO & Reviews', fr: 'SEO Local & Avis', es: 'SEO Local y Reseñas' }, badge: 'SEO' },
        { id: 'overview', icon: LayoutDashboard, label: { en: 'Overview', fr: 'Vue d’ensemble', es: 'Resumen' } },
        ...(canSeo || canReports
          ? [
              {
                id: 'updates' as AppSection,
                icon: CheckSquare,
                label: { en: 'Tasks & Updates', fr: 'Tâches & MAJ', es: 'Tareas y act.' },
                badge: updateCount > 0 ? `N${updateLevel}` : undefined,
              },
            ]
          : []),
        ...(canSeo
          ? [
              {
                id: 'prospecting' as AppSection,
                icon: Search,
                label: { en: 'Prospects', fr: 'Prospects', es: 'Prospectos' },
              },
              { id: 'rankings' as AppSection, icon: MapPin, label: { en: 'Geo-Grid Map', fr: 'Carte', es: 'Mapa Ranking' } },
              {
                id: 'keywords' as AppSection,
                icon: KeyRound,
                label: { en: 'Local Keywords', fr: 'Mots-clés locaux', es: 'Palabras clave' },
                badge: 'IA',
              },
              {
                id: 'audit' as AppSection,
                icon: FileCheck2,
                label: { en: 'Local SEO Audit', fr: 'Audit SEO local', es: 'Auditoría SEO local' },
                badge: (() => {
                  try {
                    const raw = window.localStorage.getItem('localboost_audit_82_done_v1');
                    const done = new Set<number>(raw ? JSON.parse(raw) : []);
                    const remaining = buildAuditFactors(activeLoc.name, keyword).filter(
                      (f) => f.status !== 'pass' && !done.has(f.id),
                    ).length;
                    return remaining > 0 ? String(remaining) : undefined;
                  } catch {
                    return undefined;
                  }
                })(),
              },
            ]
          : []),
        ...(canSeo || canReports
          ? [{ id: 'stats' as AppSection, icon: BarChart3, label: { en: 'Analytics', fr: 'Stats', es: 'Estadísticas' } }]
          : []),
        ...(canPosts
          ? [
              { id: 'posts' as AppSection, icon: Megaphone, label: { en: 'Google Posts', fr: 'Posts', es: 'Publicaciones' } },
              { id: 'content-studio' as AppSection, icon: PenTool, label: { en: 'Content Studio', fr: 'Studio contenu', es: 'Estudio contenido' }, badge: 'IA' },
            ]
          : []),
        ...(canReviews ? [{ id: 'reviews' as AppSection, icon: Star, label: { en: 'Reviews', fr: 'Avis', es: 'Reseñas' } }] : []),
        ...(canSeo
          ? [
              { id: 'competitors' as AppSection, icon: Users, label: { en: 'Competitors', fr: 'Concurrents', es: 'Competidores' } },
              { id: 'compare-profile' as AppSection, icon: Layers, label: { en: 'Compare Profile', fr: 'Comparer votre fiche', es: 'Comparar ficha' } },
              { id: 'gmb-creator' as AppSection, icon: FilePlus2, label: { en: 'GBP Creator', fr: 'Créateur fiche GMB', es: 'Creador ficha GBP' }, badge: '82F' },
              { id: 'gbp-shield' as AppSection, icon: ShieldAlert, label: { en: 'GBP Shield', fr: 'Bouclier GMB', es: 'Escudo GBP' }, badge: 'ALERTE' },
              { id: 'ai' as AppSection, icon: Sparkles, label: { en: 'AI Visibility', fr: 'Visibilité IA', es: 'Visibilidad IA' } },
            ]
          : []),
      ],
    },
    {
      title: { en: 'LocalBoost Services', fr: 'Services LocalBoost', es: 'Servicios LocalBoost' },
      items: [
        ...(canCrm ? [{ id: 'crm' as AppSection, icon: UserPlus, label: { en: 'CRM & TOOLS', fr: 'CRM & OUTILS', es: 'CRM Y HERRAMIENTAS' } }] : []),
        ...(canVoice ? [{ id: 'ai-voice' as AppSection, icon: PhoneCall, label: { en: 'AI Voice', fr: 'IA Vocale (Voice AI)', es: 'Voz IA' } }] : []),
        ...(canWeb ? [{ id: 'websites' as AppSection, icon: Globe, label: { en: 'WEBSITES', fr: 'SITES WEB', es: 'SITIOS WEB' } }] : []),
        ...(canCrm ? [{ id: 'card-scanner' as AppSection, icon: ScanLine, label: { en: 'Card Scanner', fr: 'Cartes de visite', es: 'Escáner tarjetas' } }] : []),
        { id: 'vcard-creator', icon: IdCard, label: { en: 'vCard Creator', fr: 'Créateur vCard', es: 'Creador vCard' } },
        { id: 'qr-codes', icon: QrCode, label: { en: 'Dynamic QR Codes', fr: 'Codes QR', es: 'Códigos QR' } },
        { id: 'email-signature', icon: Mail, label: { en: 'Email Signatures', fr: 'Signatures e-mail', es: 'Firmas correo' } },
        { id: 'logo-studio', icon: Sparkles, label: { en: 'Logo Studio (68)', fr: 'Logo Studio (68)', es: 'Logo Studio' } },
      ],
    },
    ...(canReports || canSeo
      ? [
          {
            title: { en: 'Growth & Links', fr: 'Croissance', es: 'Crecimiento' },
            items: [
              ...(canSeo
                ? [
                    {
                      id: 'mcp-autopilot' as AppSection,
                      icon: Plug,
                      label: {
                        en: 'MCP & AI AUTOPILOT',
                        fr: 'MCP & AUTOPILOTE IA',
                        es: 'MCP Y PILOTO IA',
                      },
                    },
                  ]
                : []),
              { id: 'shared' as AppSection, icon: Share2, label: { en: 'Shared Board', fr: 'Rapport partagé', es: 'Panel compartido' } },
              { id: 'gbp' as AppSection, icon: Globe, label: { en: 'Google Profile', fr: 'Fiche Google', es: 'Ficha Google' } },
            ],
          },
        ]
      : []),
    ...(isAdmin || canReports
      ? [
          {
            title: { en: 'Account', fr: 'Compte', es: 'Cuenta' },
            items: [
              { id: 'billing' as AppSection, icon: CreditCard, label: { en: 'Plans & Billing', fr: 'Abonnement', es: 'Suscripción' } },
              ...(!isAdmin && roleView !== 'admin'
                ? [{ id: 'credits' as AppSection, icon: Coins, label: { en: 'Earn Credits', fr: 'Crédits', es: 'Créditos' } }]
                : []),
              { id: 'affiliate' as AppSection, icon: Percent, label: { en: 'Affiliate (30%)', fr: 'Affiliation', es: 'Afiliados' } },
              { id: 'roadmap' as AppSection, icon: Compass, label: { en: 'Roadmap', fr: 'Feuille de route', es: 'Hoja de ruta' } },
            ],
          },
        ]
      : []),
    ...(canAccessConsole
      ? [
          {
            title: { en: 'Admin & Access', fr: 'Accès & Sécurité', es: 'Acceso y Seguridad' },
            items: [
              {
                id: 'access-control' as AppSection,
                icon: ShieldCheck,
                label: {
                  en: 'Customers, Team & Logs',
                  fr: 'Clients, Équipe & Logs',
                  es: 'Clientes y Equipo',
                },
              },
              ...(isAdmin
                ? [
                    {
                      id: 'crm-admin' as AppSection,
                      icon: ShieldCheck,
                      label: {
                        en: 'Customer CRM Modules',
                        fr: 'Modules CRM Clients',
                        es: 'Módulos CRM',
                      },
                    },
                  ]
                : []),
            ],
          },
        ]
      : []),
  ];

  const allNavItems = navGroups.flatMap((g) => g.items);
  const currentNavItem =
    section === 'assistant'
      ? { label: { en: 'LocalBoost AI Chat', fr: 'Assistant IA', es: 'Asistente IA' } }
      : allNavItems.find((i) => i.id === section);

  const filteredClients = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(clientSearch.toLowerCase()) ||
      c.city.toLowerCase().includes(clientSearch.toLowerCase()),
  );

  const integrations = [
    { name: 'Google Business Profile API', scope: 'Posts, Reviews, Profile Sync' },
    { name: 'Google Maps Platform', scope: 'Live Geo-Grid Scanning' },
    { name: 'Google Search Console API', scope: 'Organic Indexing & Queries' },
    { name: 'Claude / ChatGPT MCP Bridge', scope: 'Control workspace from AI agents' },
    { name: 'Telephony & WhatsApp Gateway', scope: 'Voice AI & Missed-Call SMS' },
    { name: 'Stripe Billing', scope: 'Subscriptions, Credits & Invoices' },
  ];

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand + Close on mobile */}
      <div className="px-5 h-16 border-b border-white/10 flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={() => {
            onNavigate({ page: 'home' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="LocalBoost Home"
        >
          <BrandLogo variant="light" />
        </button>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-300 hover:bg-white/10"
          aria-label="Close navigation"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* App / Assistant IA + Role Switcher */}
      <div className="p-3.5 border-b border-white/10 shrink-0 space-y-2.5">
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-white/5 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              if (section === 'assistant') setSection('rankings');
              setMobileNavOpen(false);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 transition-colors ${
              section !== 'assistant' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>App</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSection('assistant');
              setMobileNavOpen(false);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-md py-1.5 transition-colors ${
              section === 'assistant' ? 'bg-[#16B8A6] text-[#0B1426]' : 'text-slate-400 hover:text-white'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>{lang === 'fr' ? 'Chat IA' : 'AI Chat'}</span>
          </button>
        </div>

        {/* Location switcher dropdown */}
        <div className="relative" ref={locRef}>
          <button
            type="button"
            onClick={() => setLocDropdownOpen((v) => !v)}
            className="w-full flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] px-3 py-2 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="h-7 w-7 rounded-md bg-[#16B8A6]/18 text-[#16B8A6] font-display text-xs font-bold flex items-center justify-center shrink-0">
                {activeLoc.name.charAt(0)}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">{activeLoc.name}</p>
                <p className="text-[11px] text-slate-400 truncate">{activeLoc.city}</p>
              </div>
            </div>
            <ChevronDown className={`h-3.5 w-3.5 text-slate-400 shrink-0 transition-transform ${locDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {locDropdownOpen && (
            <div className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-xl border border-white/12 bg-[#0F1B33] p-1.5 shadow-2xl space-y-1">
              <div className="relative px-1 pt-0.5">
                <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={locDropdownSearch}
                  onChange={(e) => setLocDropdownSearch(e.target.value)}
                  placeholder={lang === 'fr' ? 'Rechercher un établissement...' : 'Search location...'}
                  className="w-full rounded-lg bg-white/5 border border-white/10 pl-8 pr-2.5 py-1.5 text-[11px] text-white placeholder:text-slate-400 focus:outline-none focus:border-[#16B8A6]"
                />
              </div>
              <div className="max-h-52 overflow-y-auto space-y-0.5">
                {clients
                  .filter(
                    (loc) =>
                      !locDropdownSearch.trim() ||
                      loc.name.toLowerCase().includes(locDropdownSearch.toLowerCase()) ||
                      loc.city.toLowerCase().includes(locDropdownSearch.toLowerCase()),
                  )
                  .map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => {
                        setActiveLocId(loc.id);
                        setLocDropdownOpen(false);
                        setLocDropdownSearch('');
                      }}
                      className={`w-full flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                        loc.id === activeLoc.id ? 'bg-[#16B8A6]/20 text-white' : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="font-semibold truncate">{loc.name}</p>
                        <p className="text-[10px] text-slate-400 truncate">{loc.city} · {loc.plan}</p>
                      </div>
                      {loc.id === activeLoc.id && <CheckCircle2 className="h-3.5 w-3.5 text-[#16B8A6] shrink-0" />}
                    </button>
                  ))}
              </div>
              <div className="pt-1 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setLocDropdownOpen(false);
                    setLocDropdownSearch('');
                    setAddLocOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-[#16B8A6]/15 hover:bg-[#16B8A6]/25 text-[#2DD4BF] px-2.5 py-2 text-xs font-semibold transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{lang === 'fr' ? 'Ajouter un établissement' : lang === 'es' ? 'Añadir ubicación' : 'Add location'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
        {navGroups.map((group) => (
          <div key={group.title.en}>
            <p className="px-2.5 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              {group.title[lang]}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSection(item.id);
                      setMobileNavOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors ${
                      active
                        ? 'bg-[#16B8A6]/15 text-white border border-[#16B8A6]/35'
                        : 'text-slate-400 border border-transparent hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#16B8A6]' : 'text-slate-400'}`} />
                      <span className="truncate">{item.label[lang]}</span>
                    </span>
                    {item.badge && (
                      <span className="font-mono-data text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom controls */}
      <div className="p-3.5 border-t border-white/10 space-y-2.5 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-xs">
            {(['en', 'fr', 'es'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onLangChange(code)}
                className={`px-2 py-1 rounded uppercase font-semibold transition-colors ${
                  lang === code ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-pressed={darkMode}
            aria-label={darkMode ? t(UI_COPY.nav.lightMode, lang) : t(UI_COPY.nav.darkMode, lang)}
            title={darkMode ? t(UI_COPY.nav.lightMode, lang) : t(UI_COPY.nav.darkMode, lang)}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 transition-colors ${
              darkMode ? 'bg-white/10 text-[#F4B942]' : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>

        <PWAInstallButton lang={lang} variant="sidebar" />

        <button
          type="button"
          onClick={() => {
            onNavigate({ page: 'home' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === 'fr' ? 'Retour au site vitrine' : lang === 'es' ? 'Volver al sitio web' : 'Back to Marketing Site'}</span>
        </button>
      </div>
    </div>
  );

  if (roleView !== 'admin') {
    return (
      <ClientPortalView
        lang={lang}
        darkMode={darkMode}
        onToggleDarkMode={onToggleDarkMode}
        onLangChange={onLangChange}
        onNavigate={onNavigate}
        user={user}
        displayName={profile?.displayName}
        onSignIn={async () => {
          onOpenAuth?.('login');
        }}
        onSignOut={async () => {
          await logout();
        }}
        locations={clients.map((c) => ({
          id: c.id,
          name: c.name,
          address: c.address,
          city: c.city,
          score: c.score,
          reviews: c.reviews,
          plan: c.plan,
          status: c.status,
        }))}
        activeLoc={{
          id: activeLoc.id,
          name: activeLoc.name,
          address: activeLoc.address,
          city: activeLoc.city,
          score: activeLoc.score,
          reviews: activeLoc.reviews,
          plan: activeLoc.plan,
          status: activeLoc.status,
        }}
        onSelectLocation={setActiveLocId}
        updates={updates.map((u) => ({
          id: u.id,
          title: u.title,
          category: u.category,
          at: u.at,
        }))}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#202B3C] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 bg-[#0B1426] text-slate-300 shrink-0 sticky top-0 h-screen border-r border-white/10">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[82vw] bg-[#0B1426] text-slate-300 h-full shadow-2xl">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-[#E5EAF1] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5EAF1] text-[#14213D]"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display text-base sm:text-lg font-bold text-[#14213D] truncate">
                {currentNavItem ? currentNavItem.label[lang] : 'LocalBoost'}
              </h1>
              <p className="hidden sm:block text-[11px] text-[#64748B] truncate">
                {roleView === 'admin'
                  ? lang === 'fr' ? 'Console Administrateur' : 'Admin Console'
                  : `${activeLoc.name} · ${activeLoc.city}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Live Green Update Level Bar */}
            <button
              type="button"
              onClick={() => setSection('updates')}
              className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 rounded-lg"
            >
              <UpdateLevelBar
                lang={lang}
                level={updateLevel}
                count={updateCount}
                justUpdated={justUpdated}
                lastUpdateLabel={lastUpdateLabel}
                compact
              />
            </button>

            {!isAdmin && roleView !== 'admin' && section !== 'prospecting' && (
              <button
                type="button"
                onClick={() => setSection('credits')}
                className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] px-3 py-1.5 text-xs font-mono-data font-semibold text-[#14213D] hover:border-[#16B8A6] transition-colors"
              >
                <Coins className="h-3.5 w-3.5 text-[#F4B942]" />
                <span>{credits}</span>
              </button>
            )}

            {/* Account dropdown (no public Admin button; unlocks solely for verified admins) */}
            <div className="relative" ref={accRef}>
              <button
                type="button"
                onClick={() => setAccountOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5EAF1] bg-white px-2.5 py-1.5 text-xs hover:bg-[#F7F9FC] transition-colors"
              >
                <span className="h-6 w-6 rounded-md bg-[#14213D] text-[#16B8A6] font-display font-bold flex items-center justify-center text-[11px]">
                  {user ? (user.email?.charAt(0).toUpperCase() || 'U') : 'D'}
                </span>
                <span className="hidden sm:inline font-semibold text-[#14213D]">
                  {isAdmin
                    ? 'Admin'
                    : isStaff
                    ? lang === 'fr' ? 'Équipe' : 'Staff'
                    : user
                    ? (lang === 'fr' ? 'Mon compte' : lang === 'es' ? 'Mi cuenta' : 'Account')
                    : (lang === 'fr' ? 'Aperçu' : 'Preview')}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-[#64748B]" />
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-full mt-2 w-60 rounded-xl border border-[#E5EAF1] bg-white p-1.5 shadow-xl text-xs">
                  <div className="px-3 py-2 border-b border-[#E5EAF1]">
                    <p className="font-semibold text-[#14213D] truncate">
                      {user
                        ? (roleView === 'admin'
                            ? lang === 'fr' ? 'Administrateur LocalBoost' : 'LocalBoost Admin'
                            : (profile?.displayName || activeLoc.name))
                        : activeLoc.name}
                    </p>
                    <p className="text-[11px] text-[#64748B] mt-0.5 truncate">
                      {user
                        ? (user.email || (lang === 'fr' ? 'Compte vérifié' : 'Verified account'))
                        : (lang === 'fr' ? 'Aperçu local (non connecté)' : 'Local preview (signed out)')}
                    </p>
                  </div>

                  {user ? (
                    <button
                      type="button"
                      onClick={async () => {
                        setAccountOpen(false);
                        await logout();
                        setSection('rankings');
                      }}
                      className="w-full text-left rounded-lg px-3 py-2 font-medium text-rose-600 hover:bg-[#F7F9FC] flex items-center justify-between"
                    >
                      <span>{lang === 'fr' ? 'Déconnexion' : lang === 'es' ? 'Cerrar sesión' : 'Sign out'}</span>
                      <LogOut className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setAccountOpen(false);
                        onOpenAuth?.('login');
                      }}
                      className="w-full text-left rounded-lg px-3 py-2 font-semibold text-[#0E7A6E] hover:bg-[#F7F9FC] flex items-center justify-between"
                    >
                      <span>{lang === 'fr' ? 'Connexion sécurisée' : lang === 'es' ? 'Acceso seguro' : 'Sign In'}</span>
                      <LogIn className="h-3.5 w-3.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      onToggleDarkMode();
                      setAccountOpen(false);
                    }}
                    className="w-full text-left rounded-lg px-3 py-2 font-medium text-[#334155] hover:bg-[#F7F9FC]"
                  >
                    {darkMode ? t(UI_COPY.nav.lightMode, lang) : t(UI_COPY.nav.darkMode, lang)}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate({ page: 'home' });
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full text-left rounded-lg px-3 py-2 font-medium text-[#334155] hover:bg-[#F7F9FC] flex items-center justify-between"
                  >
                    <span>{lang === 'fr' ? 'Quitter vers le site' : 'Exit to Site'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Workspace Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-7 max-w-[1380px] w-full mx-auto space-y-6">
          {/* APP-ONLY MODULE: 01 - PROSPECTION DES CLIENTS */}
          {section === 'prospecting' && canSeo && (
            <ProspectingConsole
              onLog={pushUpdate}
              onCreateClientFromProspect={(prospect) => {
                const created: ClientLocation = {
                  id: `loc-${Date.now()}`,
                  name: prospect.name,
                  address: prospect.address,
                  city: prospect.city,
                  keyword: prospect.primaryKeyword,
                  score: `${prospect.healthScore}/100`,
                  reviews: prospect.reviewsCount,
                  plan: prospect.hasOwnWebsite ? 'Growth' : 'WEB SITES',
                  status: 'active',
                  persisted: false,
                };
                setClients((prev) => [created, ...prev]);
                pushUpdate(
                  lang === 'fr'
                    ? `Prospect converti en client : ${prospect.name}`
                    : `Prospect converted to client: ${prospect.name}`,
                  'Plateforme',
                );
              }}
            />
          )}

          {/* APP-ONLY MODULE: 02 - MCP & AUTOPILOTE IA */}
          {section === 'mcp-autopilot' && canSeo && (
            <McpAutopilotConsole onLog={pushUpdate} />
          )}

          {/* SERVICE 01: COMPLETE LOCAL SEO & REVIEWS SUITE */}
          {section === 'local-seo' && (
            <div className="space-y-4">
              {inspectedClient && (
                <div className="rounded-xl border border-[#16B8A6]/40 bg-[#F0FDFA] dark:bg-[#072220] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
                    {lang === 'fr'
                      ? `Espace client actif : ${inspectedClient.companyName || inspectedClient.displayName} (${inspectedClient.email})`
                      : `Inspecting client: ${inspectedClient.companyName || inspectedClient.displayName} (${inspectedClient.email})`}
                  </span>
                  <button
                    type="button"
                    onClick={() => setInspectedClient(null)}
                    className="font-bold text-[#14213D] dark:text-white hover:underline"
                  >
                    {lang === 'fr' ? 'Revenir à mon espace ×' : 'Exit client ×'}
                  </button>
                </div>
              )}
              <LocalSeoSuite
                lang={lang}
                businessName={inspectedClient?.companyName || inspectedClient?.displayName || activeLoc.name}
                allowedServices={inspectedClient ? inspectedClient.enabledServices : [...ALL_SERVICE_IDS]}
                targetClientUid={inspectedClient?.uid}
                canEdit={isAdmin || hasPermission('manage_local_seo') || hasPermission('manage_reviews') || hasPermission('manage_posts')}
                credits={credits}
                onAddCredits={handleAddCredits}
                onLog={pushUpdate}
              />
            </div>
          )}

          {/* ADMIN & SUPERVISED TEAM CONSOLE */}
          {section === 'access-control' && canAccessConsole && (
            <AdminAccessConsole
              lang={lang}
              onInspectClientSeo={(client) => {
                setInspectedClient(client);
                setSection('local-seo');
              }}
              onLog={pushUpdate}
            />
          )}

          {/* LOGO STUDIO & 8 FREE SEO TOOLS */}
          {section === 'logo-studio' && <LogoStudioApp lang={lang} />}
          {section === 'seo-tools' && <FreeLocalSeoTools lang={lang} embedded />}

          {/* OVERVIEW */}
          {section === 'overview' && (
            <>
              <UpdateLevelBar
                lang={lang}
                level={updateLevel}
                count={updateCount}
                justUpdated={justUpdated}
                lastUpdateLabel={lastUpdateLabel}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 tabular-nums">
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5">
                  <p className="text-xs text-[#64748B]">
                    {roleView === 'admin'
                      ? lang === 'fr' ? 'Établissements clients' : 'Client Locations'
                      : lang === 'fr' ? 'Crédits de scan' : 'Scan Credits'}
                  </p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#14213D]">
                    {roleView === 'admin' ? clients.length : credits}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5">
                  <p className="text-xs text-[#64748B]">{lang === 'fr' ? 'Score audit (82 facteurs)' : 'Audit Score (82)'}</p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#0E7A6E]">{activeLoc.score}</p>
                </div>
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5">
                  <p className="text-xs text-[#64748B]">{lang === 'fr' ? 'Mentions IA (démo)' : 'AI Mentions (demo)'}</p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#14213D]">3 / 4</p>
                </div>
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5">
                  <p className="text-xs text-[#64748B]">{lang === 'fr' ? 'Avis clients (démo)' : 'Reviews (demo)'}</p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#14213D]">{activeLoc.reviews}</p>
                </div>
              </div>

              {roleView === 'admin' ? (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-[#E5EAF1] bg-white p-5">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="relative flex-1 max-w-sm">
                        <Search className="h-4 w-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={clientSearch}
                          onChange={(e) => setClientSearch(e.target.value)}
                          placeholder={lang === 'fr' ? 'Rechercher un client ou une ville...' : 'Search client or city...'}
                          className="w-full rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-[#16B8A6]"
                        />
                      </div>
                      <form onSubmit={handleAddDemoClient} className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={newClientName}
                          onChange={(e) => setNewClientName(e.target.value)}
                          placeholder={lang === 'fr' ? 'Nom établissement' : 'Business name'}
                          className="rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] px-3 py-2 text-sm focus:outline-none focus:border-[#16B8A6]"
                        />
                        <input
                          type="text"
                          value={newClientCity}
                          onChange={(e) => setNewClientCity(e.target.value)}
                          placeholder={lang === 'fr' ? 'Ville' : 'City'}
                          className="w-28 rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] px-3 py-2 text-sm focus:outline-none focus:border-[#16B8A6]"
                        />
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-3.5 py-2 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                          <span>{lang === 'fr' ? 'Ajouter' : 'Add'}</span>
                        </button>
                      </form>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#E5EAF1] bg-white overflow-x-auto">
                    <table className="w-full text-left text-sm min-w-[640px]">
                      <thead className="border-b border-[#E5EAF1] bg-[#F7F9FC] text-xs font-semibold text-[#14213D]">
                        <tr>
                          <th className="py-3 px-5">{lang === 'fr' ? 'Établissement' : 'Business'}</th>
                          <th className="py-3 px-4">{lang === 'fr' ? 'Ville' : 'City'}</th>
                          <th className="py-3 px-4">Score</th>
                          <th className="py-3 px-4">{lang === 'fr' ? 'Avis' : 'Reviews'}</th>
                          <th className="py-3 px-4">Plan</th>
                          <th className="py-3 px-4">{lang === 'fr' ? 'Statut' : 'Status'}</th>
                          <th className="py-3 px-5 text-right">{lang === 'fr' ? 'Action' : 'Action'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5EAF1] text-xs sm:text-sm tabular-nums">
                        {filteredClients.map((c) => (
                          <tr key={c.id} className="hover:bg-[#F7F9FC] transition-colors">
                            <td className="py-3 px-5 font-semibold text-[#14213D]">{c.name}</td>
                            <td className="py-3 px-4 text-[#64748B]">{c.city}</td>
                            <td className="py-3 px-4 font-mono-data text-[#0E7A6E] font-semibold">{c.score}</td>
                            <td className="py-3 px-4">{c.reviews}</td>
                            <td className="py-3 px-4">{c.plan}</td>
                            <td className="py-3 px-4">
                              <span className={`text-xs font-semibold ${c.status === 'active' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                                {c.status === 'active' ? (lang === 'fr' ? 'Actif' : 'Active') : (lang === 'fr' ? 'En attente' : 'Pending')}
                              </span>
                            </td>
                            <td className="py-3 px-5 text-right">
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveLocId(c.id);
                                  setSection('rankings');
                                }}
                                className="text-xs font-semibold text-[#0E7A6E] hover:underline"
                              >
                                {lang === 'fr' ? 'Ouvrir l’espace →' : 'Open workspace →'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <GeoRadialScanner
                  lang={lang}
                  businessName={activeLoc.name}
                  businessAddress={`${activeLoc.address}, ${activeLoc.city}`}
                  keyword={keyword}
                  onKeywordChange={setKeyword}
                  credits={credits}
                  onAddCredits={handleAddCredits}
                  onScanComplete={handleScanComplete}
                />
              )}
            </>
          )}

          {/* UPDATES & GREEN ACTION HUB */}
          {section === 'updates' && (
            <div className="space-y-6">
              <UpdateLevelBar
                lang={lang}
                level={updateLevel}
                count={updateCount}
                justUpdated={justUpdated}
                lastUpdateLabel={lastUpdateLabel}
              />

              <form onSubmit={handlePublishUpdate} className="rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#14213D]">
                    {lang === 'fr' ? 'Publier une mise à jour / tâche validée' : 'Publish an update'}
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {lang === 'fr'
                      ? 'Chaque action validée via le bouton vert fait progresser et illuminer le niveau de mise à jour en vert.'
                      : 'Each update submitted via the action button advances and highlights the update level in green.'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(['SEO', 'Posts', 'Plateforme'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setDraftCategory(cat)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors ${
                        draftCategory === cat ? 'bg-[#14213D] text-white border-[#14213D]' : 'bg-[#F7F9FC] text-[#475569] border-[#E5EAF1]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={draftUpdate}
                    onChange={(e) => setDraftUpdate(e.target.value)}
                    placeholder={lang === 'fr' ? 'Ex. Horaires mis à jour, nouvelle photo ajoutée...' : 'e.g. Updated hours, new photos added...'}
                    className="flex-1 rounded-xl border border-[#E5EAF1] bg-[#F7F9FC] px-4 py-3 text-sm focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#052E16] hover:bg-emerald-400 transition-colors shrink-0"
                  >
                    <Send className="h-4 w-4" />
                    <span>{lang === 'fr' ? 'Publier & valider' : 'Publish & Validate'}</span>
                  </button>
                </div>
              </form>

              <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6">
                <h3 className="font-display text-base font-bold text-[#14213D]">
                  {lang === 'fr' ? 'Historique des mises à jour' : 'Update History'}
                </h3>
                {updates.length === 0 ? (
                  <p className="mt-3 text-sm text-[#64748B]">
                    {lang === 'fr'
                      ? 'Aucune mise à jour enregistrée pour le moment. Publiez une action ou lancez un scan pour illuminer le niveau en vert.'
                      : 'No updates yet. Publish an update above or run a scan to illuminate the green level.'}
                  </p>
                ) : (
                  <ul className="mt-4 divide-y divide-[#E5EAF1]">
                    {updates.map((u) => (
                      <li key={u.id} className="py-3 flex items-center justify-between gap-3 text-sm">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                          <div className="min-w-0">
                            <p className="font-medium text-[#14213D] truncate">{u.title}</p>
                            <p className="text-xs text-[#64748B]">{u.category} · {u.role === 'admin' ? 'Admin' : 'Client'}</p>
                          </div>
                        </div>
                        <span className="font-mono-data text-xs text-emerald-600 dark:text-emerald-400 shrink-0">{u.at}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {/* LOCALBOOST AI CHAT */}
          {section === 'assistant' && (
            <AiAssistantChatView
              lang={lang}
              businessName={activeLoc.name}
              city={activeLoc.city}
              keyword={keyword}
              credits={credits}
              onAction={pushUpdate}
              onOpenMcp={() => setSection('mcp-autopilot')}
            />
          )}

          {/* LOCAL SEO HUB */}
          {section === 'rankings' && (
            <GeoRadialScanner
              lang={lang}
              businessName={activeLoc.name}
              businessAddress={`${activeLoc.address}, ${activeLoc.city}`}
              keyword={keyword}
              onKeywordChange={setKeyword}
              credits={credits}
              onAddCredits={handleAddCredits}
              onScanComplete={handleScanComplete}
            />
          )}
          {section === 'audit' && (
            <LocalSeoAuditView
              lang={lang}
              businessName={activeLoc.name}
              primaryKeyword={keyword}
              onAddCredits={handleAddCredits}
              onAction={pushUpdate}
            />
          )}
          {section === 'compare-profile' && (
            <CompareProfileView
              lang={lang}
              businessName={activeLoc.name}
              city={activeLoc.city}
              primaryKeyword={keyword}
              credits={credits}
              onAddCredits={handleAddCredits}
              onAction={pushUpdate}
            />
          )}
          {section === 'gmb-creator' && (
            <GmbProfileCreatorView
              lang={lang}
              businessName={activeLoc.name}
              address={activeLoc.address}
              city={activeLoc.city}
              primaryKeyword={keyword}
              onAction={pushUpdate}
            />
          )}
          {section === 'gbp-shield' && (
            <GmbProtectionShieldView
              lang={lang}
              businessName={activeLoc.name}
              address={activeLoc.address}
              city={activeLoc.city}
              primaryKeyword={keyword}
              onAction={pushUpdate}
            />
          )}
          {section === 'keywords' && (
            <LocalKeywordsView
              lang={lang}
              businessName={activeLoc.name}
              city={activeLoc.city}
              primaryKeyword={keyword}
              onSelectPrimaryKeyword={(kw, openMap) => {
                setKeyword(kw);
                if (openMap) setSection('rankings');
              }}
              onAction={pushUpdate}
            />
          )}
          {section === 'ai' && <AiVisibilityMockup lang={lang} />}
          {section === 'stats' && <StatsView lang={lang} businessName={activeLoc.name} onAction={pushUpdate} />}
          {section === 'posts' && <PostsCalendarView lang={lang} businessName={activeLoc.name} onAction={pushUpdate} />}
          {section === 'content-studio' && (
            <ContentStudioView
              lang={lang}
              businessName={activeLoc.name}
              city={activeLoc.city}
              primaryKeyword={keyword}
              onAction={pushUpdate}
            />
          )}
          {section === 'reviews' && <ReviewsInboxView lang={lang} businessName={activeLoc.name} onAction={pushUpdate} />}
          {section === 'competitors' && (
            <CompetitorsIntelligenceView
              lang={lang}
              businessName={activeLoc.name}
              city={activeLoc.city}
              primaryKeyword={keyword}
              onAction={pushUpdate}
            />
          )}

          {/* CORE LOCALBOOST SERVICES */}
          {section === 'websites' && <AiWebsiteBuilderApp lang={lang} businessName={activeLoc.name} onAction={pushUpdate} />}
          {section === 'ai-voice' && <ConnectedVoiceAiStudio lang={lang} onLog={pushUpdate} />}
          {section === 'card-scanner' && <CardScannerServiceView lang={lang} businessName={activeLoc.name} onAction={pushUpdate} />}
          {section === 'vcard-creator' && (
            <VCardCreatorStudio
              lang={lang}
              defaultCompany={activeLoc.name}
              onSendToQrStep={handleVCardToQr}
              onAction={pushUpdate}
            />
          )}
          {section === 'email-signature' && (
            <EmailSignatureStudioView
              lang={lang}
              businessName={activeLoc.name}
              address={activeLoc.address}
              city={activeLoc.city}
              onAction={pushUpdate}
            />
          )}
          {section === 'qr-codes' && (
            <DynamicQrStudio
              lang={lang}
              businessName={activeLoc.name}
              locationId={activeLoc.id}
              locationPersisted={Boolean(activeLoc.persisted)}
              stepBadge={qrPrefill ? (lang === 'fr' ? 'Étape 3' : lang === 'es' ? 'Paso 3' : 'Step 3') : undefined}
              prefill={qrPrefill}
              onAction={pushUpdate}
              compact
            />
          )}

          {/* ALL-IN-ONE FIELD SERVICE CRM */}
          {section === 'crm' && <FieldServiceCrmApp lang={lang} onLog={pushUpdate} />}
          {section === 'crm-admin' && (
            <CrmAdminModulesPanel onSaved={(msg) => pushUpdate(msg, 'Plateforme')} />
          )}

          {/* API & MCP */}
          {section === 'integrations' && (
            <div className="space-y-5">
              {canSeo && <McpAutopilotConsole onLog={pushUpdate} />}
              <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-5">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#14213D]">
                    {lang === 'fr' ? 'Autres connecteurs API' : 'Other API Connectors'}
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {lang === 'fr'
                      ? 'Connectez vos fournisseurs externes de manière sécurisée côté serveur.'
                      : 'Connect external providers securely server-side.'}
                  </p>
                </div>
                <div className="divide-y divide-[#E5EAF1]">
                  {integrations.map((intg) => (
                    <div key={intg.name} className="py-3.5 flex flex-wrap items-center justify-between gap-2 text-sm">
                      <div>
                        <p className="font-semibold text-[#14213D]">{intg.name}</p>
                        <p className="text-xs text-[#64748B]">{intg.scope}</p>
                      </div>
                      <span className="text-xs font-medium text-[#64748B]">
                        {lang === 'fr' ? 'Prêt à connecter' : 'Ready to connect'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SHARED BOARD */}
          {section === 'shared' && (
            <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 max-w-2xl space-y-4">
              <h2 className="font-display text-lg font-bold text-[#14213D]">
                {lang === 'fr' ? `Tableau de bord partagé — ${activeLoc.name}` : `Shared Board — ${activeLoc.name}`}
              </h2>
              <p className="text-sm text-[#475569]">
                {lang === 'fr'
                  ? 'Créez un lien en lecture seule en marque blanche pour partager les résultats de votre client.'
                  : 'Generate a white-label read-only report link for your client.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSharedCopied(true);
                  pushUpdate(lang === 'fr' ? `Lien partagé généré pour ${activeLoc.name}` : `Shared link generated for ${activeLoc.name}`, 'Plateforme');
                  window.setTimeout(() => setSharedCopied(false), 2200);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#052E16] hover:bg-emerald-400"
              >
                <Share2 className="h-4 w-4" />
                <span>{sharedCopied ? (lang === 'fr' ? 'Lien généré !' : 'Link generated!') : (lang === 'fr' ? 'Créer le lien partageable' : 'Create shareable link')}</span>
              </button>
            </div>
          )}

          {/* GOOGLE PROFILE LINK */}
          {section === 'gbp' && (
            <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 max-w-2xl space-y-4">
              <h2 className="font-display text-lg font-bold text-[#14213D]">
                {lang === 'fr' ? 'Connecter votre fiche Google Business' : 'Connect Google Business Profile'}
              </h2>
              <p className="text-sm text-[#475569]">
                {lang === 'fr'
                  ? 'Synchronisez vos horaires, photos, avis et posts Google directement dans LocalBoost. Nous configurerons l’accès OAuth ensemble lorsque vous validerez cette étape.'
                  : 'Sync hours, photos, reviews, and posts directly from Google once OAuth is connected.'}
              </p>
              <button
                type="button"
                onClick={() => pushUpdate(lang === 'fr' ? 'Préparation connexion Google validée' : 'Google link step acknowledged', 'Plateforme')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-4 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8]"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{lang === 'fr' ? 'Marquer cette étape prête' : 'Mark step ready'}</span>
              </button>
            </div>
          )}

          {/* ACCOUNT & ECOSYSTEM */}
          {section === 'billing' && (
            <BillingPlansView lang={lang} credits={credits} onAddCredits={handleAddCredits} onAction={pushUpdate} />
          )}
          {section === 'credits' && (
            <EarnCreditsView lang={lang} credits={credits} onAddCredits={handleAddCredits} onAction={pushUpdate} />
          )}
          {section === 'affiliate' && <AffiliateView lang={lang} onAction={pushUpdate} />}
          {section === 'roadmap' && <RoadmapView lang={lang} onAction={pushUpdate} />}
        </main>

        {/* Subtle platform footer */}
        <footer className="border-t border-[#E5EAF1] bg-white px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#64748B]">
          <span>© {new Date().getFullYear()} LocalBoost Workspace</span>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => onNavigate({ page: 'legal', legalId: 'privacy' })} className="hover:text-[#14213D]">
              {lang === 'fr' ? 'Confidentialité' : 'Privacy'}
            </button>
            <button type="button" onClick={() => onNavigate({ page: 'legal', legalId: 'terms' })} className="hover:text-[#14213D]">
              {lang === 'fr' ? 'Conditions' : 'Terms'}
            </button>
            <button type="button" onClick={() => onNavigate({ page: 'legal', legalId: 'contact' })} className="hover:text-[#14213D]">
              Contact
            </button>
          </div>
        </footer>
      </div>

      {addLocOpen && (
        <AddLocationWizardModal
          lang={lang}
          onClose={() => setAddLocOpen(false)}
          onComplete={(payload: NewLocationPayload) => {
            const newId = `loc-${Date.now()}`;
            const created: ClientLocation = {
              id: newId,
              name: payload.name,
              address: payload.address,
              city: payload.city,
              keyword: payload.keyword,
              score: '—',
              reviews: 0,
              plan: 'Professional',
              status: 'active',
              persisted: false,
            };
            setClients((prev) => [created, ...prev]);
            setActiveLocId(newId);
            setKeyword(payload.keyword);
            setAddLocOpen(false);
            pushUpdate(
              lang === 'fr'
                ? `Nouvel établissement ajouté : ${payload.name} (${payload.keywords.length} mots-clés)`
                : `New location added: ${payload.name} (${payload.keywords.length} keywords)`,
              'Plateforme',
            );
          }}
        />
      )}
    </div>
  );
}
