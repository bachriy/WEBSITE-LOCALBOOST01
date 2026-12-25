import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  QrCode,
  Download,
  Upload,
  X,
  Copy,
  Check,
  RefreshCw,
  ExternalLink,
  Trash2,
  PauseCircle,
  PlayCircle,
  Plus,
  Minus,
  Edit3,
  BarChart3,
  LogIn,
  Star,
  Calendar,
  UtensilsCrossed,
  IdCard,
  MessageCircle,
  Mail,
  MapPin,
  Link2,
  Share2,
  Instagram,
  Youtube,
  Video,
  Globe,
  Bookmark,
  MessageSquare,
  AlignLeft,
  Wifi,
  Info,
  LocateFixed,
} from 'lucide-react';
import {
  collection,
  doc,
  query,
  where,
  limit,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  type Timestamp,
} from 'firebase/firestore';
import type { Lang } from '../types/site';
import { useAuth } from '../context/AuthContext';
import { db, clampText, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  QR_SERVICE_TYPES,
  getQrServiceType,
  type QrServiceTypeDef,
  type QrServiceTypeId,
  type FirestoreQrType,
} from '../data/qrServiceTypes';
import { QrServiceInfoModal } from './QrServiceInfoModal';
import {
  RealQrCode,
  downloadQrPng,
  downloadQrSvg,
  normalizeHexColor,
  isValidHexColor,
  normalizeSafeHttpUrl,
  generateShortCode,
  buildDynamicQrUrl,
} from './RealQrCode';
import { RevealBlock } from './SectionMotion';

interface SavedQrRecord {
  shortCode: string;
  ownerId: string;
  locationId?: string;
  label: string;
  type: FirestoreQrType;
  destinationUrl: string;
  color: string;
  scanCount: number;
  isActive: boolean;
  updatedMs: number;
}

interface DynamicQrStudioProps {
  lang: Lang;
  businessName?: string;
  locationId?: string;
  locationPersisted?: boolean;
  stepBadge?: string;
  prefill?: {
    id: number;
    label: string;
    destination: string;
    preset: QrServiceTypeId;
    color?: string;
  } | null;
  onAction?: (message: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
  onOpenAuth?: (mode: 'login' | 'signup') => void;
  compact?: boolean;
}

const SWATCHES = ['#14213D', '#0E7A6E', '#16B8A6', '#1E293B', '#B45309'];
const MAX_LOGO_BYTES = 2 * 1024 * 1024;
const ALLOWED_LOGO_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];

const PRIMARY_QR_TYPES = QR_SERVICE_TYPES.filter((item) => item.primary);
const SECONDARY_QR_TYPES = QR_SERVICE_TYPES.filter((item) => !item.primary);

function renderServiceIcon(id: QrServiceTypeId, className = 'h-4 w-4') {
  switch (id) {
    case 'review':
      return <Star className={className} />;
    case 'booking':
      return <Calendar className={className} />;
    case 'menu':
      return <UtensilsCrossed className={className} />;
    case 'vcard':
      return <IdCard className={className} />;
    case 'whatsapp':
      return <MessageCircle className={className} />;
    case 'email':
      return <Mail className={className} />;
    case 'location':
      return <MapPin className={className} />;
    case 'url':
      return <Link2 className={className} />;
    case 'facebook':
      return <Share2 className={className} />;
    case 'instagram':
      return <Instagram className={className} />;
    case 'youtube':
      return <Youtube className={className} />;
    case 'tiktok':
      return <Video className={className} />;
    case 'x':
      return <Globe className={className} />;
    case 'pinterest':
      return <Bookmark className={className} />;
    case 'sms':
      return <MessageSquare className={className} />;
    case 'text':
      return <AlignLeft className={className} />;
    case 'wifi':
      return <Wifi className={className} />;
  }
}

function escapeWifiField(raw: string): string {
  return raw.replace(/([\\;,:"])/g, '\\$1');
}

function sanitizeCoord(raw: string, fallback: string, min: number, max: number): string {
  const num = Number.parseFloat(raw.trim().replace(',', '.'));
  if (!Number.isFinite(num) || num < min || num > max) return fallback;
  return num.toFixed(6).replace(/\.?0+$/, '');
}

function slugifyName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'demo';
}

function getDefaultContent(preset: QrServiceTypeId, businessName: string): string {
  const slug = slugifyName(businessName);
  switch (preset) {
    case 'review':
      return `https://g.page/r/${slug}/review`;
    case 'booking':
      return `https://localboost.app/book/${slug}`;
    case 'menu':
      return `https://localboost.app/menu/${slug}`;
    case 'url':
      return `https://localboost.app/${slug}`;
    case 'facebook':
      return `https://facebook.com/${slug}`;
    case 'instagram':
      return `https://instagram.com/${slug}`;
    case 'youtube':
      return `https://youtube.com/@${slug}`;
    case 'tiktok':
      return `https://tiktok.com/@${slug}`;
    case 'x':
      return `https://x.com/${slug}`;
    case 'pinterest':
      return `https://pinterest.com/${slug}`;
    case 'vcard':
      return `BEGIN:VCARD\nVERSION:3.0\nFN:${businessName}\nTEL:+1 (512) 555-0148\nEND:VCARD`;
    case 'wifi':
      return 'WIFI:T:WPA;S:ClientGuest;P:Welcome2026;;';
    case 'whatsapp':
      return 'https://wa.me/15125550148';
    case 'location':
      return 'https://maps.google.com/?q=30.267153,-97.743061';
    case 'email':
      return 'mailto:hello@northsidestudio.example';
    case 'sms':
      return 'sms:+15125550148';
    case 'text':
      return businessName;
  }
}

function detectPresetFromUrl(url: string, fallbackType: FirestoreQrType): QrServiceTypeId {
  const lower = url.toLowerCase();
  if (lower.startsWith('https://wa.me/') || lower.startsWith('http://wa.me/')) return 'whatsapp';
  if (lower.includes('maps.google.com/?q=') || lower.includes('google.com/maps?q=')) return 'location';
  if (lower.includes('facebook.com')) return 'facebook';
  if (lower.includes('instagram.com')) return 'instagram';
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'youtube';
  if (lower.includes('tiktok.com')) return 'tiktok';
  if (lower.includes('x.com/') || lower.includes('twitter.com/')) return 'x';
  if (lower.includes('pinterest.com')) return 'pinterest';
  return fallbackType;
}

function rasterizeImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read_failed'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result.startsWith('data:image/')) {
        reject(new Error('invalid_type'));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('decode_failed'));
      img.onload = () => {
        // Safely rasterize (including SVG) into a crisp <= 320px PNG data URL.
        const maxSide = 320;
        const aspect = img.naturalWidth > 0 && img.naturalHeight > 0 ? img.naturalWidth / img.naturalHeight : 1;
        let w = maxSide;
        let h = maxSide;
        if (aspect > 1) {
          h = Math.round(maxSide / aspect);
        } else {
          w = Math.round(maxSide * aspect);
        }
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, w);
        canvas.height = Math.max(1, h);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('canvas_failed'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/png'));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function DynamicQrStudio({
  lang,
  businessName = 'Northside Studio',
  locationId,
  locationPersisted = false,
  stepBadge,
  prefill = null,
  onAction,
  onOpenAuth,
  compact = false,
}: DynamicQrStudioProps) {
  const { authReady, user, isAdmin, signInWithGoogle } = useAuth();

  const [preset, setPreset] = useState<QrServiceTypeId>('review');
  const [showMoreTypes, setShowMoreTypes] = useState(false);
  const [infoModalService, setInfoModalService] = useState<QrServiceTypeDef | null>(null);

  const [label, setLabel] = useState<string>(
    lang === 'fr' ? `Avis Google — ${businessName}` : lang === 'es' ? `Reseña Google — ${businessName}` : `Google Review — ${businessName}`,
  );
  const [destination, setDestination] = useState<string>(() => getDefaultContent('review', businessName));

  // Smart form fields for specialized QR types
  const [emailTo, setEmailTo] = useState('hello@northsidestudio.example');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [waPhone, setWaPhone] = useState('+1 (512) 555-0148');
  const [waMessage, setWaMessage] = useState(
    lang === 'fr' ? 'Bonjour, je souhaite plus d’informations.' : lang === 'es' ? 'Hola, quiero más información.' : 'Hello, I would like more information.',
  );
  const [smsPhone, setSmsPhone] = useState('+1 (512) 555-0148');
  const [smsMessage, setSmsMessage] = useState('');
  const [lat, setLat] = useState('30.267153');
  const [lng, setLng] = useState('-97.743061');
  const [locBusy, setLocBusy] = useState(false);
  const [locError, setLocError] = useState('');
  const [wifiSsid, setWifiSsid] = useState('ClientGuest');
  const [wifiPass, setWifiPass] = useState('Welcome2026');
  const [wifiSec, setWifiSec] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');
  const [plainText, setPlainText] = useState(
    lang === 'fr' ? `Bienvenue chez ${businessName}` : lang === 'es' ? `Bienvenido a ${businessName}` : `Welcome to ${businessName}`,
  );

  const [color, setColor] = useState<string>('#14213D');
  const [hexInput, setHexInput] = useState<string>('#14213D');
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);
  const [logoName, setLogoName] = useState<string>('');
  const [logoError, setLogoError] = useState<string>('');

  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [savedQrs, setSavedQrs] = useState<SavedQrRecord[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState<'png' | 'svg' | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeService = useMemo(() => getQrServiceType(preset), [preset]);
  const isDynamicType = activeService.dynamic;

  const effectivePayload = useMemo(() => {
    switch (preset) {
      case 'email': {
        const params = new URLSearchParams();
        if (emailSubject.trim()) params.set('subject', emailSubject.trim());
        if (emailBody.trim()) params.set('body', emailBody.trim());
        const qs = params.toString();
        const addr = emailTo.trim() || 'hello@northsidestudio.example';
        return `mailto:${addr}${qs ? `?${qs}` : ''}`;
      }
      case 'whatsapp': {
        const digits = waPhone.replace(/[^\d]/g, '') || '15125550148';
        const text = waMessage.trim();
        return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
      }
      case 'sms': {
        const digits = smsPhone.replace(/[^\d+]/g, '') || '+15125550148';
        const text = smsMessage.trim();
        return `sms:${digits}${text ? `?body=${encodeURIComponent(text)}` : ''}`;
      }
      case 'location': {
        const safeLat = sanitizeCoord(lat, '30.267153', -90, 90);
        const safeLng = sanitizeCoord(lng, '-97.743061', -180, 180);
        return `https://maps.google.com/?q=${safeLat},${safeLng}`;
      }
      case 'wifi': {
        const ssid = escapeWifiField(wifiSsid.trim() || 'ClientGuest');
        const pass = wifiSec === 'nopass' ? '' : escapeWifiField(wifiPass);
        return `WIFI:T:${wifiSec};S:${ssid};P:${pass};;`;
      }
      case 'text':
        return plainText.trim() || businessName;
      default:
        return destination.trim();
    }
  }, [preset, emailTo, emailSubject, emailBody, waPhone, waMessage, smsPhone, smsMessage, lat, lng, wifiSsid, wifiPass, wifiSec, plainText, businessName, destination]);

  const safeHttpUrl = isDynamicType ? normalizeSafeHttpUrl(effectivePayload) : null;
  const previewValue = editingCode && isDynamicType ? buildDynamicQrUrl(editingCode) : effectivePayload || 'https://localboost.app';
  const hexIsValid = isValidHexColor(hexInput);

  const flashStatus = useCallback((kind: 'ok' | 'err', text: string) => {
    setStatusMsg({ kind, text });
    window.setTimeout(() => setStatusMsg(null), 3200);
  }, []);

  const loadSavedQrs = useCallback(async () => {
    if (!authReady || !user) {
      setSavedQrs([]);
      return;
    }
    setLoadingList(true);
    try {
      const q = isAdmin
        ? query(collection(db, 'qrCodes'), limit(30))
        : query(collection(db, 'qrCodes'), where('ownerId', '==', user.uid), limit(30));
      const snap = await getDocs(q);
      const list: SavedQrRecord[] = snap.docs.map((d) => {
        const data = d.data();
        const ts = data.updatedAt as Timestamp | undefined;
        return {
          shortCode: d.id,
          ownerId: String(data.ownerId || ''),
          locationId: data.locationId ? String(data.locationId) : undefined,
          label: String(data.label || d.id),
          type: (data.type as FirestoreQrType) || 'url',
          destinationUrl: String(data.destinationUrl || ''),
          color: normalizeHexColor(String(data.color || '#14213D')),
          scanCount: typeof data.scanCount === 'number' ? data.scanCount : 0,
          isActive: data.isActive !== false,
          updatedMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : 0,
        };
      });
      list.sort((a, b) => b.updatedMs - a.updatedMs);
      setSavedQrs(list);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'qrCodes');
      } catch {
        // Diagnostics logged.
      }
    } finally {
      setLoadingList(false);
    }
  }, [authReady, user, isAdmin]);

  useEffect(() => {
    void loadSavedQrs();
  }, [loadSavedQrs]);

  useEffect(() => {
    if (!prefill) return;
    setEditingCode(null);
    setPreset(prefill.preset);
    if (!getQrServiceType(prefill.preset).primary) setShowMoreTypes(true);
    setLabel(prefill.label);
    setDestination(prefill.destination);
    if (prefill.color && isValidHexColor(prefill.color)) {
      const normalized = normalizeHexColor(prefill.color);
      setColor(normalized);
      setHexInput(normalized);
    }
  }, [prefill]);

  const handleSelectPreset = (next: QrServiceTypeId, openModal = false) => {
    const def = getQrServiceType(next);
    setPreset(next);
    if (!def.primary) setShowMoreTypes(true);
    if (!editingCode) {
      setDestination(getDefaultContent(next, businessName));
      setLabel(`${def.label[lang]} — ${businessName}`);
    } else if (!def.dynamic) {
      setEditingCode(null);
      setDestination(getDefaultContent(next, businessName));
    }
    if (openModal) {
      setInfoModalService(def);
    }
  };

  const handleUseMyLocation = () => {
    setLocError('');
    if (!navigator.geolocation) {
      setLocError(
        lang === 'fr'
          ? 'La géolocalisation n’est pas disponible sur ce navigateur.'
          : lang === 'es'
          ? 'La geolocalización no está disponible en este navegador.'
          : 'Geolocation is not available in this browser.',
      );
      return;
    }
    setLocBusy(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(pos.coords.latitude.toFixed(6));
        setLng(pos.coords.longitude.toFixed(6));
        setLocBusy(false);
      },
      () => {
        setLocBusy(false);
        setLocError(
          lang === 'fr'
            ? 'Accès à la position refusé. Saisissez les coordonnées manuellement.'
            : lang === 'es'
            ? 'Acceso denegado. Introduce las coordenadas manualmente.'
            : 'Location access denied. Enter coordinates manually.',
        );
      },
      { timeout: 8000 },
    );
  };

  const handleHexInputChange = (raw: string) => {
    setHexInput(raw);
    if (isValidHexColor(raw)) {
      setColor(normalizeHexColor(raw));
    }
  };

  const handlePickSwatch = (hex: string) => {
    const normalized = normalizeHexColor(hex);
    setColor(normalized);
    setHexInput(normalized);
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setLogoError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ALLOWED_LOGO_TYPES.includes(file.type)) {
      setLogoError(
        lang === 'fr'
          ? 'Format non pris en charge. Utilisez PNG, JPG, WebP ou SVG.'
          : lang === 'es'
          ? 'Formato no válido. Usa PNG, JPG, WebP o SVG.'
          : 'Unsupported format. Please upload PNG, JPG, WebP, or SVG.',
      );
      e.target.value = '';
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      setLogoError(
        lang === 'fr' ? 'Le logo doit faire moins de 2 Mo.' : lang === 'es' ? 'El logo debe pesar menos de 2 MB.' : 'Logo must be under 2 MB.',
      );
      e.target.value = '';
      return;
    }
    try {
      const dataUrl = await rasterizeImageFile(file);
      setLogoDataUrl(dataUrl);
      setLogoName(file.name);
    } catch {
      setLogoError(
        lang === 'fr' ? 'Impossible de lire cette image.' : lang === 'es' ? 'No se pudo leer la imagen.' : 'Could not read image file.',
      );
    }
    e.target.value = '';
  };

  const handleRemoveLogo = () => {
    setLogoDataUrl(null);
    setLogoName('');
    setLogoError('');
  };

  const handleDownload = async (format: 'png' | 'svg') => {
    setExporting(format);
    try {
      const slug = editingCode || slugifyName(label || preset);
      if (format === 'png') {
        await downloadQrPng({
          value: previewValue,
          color,
          logoDataUrl,
          filename: `localboost-qr-${slug}.png`,
          pixelSize: 1024,
        });
      } else {
        await downloadQrSvg({
          value: previewValue,
          color,
          logoDataUrl,
          filename: `localboost-qr-${slug}.svg`,
        });
      }
      onAction?.(
        lang === 'fr'
          ? `QR Code exporté en ${format.toUpperCase()} (${label || preset})`
          : `QR code exported as ${format.toUpperCase()}`,
        'Plateforme',
      );
    } finally {
      setExporting(null);
    }
  };

  const handleSaveDynamicQr = async () => {
    if (!user) {
      if (onOpenAuth) {
        onOpenAuth('login');
      } else {
        await signInWithGoogle();
      }
      return;
    }
    if (!isDynamicType) {
      flashStatus(
        'err',
        lang === 'fr'
          ? 'Ce type de QR s’exporte directement hors ligne. Choisissez un service dynamique pour activer le lien court.'
          : lang === 'es'
          ? 'Este QR se exporta directamente sin conexión. Elige un servicio dinámico para activar el enlace corto.'
          : 'This QR type exports directly offline. Select a dynamic service to enable live redirects.',
      );
      return;
    }
    const validUrl = normalizeSafeHttpUrl(effectivePayload);
    if (!validUrl) {
      flashStatus(
        'err',
        lang === 'fr'
          ? 'Veuillez saisir une destination valide (ex. https://exemple.fr).'
          : lang === 'es'
          ? 'Introduce una URL válida (ej. https://ejemplo.es).'
          : 'Please enter a valid web URL (e.g. https://example.com).',
      );
      return;
    }

    const cleanLabel = clampText(label || businessName, 80);
    const cleanColor = normalizeHexColor(color);
    const firestoreType: FirestoreQrType = activeService.firestoreType;
    setSaving(true);

    try {
      if (editingCode) {
        const ref = doc(db, 'qrCodes', editingCode);
        await updateDoc(ref, {
          label: cleanLabel,
          type: firestoreType,
          destinationUrl: validUrl,
          color: cleanColor,
          updatedAt: serverTimestamp(),
        });
        setSavedQrs((prev) =>
          prev.map((q) =>
            q.shortCode === editingCode
              ? { ...q, label: cleanLabel, type: firestoreType, destinationUrl: validUrl, color: cleanColor, updatedMs: Date.now() }
              : q,
          ),
        );
        if (preset !== 'whatsapp' && preset !== 'location') setDestination(validUrl);
        flashStatus(
          'ok',
          lang === 'fr'
            ? 'Destination mise à jour — le QR déjà imprimé redirige instantanément !'
            : lang === 'es'
            ? 'Destino actualizado: el QR impreso redirige al instante.'
            : 'Destination updated — your printed QR code redirects immediately!',
        );
        onAction?.(
          lang === 'fr' ? `QR dynamique mis à jour : ${cleanLabel}` : `Dynamic QR updated: ${cleanLabel}`,
          'Plateforme',
        );
      } else {
        const shortCode = generateShortCode(businessName.slice(0, 4) || 'lb');
        const payload: Record<string, unknown> = {
          shortCode,
          ownerId: user.uid,
          label: cleanLabel,
          type: firestoreType,
          destinationUrl: validUrl,
          color: cleanColor,
          scanCount: 0,
          isActive: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (locationId && locationPersisted) {
          payload.locationId = locationId;
        }
        await setDoc(doc(db, 'qrCodes', shortCode), payload);
        const created: SavedQrRecord = {
          shortCode,
          ownerId: user.uid,
          locationId: locationId && locationPersisted ? locationId : undefined,
          label: cleanLabel,
          type: firestoreType,
          destinationUrl: validUrl,
          color: cleanColor,
          scanCount: 0,
          isActive: true,
          updatedMs: Date.now(),
        };
        setSavedQrs((prev) => [created, ...prev]);
        setEditingCode(shortCode);
        if (preset !== 'whatsapp' && preset !== 'location') setDestination(validUrl);
        flashStatus(
          'ok',
          lang === 'fr'
            ? 'QR dynamique créé ! Téléchargez-le maintenant en PNG ou SVG.'
            : lang === 'es'
            ? 'QR dinámico creado. Descárgalo en PNG o SVG.'
            : 'Dynamic QR created! Download it now as PNG or SVG.',
        );
        onAction?.(
          lang === 'fr' ? `QR dynamique créé : ${cleanLabel}` : `Dynamic QR created: ${cleanLabel}`,
          'Plateforme',
        );
      }
    } catch (err) {
      try {
        handleFirestoreError(err, editingCode ? OperationType.UPDATE : OperationType.CREATE, 'qrCodes');
      } catch {
        // Logged
      }
      flashStatus(
        'err',
        lang === 'fr'
          ? 'Enregistrement impossible. Vérifiez votre connexion Google et réessayez.'
          : 'Could not save QR code. Check your Google sign-in and try again.',
      );
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (item: SavedQrRecord) => {
    try {
      const nextActive = !item.isActive;
      await updateDoc(doc(db, 'qrCodes', item.shortCode), {
        isActive: nextActive,
        updatedAt: serverTimestamp(),
      });
      setSavedQrs((prev) =>
        prev.map((q) => (q.shortCode === item.shortCode ? { ...q, isActive: nextActive } : q)),
      );
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `qrCodes/${item.shortCode}`);
      } catch {
        // Logged
      }
    }
  };

  const handleDelete = async (item: SavedQrRecord) => {
    try {
      await deleteDoc(doc(db, 'qrCodes', item.shortCode));
      setSavedQrs((prev) => prev.filter((q) => q.shortCode !== item.shortCode));
      if (editingCode === item.shortCode) {
        setEditingCode(null);
      }
      flashStatus(
        'ok',
        lang === 'fr' ? 'QR dynamique supprimé.' : lang === 'es' ? 'QR dinámico eliminado.' : 'Dynamic QR deleted.',
      );
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `qrCodes/${item.shortCode}`);
      } catch {
        // Logged
      }
    }
  };

  const handleEditRecord = (item: SavedQrRecord) => {
    const detected = detectPresetFromUrl(item.destinationUrl, item.type);
    setEditingCode(item.shortCode);
    setPreset(detected);
    if (!getQrServiceType(detected).primary) setShowMoreTypes(true);
    setLabel(item.label);
    setDestination(item.destinationUrl);
    setColor(item.color);
    setHexInput(item.color);

    if (detected === 'whatsapp') {
      try {
        const parsed = new URL(item.destinationUrl);
        const phone = parsed.pathname.replace(/^\//, '');
        if (phone) setWaPhone(`+${phone}`);
        const text = parsed.searchParams.get('text');
        if (text !== null) setWaMessage(text);
      } catch {
        // Keep current fields
      }
    } else if (detected === 'location') {
      try {
        const parsed = new URL(item.destinationUrl);
        const q = parsed.searchParams.get('q') || '';
        const [latPart, lngPart] = q.split(',');
        if (latPart && lngPart) {
          setLat(latPart.trim());
          setLng(lngPart.trim());
        }
      } catch {
        // Keep current fields
      }
    }
  };

  const handleResetNew = () => {
    setEditingCode(null);
    setPreset('review');
    setLabel(
      lang === 'fr' ? `Avis Google — ${businessName}` : lang === 'es' ? `Reseña Google — ${businessName}` : `Google Review — ${businessName}`,
    );
    setDestination(getDefaultContent('review', businessName));
  };

  const handleCopyLink = async (shortCode: string) => {
    const url = buildDynamicQrUrl(shortCode);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedCode(shortCode);
      window.setTimeout(() => setCopiedCode(null), 1800);
    } catch {
      // Clipboard blocked in some iframes
    }
  };

  const activeShortUrl = editingCode && isDynamicType ? buildDynamicQrUrl(editingCode) : null;

  return (
    <div className="space-y-6">
      <RevealBlock variant="depth">
      <div className={`relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8 shadow-sm'}`}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Builder Controls */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                {stepBadge && (
                  <span className="inline-flex items-center rounded-md bg-[#14213D] dark:bg-[#16B8A6] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white dark:text-[#0B1426]">
                    {stepBadge}
                  </span>
                )}
                <QrCode className="h-5 w-5 text-[#16B8A6]" />
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr'
                    ? 'Personnalisez votre QR Code'
                    : lang === 'es'
                    ? 'Personaliza tu código QR'
                    : 'Dynamic QR Code Studio'}
                </h2>
              </div>
              {editingCode && (
                <button
                  type="button"
                  onClick={handleResetNew}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] px-2.5 py-1 text-xs font-semibold text-[#475569] dark:text-slate-300 hover:bg-[#F7F9FC] dark:hover:bg-white/10"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{lang === 'fr' ? 'Nouveau QR' : lang === 'es' ? 'Nuevo QR' : 'New QR'}</span>
                </button>
              )}
            </div>

            {editingCode && (
              <div className="rounded-xl border border-[#16B8A6]/40 bg-[#16B8A6]/10 px-3.5 py-2.5 text-xs text-[#0E7A6E] dark:text-[#2DD4BF] flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">
                  {lang === 'fr'
                    ? `Mode édition dynamique (${editingCode}) — modifiez la destination sans réimprimer.`
                    : lang === 'es'
                    ? `Modo edición dinámica (${editingCode}) — cambia el destino sin reimprimir.`
                    : `Editing dynamic QR (${editingCode}) — update destination without reprinting.`}
                </span>
              </div>
            )}

            {/* Deep Navy LocalBoost Service Icon Bar (8 primary + expandable +Plus) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#334155] dark:text-slate-300">
                  {lang === 'fr'
                    ? 'Choisissez un type de service QR'
                    : lang === 'es'
                    ? 'Elige un tipo de servicio QR'
                    : 'Choose a QR service type'}
                </span>
                <button
                  type="button"
                  onClick={() => setInfoModalService(activeService)}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:bg-[#16B8A6]/10 transition-colors"
                >
                  <Info className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'fr'
                      ? `À propos : ${activeService.label[lang]}`
                      : lang === 'es'
                      ? `Acerca de: ${activeService.label[lang]}`
                      : `About ${activeService.label[lang]}`}
                  </span>
                </button>
              </div>

              <div className="rounded-xl bg-[#0B1426] p-2.5 space-y-2">
                <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-1.5">
                  {PRIMARY_QR_TYPES.map((item) => {
                    const selected = preset === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectPreset(item.id, true)}
                        className={`flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2.5 text-center transition-colors border ${
                          selected
                            ? 'bg-[#16B8A6] text-[#0B1426] border-[#16B8A6] font-bold shadow-sm'
                            : 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10 hover:border-white/25'
                        }`}
                      >
                        {renderServiceIcon(item.id, 'h-4 w-4 shrink-0')}
                        <span className="text-[10px] leading-tight line-clamp-1">{item.label[lang]}</span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setShowMoreTypes((prev) => !prev)}
                    aria-expanded={showMoreTypes}
                    className={`flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2.5 text-center transition-colors border font-bold ${
                      showMoreTypes
                        ? 'bg-white text-[#0B1426] border-white'
                        : 'bg-[#F4B942] text-[#0B1426] border-[#F4B942] hover:bg-[#f6c55c]'
                    }`}
                  >
                    {showMoreTypes ? <Minus className="h-4 w-4 shrink-0" /> : <Plus className="h-4 w-4 shrink-0" />}
                    <span className="text-[10px] leading-tight">
                      {showMoreTypes
                        ? lang === 'fr' ? 'Moins' : lang === 'es' ? 'Menos' : 'Less'
                        : lang === 'fr' ? 'Plus' : lang === 'es' ? 'Más' : 'More'}
                    </span>
                  </button>
                </div>

                {showMoreTypes && (
                  <div className="pt-2 border-t border-white/10 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-1.5">
                    {SECONDARY_QR_TYPES.map((item) => {
                      const selected = preset === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectPreset(item.id, true)}
                          className={`flex flex-col items-center justify-center gap-1 rounded-lg px-2 py-2.5 text-center transition-colors border ${
                            selected
                              ? 'bg-[#16B8A6] text-[#0B1426] border-[#16B8A6] font-bold shadow-sm'
                              : 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10 hover:border-white/25'
                          }`}
                        >
                          {renderServiceIcon(item.id, 'h-4 w-4 shrink-0')}
                          <span className="text-[10px] leading-tight line-clamp-1">{item.label[lang]}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                {lang === 'fr'
                  ? 'Cliquez sur n’importe quel service pour afficher sa fiche explicative LocalBoost et un aperçu scannable.'
                  : lang === 'es'
                  ? 'Haz clic en cualquier servicio para abrir su ficha explicativa LocalBoost.'
                  : 'Click any service icon to preview its LocalBoost guide and scannable example.'}
              </p>
            </div>

            {/* Label */}
            <div>
              <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5">
                {lang === 'fr' ? 'Nom du support (ex. Comptoir caisse)' : lang === 'es' ? 'Nombre del soporte' : 'QR Label (e.g. Counter Stand)'}
              </label>
              <input
                type="text"
                maxLength={80}
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder={lang === 'fr' ? 'Avis Google comptoir' : 'Counter review stand'}
                className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] px-3.5 py-2.5 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
              />
            </div>

            {/* Smart Form per Service Type */}
            {preset === 'email' ? (
              <div className="space-y-3 rounded-xl border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] p-4">
                <div>
                  <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1">
                    {lang === 'fr' ? 'Adresse e-mail destinataire' : lang === 'es' ? 'Correo destinatario' : 'Recipient email'}
                  </label>
                  <input
                    type="email"
                    maxLength={160}
                    value={emailTo}
                    onChange={(e) => setEmailTo(e.target.value)}
                    placeholder="contact@entreprise.fr"
                    className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-3.5 py-2 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1">
                    {lang === 'fr' ? 'Objet' : lang === 'es' ? 'Asunto' : 'Subject'}
                  </label>
                  <input
                    type="text"
                    maxLength={140}
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    placeholder={lang === 'fr' ? 'Demande de devis' : lang === 'es' ? 'Solicitud de presupuesto' : 'Quote request'}
                    className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-3.5 py-2 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1">
                    {lang === 'fr' ? 'Message prérempli' : lang === 'es' ? 'Mensaje prellenado' : 'Pre-filled message'}
                  </label>
                  <textarea
                    rows={2}
                    maxLength={500}
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    placeholder={lang === 'fr' ? 'Bonjour, je souhaite...' : 'Hello, I would like...'}
                    className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-3.5 py-2 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none resize-none"
                  />
                </div>
              </div>
            ) : preset === 'whatsapp' ? (
              <div className="space-y-3 rounded-xl border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] p-4">
                <div>
                  <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1">
                    {lang === 'fr' ? 'Numéro WhatsApp (format international)' : lang === 'es' ? 'Número WhatsApp (internacional)' : 'WhatsApp number (international format)'}
                  </label>
                  <input
                    type="tel"
                    maxLength={24}
                    value={waPhone}
                    onChange={(e) => setWaPhone(e.target.value)}
                    placeholder="+1 (512) 555-0148"
                    className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-3.5 py-2 text-sm font-mono-data text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1">
                    {lang === 'fr' ? 'Message prérempli' : lang === 'es' ? 'Mensaje preescrito' : 'Pre-filled message'}
                  </label>
                  <textarea
                    rows={2}
                    maxLength={400}
                    value={waMessage}
                    onChange={(e) => setWaMessage(e.target.value)}
                    placeholder={lang === 'fr' ? 'Bonjour !' : 'Hello!'}
                    className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-3.5 py-2 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none resize-none"
                  />
                </div>
              </div>
            ) : preset === 'sms' ? (
              <div className="space-y-3 rounded-xl border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] p-4">
                <div>
                  <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1">
                    {lang === 'fr' ? 'Numéro de téléphone' : lang === 'es' ? 'Número de teléfono' : 'Phone number'}
                  </label>
                  <input
                    type="tel"
                    maxLength={24}
                    value={smsPhone}
                    onChange={(e) => setSmsPhone(e.target.value)}
                    placeholder="+1 (512) 555-0148"
                    className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-3.5 py-2 text-sm font-mono-data text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1">
                    {lang === 'fr' ? 'Message SMS prérempli' : lang === 'es' ? 'Mensaje SMS' : 'SMS message'}
                  </label>
                  <textarea
                    rows={2}
                    maxLength={320}
                    value={smsMessage}
                    onChange={(e) => setSmsMessage(e.target.value)}
                    placeholder={lang === 'fr' ? 'Pouvez-vous me rappeler ?' : 'Please call me back.'}
                    className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-3.5 py-2 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none resize-none"
                  />
                </div>
              </div>
            ) : preset === 'location' ? (
              <div className="space-y-3 rounded-xl border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1">
                      {lang === 'fr' ? 'Latitude' : lang === 'es' ? 'Latitud' : 'Latitude'}
                    </label>
                    <input
                      type="text"
                      maxLength={20}
                      value={lat}
                      onChange={(e) => setLat(e.target.value)}
                      placeholder="30.267153"
                      className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-3.5 py-2 text-sm font-mono-data text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1">
                      {lang === 'fr' ? 'Longitude' : lang === 'es' ? 'Longitud' : 'Longitude'}
                    </label>
                    <input
                      type="text"
                      maxLength={20}
                      value={lng}
                      onChange={(e) => setLng(e.target.value)}
                      placeholder="-97.743061"
                      className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-3.5 py-2 text-sm font-mono-data text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={locBusy}
                    onClick={handleUseMyLocation}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-white hover:border-[#16B8A6] disabled:opacity-60"
                  >
                    <LocateFixed className="h-3.5 w-3.5 text-[#16B8A6]" />
                    <span>
                      {locBusy
                        ? '...'
                        : lang === 'fr'
                        ? 'Utiliser ma position'
                        : lang === 'es'
                        ? 'Usar mi ubicación'
                        : 'Use my location'}
                    </span>
                  </button>
                  <a
                    href={effectivePayload}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
                  >
                    <span>{lang === 'fr' ? 'Ouvrir dans Google Maps' : lang === 'es' ? 'Abrir en Google Maps' : 'Open in Google Maps'}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                {locError && <p className="text-xs text-rose-600">{locError}</p>}
              </div>
            ) : preset === 'wifi' ? (
              <div className="space-y-3 rounded-xl border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1">
                      {lang === 'fr' ? 'Nom du réseau (SSID)' : lang === 'es' ? 'Nombre de red (SSID)' : 'Network name (SSID)'}
                    </label>
                    <input
                      type="text"
                      maxLength={64}
                      value={wifiSsid}
                      onChange={(e) => setWifiSsid(e.target.value)}
                      placeholder="ClientGuest"
                      className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-3.5 py-2 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1">
                      {lang === 'fr' ? 'Sécurité' : lang === 'es' ? 'Seguridad' : 'Encryption'}
                    </label>
                    <select
                      value={wifiSec}
                      onChange={(e) => setWifiSec(e.target.value as 'WPA' | 'WEP' | 'nopass')}
                      className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-3.5 py-2 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                    >
                      <option value="WPA">WPA / WPA2</option>
                      <option value="WEP">WEP</option>
                      <option value="nopass">{lang === 'fr' ? 'Aucun mot de passe' : lang === 'es' ? 'Sin contraseña' : 'None (Open)'}</option>
                    </select>
                  </div>
                </div>
                {wifiSec !== 'nopass' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1">
                      {lang === 'fr' ? 'Mot de passe Wi-Fi' : lang === 'es' ? 'Contraseña Wi-Fi' : 'Wi-Fi password'}
                    </label>
                    <input
                      type="text"
                      maxLength={64}
                      value={wifiPass}
                      onChange={(e) => setWifiPass(e.target.value)}
                      placeholder="Welcome2026"
                      className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-3.5 py-2 text-sm font-mono-data text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                    />
                  </div>
                )}
              </div>
            ) : preset === 'text' ? (
              <div>
                <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5">
                  {lang === 'fr' ? 'Texte ou code promo à afficher' : lang === 'es' ? 'Texto o cupón a mostrar' : 'Text or promo code'}
                </label>
                <textarea
                  rows={3}
                  maxLength={600}
                  value={plainText}
                  onChange={(e) => setPlainText(e.target.value)}
                  placeholder={activeService.placeholder}
                  className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] px-3.5 py-2.5 text-sm text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none resize-none"
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5">
                  {isDynamicType
                    ? lang === 'fr'
                      ? 'Lien de destination (modifiable à tout moment)'
                      : lang === 'es'
                      ? 'URL de destino (editable en cualquier momento)'
                      : 'Destination URL (editable anytime)'
                    : lang === 'fr'
                    ? 'Contenu direct (vCard)'
                    : 'Direct payload (vCard)'}
                </label>
                <input
                  type="text"
                  maxLength={1000}
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder={activeService.placeholder}
                  className="w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] px-3.5 py-2.5 text-sm font-mono-data text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                />
                {isDynamicType && destination.trim().length > 0 && !safeHttpUrl && (
                  <p className="mt-1 text-xs text-rose-600">
                    {lang === 'fr'
                      ? 'Entrez un lien web valide commençant par https:// ou http://.'
                      : 'Enter a valid web URL starting with https:// or http://.'}
                  </p>
                )}
              </div>
            )}

            {!isDynamicType && (
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                {lang === 'fr'
                  ? 'Ce QR fonctionne directement hors ligne sans redirection serveur et s’exporte en PNG / SVG.'
                  : lang === 'es'
                  ? 'Este QR funciona sin conexión y se exporta en PNG / SVG.'
                  : 'This QR code works directly offline without a redirect link and exports to PNG / SVG.'}
              </p>
            )}

            {/* Hex Color Field + Picker + Swatches */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300">
                {lang === 'fr' ? 'Couleur du QR code (code hexadécimal)' : lang === 'es' ? 'Color del QR (código HEX)' : 'QR Color (hex code)'}
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] px-2.5 py-1.5">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => handlePickSwatch(e.target.value)}
                    aria-label={lang === 'fr' ? 'Sélecteur de couleur' : 'Color picker'}
                    className="h-7 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
                  />
                  <input
                    type="text"
                    value={hexInput}
                    onChange={(e) => handleHexInputChange(e.target.value)}
                    maxLength={7}
                    spellCheck={false}
                    placeholder="#14213D"
                    aria-label={lang === 'fr' ? 'Code couleur hexadécimal' : 'Hex color code'}
                    className="w-24 bg-transparent text-sm font-mono-data font-semibold text-[#14213D] dark:text-white focus:outline-none uppercase"
                  />
                </div>

                <div className="flex items-center gap-2">
                  {SWATCHES.map((sw) => (
                    <button
                      key={sw}
                      type="button"
                      onClick={() => handlePickSwatch(sw)}
                      style={{ backgroundColor: sw }}
                      aria-label={`Color ${sw}`}
                      title={sw}
                      className={`h-7 w-7 rounded-full border-2 transition-transform ${
                        color.toUpperCase() === sw.toUpperCase()
                          ? 'border-[#16B8A6] scale-110 ring-2 ring-[#16B8A6]/30'
                          : 'border-white shadow-sm'
                      }`}
                    />
                  ))}
                </div>
              </div>
              {!hexIsValid && (
                <p className="text-[11px] text-amber-600">
                  {lang === 'fr' ? 'Format attendu : #14213D (3 ou 6 caractères hexadécimaux).' : 'Expected format: #14213D (3 or 6 hex digits).'}
                </p>
              )}
            </div>

            {/* Center Logo Upload */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[#334155] dark:text-slate-300">
                {lang === 'fr' ? 'Logo au centre (optionnel)' : lang === 'es' ? 'Logo en el centro (opcional)' : 'Center logo (optional)'}
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={handleLogoUpload}
                className="hidden"
              />
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] px-3.5 py-2 text-xs font-semibold text-[#14213D] dark:text-white hover:border-[#16B8A6] transition-colors"
                >
                  <Upload className="h-3.5 w-3.5 text-[#16B8A6]" />
                  <span>
                    {logoDataUrl
                      ? lang === 'fr' ? 'Changer le logo' : lang === 'es' ? 'Cambiar logo' : 'Change logo'
                      : lang === 'fr' ? 'Importer un logo' : lang === 'es' ? 'Subir logo' : 'Upload logo'}
                  </span>
                </button>
                {logoDataUrl && (
                  <>
                    <span className="text-xs text-[#64748B] dark:text-slate-400 truncate max-w-[180px]">{logoName}</span>
                    <button
                      type="button"
                      onClick={handleRemoveLogo}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-500/10"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>{lang === 'fr' ? 'Retirer' : lang === 'es' ? 'Quitar' : 'Remove'}</span>
                    </button>
                  </>
                )}
              </div>
              {logoError && <p className="text-xs text-rose-600">{logoError}</p>}
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                {lang === 'fr'
                  ? 'PNG, JPG, WebP ou SVG (max 2 Mo). Le logo est intégré directement dans l’aperçu et vos exports PNG/SVG avec correction d’erreur renforcée.'
                  : 'PNG, JPG, WebP, or SVG (max 2 MB). Embedded directly in the preview and PNG/SVG downloads with high error correction.'}
              </p>
            </div>

            {/* Save / Update Dynamic Link CTA */}
            {isDynamicType && (
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSaveDynamicQr}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#052E16] hover:bg-emerald-400 transition-colors disabled:opacity-60"
                >
                  {user ? <Check className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
                  <span>
                    {!user
                      ? lang === 'fr'
                        ? 'Connexion Google pour activer le lien dynamique'
                        : lang === 'es'
                        ? 'Conectar Google para activar el enlace dinámico'
                        : 'Sign in with Google to activate dynamic link'
                      : saving
                      ? lang === 'fr' ? 'Enregistrement...' : 'Saving...'
                      : editingCode
                      ? lang === 'fr' ? 'Mettre à jour la destination' : lang === 'es' ? 'Actualizar destino' : 'Update destination'
                      : lang === 'fr' ? 'Créer le QR dynamique' : lang === 'es' ? 'Crear QR dinámico' : 'Create Dynamic QR'}
                  </span>
                </button>
              </div>
            )}

            {statusMsg && (
              <p
                className={`text-xs font-medium ${
                  statusMsg.kind === 'ok' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'
                }`}
              >
                {statusMsg.text}
              </p>
            )}
          </div>

          {/* RIGHT: Live Preview & PNG/SVG Downloads */}
          <div className="lg:col-span-5 flex flex-col items-center gap-4">
            <div className="w-full rounded-2xl bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] p-6 flex flex-col items-center text-center gap-3">
              <div className="lb-keep-light rounded-2xl bg-white p-3 shadow-sm border border-[#E5EAF1]">
                <RealQrCode value={previewValue} color={color} logoDataUrl={logoDataUrl} size={208} />
              </div>

              <div className="max-w-full space-y-1">
                <p className="text-xs font-bold text-[#14213D] dark:text-white truncate">{label || businessName}</p>
                {activeShortUrl ? (
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {lang === 'fr' ? 'Lien dynamique actif' : 'Active dynamic redirect'}
                    </span>
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCopyLink(editingCode!)}
                        className="inline-flex items-center gap-1 rounded-md border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-2.5 py-1 text-[11px] font-mono-data text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]"
                      >
                        {copiedCode === editingCode ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-500" />
                            <span>{lang === 'fr' ? 'Copié' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>?qr={editingCode}</span>
                          </>
                        )}
                      </button>
                      <a
                        href={activeShortUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#11161F] px-2.5 py-1 text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:border-[#16B8A6]"
                      >
                        <span>{lang === 'fr' ? 'Tester' : 'Test'}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <p className="text-[11px] text-[#64748B] dark:text-slate-400 truncate max-w-[260px] font-mono-data">
                    {effectivePayload || 'https://localboost.app'}
                  </p>
                )}
              </div>
            </div>

            {/* Download Buttons: PNG & SVG */}
            <div className="grid grid-cols-2 gap-3 w-full">
              <button
                type="button"
                disabled={exporting !== null}
                onClick={() => handleDownload('png')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2.5 text-xs font-semibold text-white dark:text-[#0B1426] hover:bg-[#1c2d52] dark:hover:bg-[#19ccb8] transition-colors disabled:opacity-60"
              >
                <Download className="h-4 w-4" />
                <span>{exporting === 'png' ? '...' : lang === 'fr' ? 'Télécharger PNG' : lang === 'es' ? 'Descargar PNG' : 'Download PNG'}</span>
              </button>
              <button
                type="button"
                disabled={exporting !== null}
                onClick={() => handleDownload('svg')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#0D121A] px-4 py-2.5 text-xs font-semibold text-[#14213D] dark:text-white hover:bg-[#F7F9FC] dark:hover:bg-white/10 transition-colors disabled:opacity-60"
              >
                <Download className="h-4 w-4 text-[#16B8A6]" />
                <span>{exporting === 'svg' ? '...' : lang === 'fr' ? 'Télécharger SVG' : lang === 'es' ? 'Descargar SVG' : 'Download SVG'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      </RevealBlock>

      {/* Saved Dynamic QR Codes List (Authenticated users) */}
      {user && (
        <RevealBlock variant="depth">
        <div className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-6 space-y-4">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Mes codes QR dynamiques' : lang === 'es' ? 'Mis códigos QR dinámicos' : 'My Dynamic QR Codes'}
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                {lang === 'fr'
                  ? 'Cliquez sur « Modifier » pour changer la destination d’un QR déjà imprimé et suivre ses scans.'
                  : 'Edit any destination anytime without reprinting and monitor scan counts.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void loadSavedQrs()}
              disabled={loadingList}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] px-3 py-1.5 text-xs font-semibold text-[#334155] dark:text-slate-200 hover:border-[#16B8A6] disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingList ? 'animate-spin' : ''}`} />
              <span>{lang === 'fr' ? 'Actualiser' : lang === 'es' ? 'Actualizar' : 'Refresh'}</span>
            </button>
          </div>

          {savedQrs.length === 0 ? (
            <p className="text-sm text-[#64748B] dark:text-slate-400 py-4">
              {loadingList
                ? lang === 'fr' ? 'Chargement...' : 'Loading...'
                : lang === 'fr'
                ? 'Aucun QR dynamique enregistré pour l’instant. Cliquez sur « Créer le QR dynamique » ci-dessus pour activer la redirection et le compteur de scans.'
                : 'No dynamic QR codes saved yet. Click "Create Dynamic QR" above to enable live redirects and scan tracking.'}
            </p>
          ) : (
            <div className="divide-y divide-[#E5EAF1] dark:divide-[#1D232D]">
              {savedQrs.map((item) => {
                const shortUrl = buildDynamicQrUrl(item.shortCode);
                return (
                  <div key={item.shortCode} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <span
                        className="h-3.5 w-3.5 rounded-full shrink-0 border border-black/10 dark:border-white/20"
                        style={{ backgroundColor: item.color }}
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-semibold text-[#14213D] dark:text-white truncate">{item.label}</p>
                          {!item.isActive && (
                            <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                              {lang === 'fr' ? '(En pause)' : '(Paused)'}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#64748B] dark:text-slate-400 font-mono-data truncate max-w-md">{item.destinationUrl}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0 tabular-nums">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#F7F9FC] dark:bg-[#0D121A] border border-[#E5EAF1] dark:border-[#1F2735] px-2.5 py-1 text-xs font-mono-data font-semibold text-[#14213D] dark:text-white">
                        <BarChart3 className="h-3.5 w-3.5 text-[#16B8A6]" />
                        <span>{item.scanCount}</span>
                      </span>

                      <button
                        type="button"
                        onClick={() => handleEditRecord(item)}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] px-2.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-white/10"
                        title={lang === 'fr' ? 'Modifier' : 'Edit'}
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">{lang === 'fr' ? 'Modifier' : 'Edit'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyLink(item.shortCode)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] text-[#334155] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-white/10"
                        title={lang === 'fr' ? 'Copier le lien court' : 'Copy short link'}
                      >
                        {copiedCode === item.shortCode ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>

                      <a
                        href={shortUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] text-[#0E7A6E] dark:text-[#2DD4BF] hover:bg-[#F7F9FC] dark:hover:bg-white/10"
                        title={lang === 'fr' ? 'Tester la redirection' : 'Test redirect'}
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => void handleToggleActive(item)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] text-[#334155] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-white/10"
                        title={item.isActive ? (lang === 'fr' ? 'Mettre en pause' : 'Pause') : (lang === 'fr' ? 'Réactiver' : 'Resume')}
                      >
                        {item.isActive ? <PauseCircle className="h-3.5 w-3.5" /> : <PlayCircle className="h-3.5 w-3.5 text-emerald-500" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => void handleDelete(item)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] text-rose-600 dark:text-rose-400 hover:bg-rose-500/10"
                        title={lang === 'fr' ? 'Supprimer' : 'Delete'}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        </RevealBlock>
      )}

      <QrServiceInfoModal
        lang={lang}
        service={infoModalService}
        signedIn={Boolean(user)}
        onClose={() => setInfoModalService(null)}
        onConfigure={() => setInfoModalService(null)}
        onOpenAuth={onOpenAuth}
      />
    </div>
  );
}
