import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Upload,
  X,
  Download,
  ArrowRight,
  Check,
  Save,
  Copy,
  ExternalLink,
  Trash2,
  Edit3,
  Plus,
  RefreshCw,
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
  db,
  clampText,
  handleFirestoreError,
  OperationType,
} from '../../lib/localStore';
import type { Lang } from '../../types/site';
import {
  VCARD_COLOR_THEMES,
  VCARD_FONT_OPTIONS,
  VCARD_SOCIAL_META,
  VCARD_TEMPLATE_PORTRAITS,
  createDefaultVCard,
  buildVCardPayload,
  downloadVcfFile,
  buildPublicVCardUrl,
  type VCardColorTheme,
  type VCardData,
  type VCardFontFamily,
  type VCardSocialKey,
  type VCardTemplateId,
} from '../../types/vcard';
import { useAuth } from '../../context/AuthContext';
import {
  generateShortCode,
  isValidHexColor,
  normalizeHexColor,
  normalizeSafeHttpUrl,
} from '../RealQrCode';
import { VCardPhonePreview } from './VCardPhonePreview';
import { RevealBlock } from '../SectionMotion';

interface VCardSavedRecord extends VCardData {
  shortCode: string;
  ownerId: string;
  updatedMs: number;
}

export interface VCardToQrPayload {
  label: string;
  destination: string;
  preset: 'vcard' | 'url';
  color: string;
}

interface VCardCreatorStudioProps {
  lang: Lang;
  defaultCompany?: string;
  onSendToQrStep: (payload: VCardToQrPayload) => void;
  onAction?: (message: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

const TEMPLATES: Array<{ id: VCardTemplateId; label: { en: string; fr: string; es: string } }> = [
  { id: 'classic', label: { en: 'Classic Navy', fr: 'Classique', es: 'Clásico' } },
  { id: 'arch', label: { en: 'Arch Minimal', fr: 'Arche épurée', es: 'Arco' } },
  { id: 'wave', label: { en: 'Modern Wave', fr: 'Vague moderne', es: 'Onda' } },
  { id: 'split', label: { en: 'Duo Split', fr: 'Duo compact', es: 'Dúo' } },
  { id: 'editorial', label: { en: 'Editorial', fr: 'Portrait', es: 'Editorial' } },
  { id: 'diagonal', label: { en: 'Diagonal', fr: 'Diagonale', es: 'Diagonal' } },
  { id: 'banner', label: { en: 'Cover Banner', fr: 'Bannière', es: 'Portada' } },
  { id: 'floating', label: { en: 'Floating Card', fr: 'Carte flottante', es: 'Flotante' } },
  { id: 'minimal', label: { en: 'Gallery Minimal', fr: 'Minimaliste', es: 'Minimalista' } },
  { id: 'horizon', label: { en: 'Horizon', fr: 'Horizon', es: 'Horizonte' } },
  { id: 'poster', label: { en: 'Full Poster', fr: 'Affiche', es: 'Póster' } },
  { id: 'ribbon', label: { en: 'Center Ribbon', fr: 'Ruban', es: 'Cinta' } },
  { id: 'hexagon', label: { en: 'Geometric', fr: 'Géométrique', es: 'Geométrico' } },
  { id: 'duotone', label: { en: 'Magazine Split', fr: 'Bicolore', es: 'Bicolor' } },
  { id: 'noir', label: { en: 'Executive Dark', fr: 'Sombre', es: 'Oscuro' } },
];

const MAX_PHOTO_BYTES = 2 * 1024 * 1024;
const ALLOWED_PHOTO_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

function readPhotoDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read_failed'));
    reader.onload = () => {
      const src = typeof reader.result === 'string' ? reader.result : '';
      if (!src.startsWith('data:image/')) {
        reject(new Error('invalid_type'));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('decode_failed'));
      img.onload = () => {
        const maxSide = 720;
        const aspect = img.naturalWidth > 0 && img.naturalHeight > 0 ? img.naturalWidth / img.naturalHeight : 1;
        let w = maxSide;
        let h = maxSide;
        if (aspect > 1) h = Math.round(maxSide / aspect);
        else w = Math.round(maxSide * aspect);
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, w);
        canvas.height = Math.max(1, h);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('canvas_failed'));
          return;
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.92));
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

export function VCardCreatorStudio({
  lang,
  defaultCompany = 'Northside Studio',
  onSendToQrStep,
  onAction,
}: VCardCreatorStudioProps) {
  const { authReady, user, isAdmin } = useAuth();
  const [data, setData] = useState<VCardData>(() => createDefaultVCard(defaultCompany));
  const [primaryHexInput, setPrimaryHexInput] = useState(data.primaryColor);
  const [secondaryHexInput, setSecondaryHexInput] = useState(data.secondaryColor);
  const [activeSocialKey, setActiveSocialKey] = useState<VCardSocialKey | null>('linkedin');
  const [photoError, setPhotoError] = useState('');
  const [logoError, setLogoError] = useState('');
  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [savedCards, setSavedCards] = useState<VCardSavedRecord[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const photoInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const updateField = <K extends keyof VCardData>(key: K, value: VCardData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const applyColorTheme = (theme: VCardColorTheme) => {
    setData((prev) => ({
      ...prev,
      bgMode: theme.bgMode,
      primaryColor: theme.primaryColor,
      secondaryColor: theme.secondaryColor,
    }));
    setPrimaryHexInput(theme.primaryColor);
    setSecondaryHexInput(theme.secondaryColor);
  };

  const flashStatus = useCallback((kind: 'ok' | 'err', text: string) => {
    setStatusMsg({ kind, text });
    window.setTimeout(() => setStatusMsg(null), 3200);
  }, []);

  const loadSavedCards = useCallback(async () => {
    if (!authReady || !user) {
      setSavedCards([]);
      return;
    }
    setLoadingList(true);
    try {
      const q = isAdmin
        ? query(collection(db, 'vcards'), limit(25))
        : query(collection(db, 'vcards'), where('ownerId', '==', user.uid), limit(25));
      const snap = await getDocs(q);
      const list: VCardSavedRecord[] = snap.docs.map((d) => {
        const raw = d.data();
        const ts = raw.updatedAt as Timestamp | undefined;
        return {
          shortCode: d.id,
          ownerId: String(raw.ownerId || ''),
          templateId: (raw.templateId as VCardTemplateId) || 'classic',
          fullName: String(raw.fullName || ''),
          jobTitle: String(raw.jobTitle || ''),
          company: String(raw.company || ''),
          website: String(raw.website || ''),
          mobilePhone: String(raw.mobilePhone || ''),
          workPhone: String(raw.workPhone || ''),
          homePhone: String(raw.homePhone || ''),
          fax: String(raw.fax || ''),
          email: String(raw.email || ''),
          country: String(raw.country || ''),
          state: String(raw.state || ''),
          street: String(raw.street || ''),
          city: String(raw.city || ''),
          postalCode: String(raw.postalCode || ''),
          bio: String(raw.bio || ''),
          bgMode: raw.bgMode === 'gradient' ? 'gradient' : 'solid',
          primaryColor: normalizeHexColor(String(raw.primaryColor || '#14213D')),
          secondaryColor: normalizeHexColor(String(raw.secondaryColor || '#16B8A6'), '#16B8A6'),
          fontFamily: (raw.fontFamily as VCardFontFamily) || 'Plus Jakarta Sans',
          socialLinks: (raw.socialLinks as Partial<Record<VCardSocialKey, string>>) || {},
          photoDataUrl: null,
          updatedMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : 0,
        };
      });
      list.sort((a, b) => b.updatedMs - a.updatedMs);
      setSavedCards(list);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'vcards');
      } catch {
        // Logged
      }
    } finally {
      setLoadingList(false);
    }
  }, [authReady, user, isAdmin]);

  useEffect(() => {
    void loadSavedCards();
  }, [loadSavedCards]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ALLOWED_PHOTO_TYPES.includes(file.type)) {
      setPhotoError(
        lang === 'fr' ? 'Utilisez un fichier PNG, JPG ou WebP.' : 'Please upload PNG, JPG, or WebP.',
      );
      e.target.value = '';
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError(
        lang === 'fr' ? 'La photo doit faire moins de 2 Mo.' : 'Photo must be under 2 MB.',
      );
      e.target.value = '';
      return;
    }
    try {
      const url = await readPhotoDataUrl(file);
      updateField('photoDataUrl', url);
    } catch {
      setPhotoError(lang === 'fr' ? 'Impossible de lire cette photo.' : 'Could not read photo.');
    }
    e.target.value = '';
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setLogoError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ALLOWED_PHOTO_TYPES.includes(file.type)) {
      setLogoError(
        lang === 'fr' ? 'Utilisez un fichier PNG, JPG ou WebP.' : 'Please upload PNG, JPG, or WebP.',
      );
      e.target.value = '';
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setLogoError(
        lang === 'fr' ? 'Le logo doit faire moins de 2 Mo.' : 'Logo must be under 2 MB.',
      );
      e.target.value = '';
      return;
    }
    try {
      const url = await readPhotoDataUrl(file);
      setData((prev) => ({ ...prev, logoDataUrl: url, showBrandBadge: true }));
    } catch {
      setLogoError(lang === 'fr' ? 'Impossible de lire ce logo.' : 'Could not read logo.');
    }
    e.target.value = '';
  };

  const handleSocialChange = (key: VCardSocialKey, raw: string) => {
    setData((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [key]: raw,
      },
    }));
  };

  const handleSaveOnline = async (): Promise<string | null> => {
    if (!user) return null;
    const cleanName = clampText(data.fullName, 100);
    if (!cleanName) {
      flashStatus('err', lang === 'fr' ? 'Veuillez saisir votre nom complet.' : 'Please enter your full name.');
      return null;
    }

    const cleanWebsite = data.website.trim() ? normalizeSafeHttpUrl(data.website) : '';
    if (data.website.trim() && !cleanWebsite) {
      flashStatus('err', lang === 'fr' ? 'Le site web doit commencer par https:// ou http://.' : 'Website must start with https:// or http://.');
      return null;
    }

    const sanitizedSocials: Partial<Record<VCardSocialKey, string>> = {};
    for (const meta of VCARD_SOCIAL_META) {
      const rawVal = (data.socialLinks[meta.key] || '').trim();
      if (!rawVal) continue;
      const safe = normalizeSafeHttpUrl(rawVal);
      if (!safe) {
        flashStatus('err', lang === 'fr' ? `Lien ${meta.label} invalide (https:// requis).` : `Invalid ${meta.label} link.`);
        return null;
      }
      sanitizedSocials[meta.key] = clampText(safe, 300);
    }

    setSaving(true);
    const code = editingCode || generateShortCode('vc');
    const fields = {
      templateId: data.templateId,
      fullName: cleanName,
      jobTitle: clampText(data.jobTitle, 100),
      company: clampText(data.company, 100),
      website: cleanWebsite || '',
      mobilePhone: clampText(data.mobilePhone, 40),
      workPhone: clampText(data.workPhone, 40),
      homePhone: clampText(data.homePhone, 40),
      fax: clampText(data.fax, 40),
      email: clampText(data.email, 160),
      country: clampText(data.country, 80),
      state: clampText(data.state, 80),
      street: clampText(data.street, 160),
      city: clampText(data.city, 80),
      postalCode: clampText(data.postalCode, 24),
      bio: clampText(data.bio, 500),
      bgMode: data.bgMode,
      primaryColor: normalizeHexColor(data.primaryColor),
      secondaryColor: normalizeHexColor(data.secondaryColor, '#16B8A6'),
      fontFamily: data.fontFamily,
      socialLinks: sanitizedSocials,
      updatedAt: serverTimestamp(),
    };

    try {
      if (editingCode) {
        await updateDoc(doc(db, 'vcards', editingCode), fields);
        flashStatus('ok', lang === 'fr' ? 'Carte vCard mise à jour en ligne !' : 'Digital vCard updated!');
        onAction?.(lang === 'fr' ? `Carte vCard mise à jour : ${cleanName}` : `vCard updated: ${cleanName}`, 'Plateforme');
      } else {
        await setDoc(doc(db, 'vcards', code), {
          shortCode: code,
          ownerId: user.uid,
          ...fields,
          createdAt: serverTimestamp(),
        });
        setEditingCode(code);
        flashStatus('ok', lang === 'fr' ? 'Carte vCard publiée en ligne !' : 'Digital vCard published!');
        onAction?.(lang === 'fr' ? `Carte vCard créée : ${cleanName}` : `vCard created: ${cleanName}`, 'Plateforme');
      }
      await loadSavedCards();
      return code;
    } catch (err) {
      try {
        handleFirestoreError(err, editingCode ? OperationType.UPDATE : OperationType.CREATE, 'vcards');
      } catch {
        // Logged
      }
      flashStatus('err', lang === 'fr' ? 'Enregistrement impossible. Vérifiez votre connexion.' : 'Could not save vCard.');
      return null;
    } finally {
      setSaving(false);
    }
  };

  const handleGoToStep3 = async () => {
    let targetCode = editingCode;
    if (user && !targetCode) {
      targetCode = await handleSaveOnline();
    }
    if (targetCode) {
      onSendToQrStep({
        label: `vCard — ${data.fullName || data.company || 'Contact'}`,
        destination: buildPublicVCardUrl(targetCode),
        preset: 'url',
        color: data.primaryColor,
      });
    } else {
      onSendToQrStep({
        label: `vCard — ${data.fullName || data.company || 'Contact'}`,
        destination: buildVCardPayload(data),
        preset: 'vcard',
        color: data.primaryColor,
      });
    }
  };

  const handleEditSaved = (item: VCardSavedRecord) => {
    setEditingCode(item.shortCode);
    setData({
      ...item,
      photoDataUrl: data.photoDataUrl ?? null,
    });
    setPrimaryHexInput(item.primaryColor);
    setSecondaryHexInput(item.secondaryColor);
  };

  const handleDeleteSaved = async (shortCode: string) => {
    try {
      await deleteDoc(doc(db, 'vcards', shortCode));
      setSavedCards((prev) => prev.filter((c) => c.shortCode !== shortCode));
      if (editingCode === shortCode) setEditingCode(null);
      flashStatus('ok', lang === 'fr' ? 'Carte vCard supprimée.' : 'vCard deleted.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `vcards/${shortCode}`);
      } catch {
        // Logged
      }
    }
  };

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(buildPublicVCardUrl(code));
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(null), 1800);
    } catch {
      // ignore
    }
  };

  const inputClass =
    'w-full rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] px-3.5 py-2.5 text-sm text-[#14213D] dark:text-white placeholder:text-[#94A3B8] focus:border-[#16B8A6] focus:outline-none';

  return (
    <div className="space-y-6">
      {/* ── ÉTAPE 1: CHOISISSEZ UN MODÈLE ── */}
      <RevealBlock variant="depth">
      <div className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-5 sm:p-6 space-y-4">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center rounded-md bg-[#14213D] dark:bg-[#16B8A6] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white dark:text-[#0B1426]">
              {lang === 'fr' ? 'Étape 1' : lang === 'es' ? 'Paso 1' : 'Step 1'}
            </span>
            <h2 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
              {lang === 'fr'
                ? `Choisissez un modèle de carte (${TEMPLATES.length})`
                : lang === 'es'
                ? `Elige una plantilla (${TEMPLATES.length})`
                : `Choose a template (${TEMPLATES.length})`}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-[#64748B] dark:text-slate-400">
              {lang === 'fr' ? 'Modèle actif :' : lang === 'es' ? 'Plantilla activa:' : 'Selected:'}{' '}
              <strong className="font-semibold text-[#14213D] dark:text-white">
                {TEMPLATES.find((t) => t.id === data.templateId)?.label[lang]}
              </strong>
            </span>
            {editingCode && (
              <button
                type="button"
                onClick={() => {
                  setEditingCode(null);
                  const fresh = createDefaultVCard(defaultCompany);
                  setData(fresh);
                  setPrimaryHexInput(fresh.primaryColor);
                  setSecondaryHexInput(fresh.secondaryColor);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] px-2.5 py-1 text-xs font-semibold text-[#475569] dark:text-slate-300 hover:bg-[#F7F9FC] dark:hover:bg-white/10"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{lang === 'fr' ? 'Nouvelle carte' : 'New card'}</span>
              </button>
            )}
          </div>
        </div>

        <div className="lb-marquee-viewport -mx-2 px-2 py-2">
          <div className="lb-marquee-track">
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx === 1 || undefined}
                className="flex shrink-0 items-stretch gap-4 pr-4"
              >
                {TEMPLATES.map((tpl) => {
                  const active = data.templateId === tpl.id;
                  return (
                    <button
                      key={`${copyIdx}-${tpl.id}`}
                      type="button"
                      tabIndex={copyIdx === 1 ? -1 : undefined}
                      onClick={() => updateField('templateId', tpl.id)}
                      className={`group shrink-0 w-[196px] sm:w-[214px] flex flex-col items-center gap-2.5 rounded-2xl p-2.5 border-2 transition-all duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg ${
                        active
                          ? 'border-[#16B8A6] bg-[#16B8A6]/10 shadow-md ring-2 ring-[#16B8A6]/25'
                          : 'border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] hover:border-[#16B8A6]/70'
                      }`}
                    >
                      <VCardPhonePreview
                        lang={lang}
                        data={data}
                        onTemplateOverride={tpl.id}
                        mini
                        showSaveButton={false}
                      />
                      <div className="flex items-center gap-1.5 pb-0.5">
                        <span
                          className={`h-3.5 w-3.5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            active ? 'border-[#16B8A6]' : 'border-[#94A3B8]'
                          }`}
                        >
                          {active && <span className="h-1.5 w-1.5 rounded-full bg-[#16B8A6]" />}
                        </span>
                        <span
                          className={`text-xs font-semibold whitespace-nowrap ${
                            active ? 'text-[#14213D] dark:text-white' : 'text-[#475569] dark:text-slate-300'
                          }`}
                        >
                          {tpl.label[lang]}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <p className="text-center text-[11px] font-medium text-[#64748B] dark:text-slate-400">
          {lang === 'fr'
            ? 'Survolez un modèle pour mettre le défilement en pause et le sélectionner.'
            : lang === 'es'
            ? 'Pasa el ratón sobre una plantilla para pausar el desplazamiento y seleccionarla.'
            : 'Hover any template to pause scrolling and select it.'}
        </p>
      </div>
      </RevealBlock>

      {/* ── ÉTAPE 2: COMPLÉTEZ LA SAISIE DES DONNÉES VCARD ── */}
      <RevealBlock variant="depth" delayMs={80}>
      <div className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-5 sm:p-6 space-y-5">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center rounded-md bg-[#14213D] dark:bg-[#16B8A6] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white dark:text-[#0B1426]">
            {lang === 'fr' ? 'Étape 2' : lang === 'es' ? 'Paso 2' : 'Step 2'}
          </span>
          <h2 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
            {lang === 'fr'
              ? 'Complétez la saisie des données vCard'
              : lang === 'es'
              ? 'Completa los datos de tu vCard'
              : 'Complete your vCard details'}
          </h2>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* FORM */}
          <div className="xl:col-span-8 space-y-6">
            {/* Identity + Organization */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-3">
                <p className="text-xs font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Votre nom' : lang === 'es' ? 'Tu nombre' : 'Your name'}
                </p>
                <input
                  type="text"
                  maxLength={100}
                  value={data.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder={lang === 'fr' ? 'Nom complet' : 'Full name'}
                  className={inputClass}
                />
                <input
                  type="url"
                  maxLength={300}
                  value={data.website}
                  onChange={(e) => updateField('website', e.target.value)}
                  placeholder={lang === 'fr' ? 'Votre site web (https://)' : 'Website (https://)'}
                  className={inputClass}
                />
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Organisation' : lang === 'es' ? 'Organización' : 'Organization'}
                </p>
                <input
                  type="text"
                  maxLength={100}
                  value={data.company}
                  onChange={(e) => updateField('company', e.target.value)}
                  placeholder={lang === 'fr' ? 'Nom de l’entreprise' : 'Company name'}
                  className={inputClass}
                />
                <input
                  type="text"
                  maxLength={100}
                  value={data.jobTitle}
                  onChange={(e) => updateField('jobTitle', e.target.value)}
                  placeholder={lang === 'fr' ? 'Poste / Fonction' : 'Job title'}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Contacts + Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-3">
                <p className="text-xs font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Contacts' : lang === 'es' ? 'Contactos' : 'Contacts'}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="tel"
                    maxLength={40}
                    value={data.mobilePhone}
                    onChange={(e) => updateField('mobilePhone', e.target.value)}
                    placeholder={lang === 'fr' ? 'Mobile' : 'Mobile phone'}
                    className={inputClass}
                  />
                  <input
                    type="tel"
                    maxLength={40}
                    value={data.workPhone}
                    onChange={(e) => updateField('workPhone', e.target.value)}
                    placeholder={lang === 'fr' ? 'Professionnel' : 'Work phone'}
                    className={inputClass}
                  />
                  <input
                    type="tel"
                    maxLength={40}
                    value={data.homePhone}
                    onChange={(e) => updateField('homePhone', e.target.value)}
                    placeholder={lang === 'fr' ? 'Téléphone fixe' : 'Phone'}
                    className={inputClass}
                  />
                  <input
                    type="tel"
                    maxLength={40}
                    value={data.fax}
                    onChange={(e) => updateField('fax', e.target.value)}
                    placeholder={lang === 'fr' ? 'Télécopie / Fax' : 'Fax'}
                    className={inputClass}
                  />
                </div>
                <input
                  type="email"
                  maxLength={160}
                  value={data.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder={lang === 'fr' ? 'Votre Email (nom@domaine.fr)' : 'Email address'}
                  className={inputClass}
                />
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Adresse' : lang === 'es' ? 'Dirección' : 'Address'}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    maxLength={80}
                    value={data.country}
                    onChange={(e) => updateField('country', e.target.value)}
                    placeholder={lang === 'fr' ? 'Pays' : 'Country'}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    maxLength={80}
                    value={data.state}
                    onChange={(e) => updateField('state', e.target.value)}
                    placeholder={lang === 'fr' ? 'Région / État' : 'State'}
                    className={inputClass}
                  />
                </div>
                <input
                  type="text"
                  maxLength={160}
                  value={data.street}
                  onChange={(e) => updateField('street', e.target.value)}
                  placeholder={lang === 'fr' ? 'Rue' : 'Street address'}
                  className={inputClass}
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    maxLength={80}
                    value={data.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder={lang === 'fr' ? 'Ville' : 'City'}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    maxLength={24}
                    value={data.postalCode}
                    onChange={(e) => updateField('postalCode', e.target.value)}
                    placeholder={lang === 'fr' ? 'Code postal' : 'Postal code'}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Description personnelle' : lang === 'es' ? 'Descripción personal' : 'Personal bio'}
              </p>
              <textarea
                rows={3}
                maxLength={500}
                value={data.bio}
                onChange={(e) => updateField('bio', e.target.value)}
                placeholder={
                  lang === 'fr'
                    ? 'Donnez une brève description de vous-même ou de votre activité...'
                    : 'Share a short description about yourself or your business...'
                }
                className={inputClass}
              />
            </div>

            {/* Photo Upload + Background Color / Gradient */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Photo principale (optionnelle)' : lang === 'es' ? 'Foto principal' : 'Profile photo (optional)'}
                </p>
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <div className="flex items-center gap-3">
                  <div className="h-14 w-14 rounded-xl border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] overflow-hidden flex items-center justify-center shrink-0">
                    <img
                      src={data.photoDataUrl || VCARD_TEMPLATE_PORTRAITS[data.templateId]}
                      alt="Portrait"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={() => photoInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-3.5 py-1.5 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8]"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>{lang === 'fr' ? 'Changer la photo' : lang === 'es' ? 'Cambiar foto' : 'Upload photo'}</span>
                    </button>
                    {data.photoDataUrl && (
                      <button
                        type="button"
                        onClick={() => updateField('photoDataUrl', null)}
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] px-2.5 py-1 text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10"
                      >
                        <X className="h-3 w-3" />
                        <span>{lang === 'fr' ? 'Rétablir le modèle' : 'Reset template photo'}</span>
                      </button>
                    )}
                  </div>
                </div>
                {photoError && <p className="text-xs text-rose-600">{photoError}</p>}
                <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                  {lang === 'fr'
                    ? 'PNG, JPG ou WebP (max 2 Mo). Un portrait studio est préchargé sur chaque modèle.'
                    : 'PNG, JPG, or WebP (max 2 MB). Each template includes a studio portrait preview.'}
                </p>

                {/* Brand Logo Badge Upload */}
                <div className="pt-2 border-t border-[#E5EAF1] dark:border-[#1D232D] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-[#14213D] dark:text-white">
                      {lang === 'fr' ? 'Logo affiché sur la carte' : lang === 'es' ? 'Logo en la tarjeta' : 'Brand logo badge'}
                    </p>
                    <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#475569] dark:text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={data.showBrandBadge !== false}
                        onChange={(e) => updateField('showBrandBadge', e.target.checked)}
                        className="accent-[#16B8A6]"
                      />
                      <span>{lang === 'fr' ? 'Afficher' : lang === 'es' ? 'Mostrar' : 'Show'}</span>
                    </label>
                  </div>
                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => logoInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-white hover:border-[#16B8A6]"
                    >
                      <Upload className="h-3.5 w-3.5 text-[#16B8A6]" />
                      <span>
                        {data.logoDataUrl
                          ? lang === 'fr' ? 'Remplacer le logo' : 'Replace logo'
                          : lang === 'fr' ? 'Importer votre logo' : 'Upload custom logo'}
                      </span>
                    </button>
                    {data.logoDataUrl && (
                      <button
                        type="button"
                        onClick={() => updateField('logoDataUrl', null)}
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-500/10"
                      >
                        <X className="h-3 w-3" />
                        <span>{lang === 'fr' ? 'Logo LocalBoost' : 'Use default'}</span>
                      </button>
                    )}
                  </div>
                  {logoError && <p className="text-xs text-rose-600">{logoError}</p>}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Contexte & couleur' : lang === 'es' ? 'Fondo y color' : 'Background & color'}
                </p>

                {/* Custom Solid / Gradient Picker */}
                <div className="flex items-center gap-4 text-xs font-semibold text-[#334155] dark:text-slate-300">
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="vcard-bg-mode"
                      checked={data.bgMode === 'solid'}
                      onChange={() => updateField('bgMode', 'solid')}
                      className="accent-[#16B8A6]"
                    />
                    <span>{lang === 'fr' ? 'Couleur unie' : lang === 'es' ? 'Sólido' : 'Solid'}</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="vcard-bg-mode"
                      checked={data.bgMode === 'gradient'}
                      onChange={() => updateField('bgMode', 'gradient')}
                      className="accent-[#16B8A6]"
                    />
                    <span>{lang === 'fr' ? 'Dégradé' : lang === 'es' ? 'Degradado' : 'Gradient'}</span>
                  </label>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center gap-2 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] px-2.5 py-1.5">
                    <input
                      type="color"
                      aria-label={lang === 'fr' ? 'Couleur principale' : lang === 'es' ? 'Color principal' : 'Primary color'}
                      value={data.primaryColor}
                      onChange={(e) => {
                        const c = normalizeHexColor(e.target.value);
                        updateField('primaryColor', c);
                        setPrimaryHexInput(c);
                      }}
                      className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                    <input
                      type="text"
                      maxLength={7}
                      aria-label={lang === 'fr' ? 'Code hex principal' : 'Primary hex'}
                      value={primaryHexInput}
                      onChange={(e) => {
                        setPrimaryHexInput(e.target.value);
                        if (isValidHexColor(e.target.value)) {
                          updateField('primaryColor', normalizeHexColor(e.target.value));
                        }
                      }}
                      className="w-20 bg-transparent font-mono-data text-xs font-semibold text-[#14213D] dark:text-white uppercase focus:outline-none"
                    />
                  </div>
                  {data.bgMode === 'gradient' && (
                    <div className="flex items-center gap-2 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] px-2.5 py-1.5">
                      <input
                        type="color"
                        aria-label={lang === 'fr' ? 'Couleur secondaire' : lang === 'es' ? 'Color secundario' : 'Secondary color'}
                        value={data.secondaryColor}
                        onChange={(e) => {
                          const c = normalizeHexColor(e.target.value, '#16B8A6');
                          updateField('secondaryColor', c);
                          setSecondaryHexInput(c);
                        }}
                        className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                      />
                      <input
                        type="text"
                        maxLength={7}
                        aria-label={lang === 'fr' ? 'Code hex secondaire' : 'Secondary hex'}
                        value={secondaryHexInput}
                        onChange={(e) => {
                          setSecondaryHexInput(e.target.value);
                          if (isValidHexColor(e.target.value)) {
                            updateField('secondaryColor', normalizeHexColor(e.target.value, '#16B8A6'));
                          }
                        }}
                        className="w-20 bg-transparent font-mono-data text-xs font-semibold text-[#14213D] dark:text-white uppercase focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 10 Color Themes Selector */}
            <div className="space-y-3 pt-4 border-t border-[#E5EAF1] dark:border-[#1D232D]">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr'
                    ? 'Thèmes de couleur (10 palettes)'
                    : lang === 'es'
                    ? 'Temas de color (10 paletas)'
                    : 'Color themes (10 palettes)'}
                </p>
                <span className="font-mono-data text-[11px] text-[#64748B] dark:text-slate-400">
                  {(() => {
                    const matched = VCARD_COLOR_THEMES.find(
                      (th) =>
                        th.bgMode === data.bgMode &&
                        th.primaryColor.toLowerCase() === data.primaryColor.toLowerCase() &&
                        (th.bgMode === 'solid' ||
                          th.secondaryColor.toLowerCase() === data.secondaryColor.toLowerCase()),
                    );
                    return matched
                      ? matched.label[lang]
                      : lang === 'fr'
                      ? 'Personnalisé'
                      : lang === 'es'
                      ? 'Personalizado'
                      : 'Custom';
                  })()}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {VCARD_COLOR_THEMES.map((theme) => {
                  const isActive =
                    theme.bgMode === data.bgMode &&
                    theme.primaryColor.toLowerCase() === data.primaryColor.toLowerCase() &&
                    (theme.bgMode === 'solid' ||
                      theme.secondaryColor.toLowerCase() === data.secondaryColor.toLowerCase());
                  const swatchBg =
                    theme.bgMode === 'gradient'
                      ? `linear-gradient(135deg, ${theme.primaryColor} 0%, ${theme.secondaryColor} 100%)`
                      : theme.primaryColor;

                  return (
                    <button
                      key={theme.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => applyColorTheme(theme)}
                      className={`group flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all ${
                        isActive
                          ? 'border-[#16B8A6] bg-[#16B8A6]/10 text-[#0B1426] dark:text-white shadow-xs'
                          : 'border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] text-[#334155] dark:text-slate-300 hover:border-[#16B8A6]/60'
                      }`}
                    >
                      <span
                        className="h-6 w-6 rounded-lg shrink-0 flex items-center justify-center ring-1 ring-black/10 dark:ring-white/15"
                        style={{ background: swatchBg }}
                      >
                        {isActive && <Check className="h-3.5 w-3.5 text-white drop-shadow-xs" aria-hidden="true" />}
                      </span>
                      <span className="text-[11px] font-semibold leading-tight truncate">
                        {theme.label[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Social Links + Font Family */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
              <div className="sm:col-span-8 space-y-2.5">
                <p className="text-xs font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Ajouter des liens vers les réseaux sociaux' : lang === 'es' ? 'Redes sociales' : 'Social media links'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {VCARD_SOCIAL_META.map((s) => {
                    const hasValue = Boolean(data.socialLinks[s.key]?.trim());
                    const selected = activeSocialKey === s.key;
                    return (
                      <button
                        key={s.key}
                        type="button"
                        onClick={() => setActiveSocialKey(s.key)}
                        title={s.label}
                        className={`h-9 min-w-9 px-2 rounded-lg text-xs font-bold border transition-colors ${
                          selected
                            ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426] border-[#14213D] dark:border-[#16B8A6]'
                            : hasValue
                            ? 'bg-[#16B8A6]/15 text-[#0E7A6E] dark:text-[#2DD4BF] border-[#16B8A6]'
                            : 'bg-[#F7F9FC] dark:bg-[#0D121A] text-[#475569] dark:text-slate-300 border-[#E5EAF1] dark:border-[#1F2735] hover:border-[#16B8A6]'
                        }`}
                      >
                        {s.short}
                      </button>
                    );
                  })}
                </div>
                {activeSocialKey && (() => {
                  const meta = VCARD_SOCIAL_META.find((m) => m.key === activeSocialKey)!;
                  return (
                    <input
                      type="url"
                      maxLength={300}
                      value={data.socialLinks[meta.key] || ''}
                      onChange={(e) => handleSocialChange(meta.key, e.target.value)}
                      placeholder={`${meta.label} — ${meta.placeholder}`}
                      className={inputClass}
                    />
                  );
                })()}
              </div>

              <div className="sm:col-span-4 space-y-2.5">
                <p className="text-xs font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Famille de polices' : lang === 'es' ? 'Tipografía' : 'Font family'}
                </p>
                <select
                  value={data.fontFamily}
                  onChange={(e) => updateField('fontFamily', e.target.value as VCardFontFamily)}
                  className={inputClass}
                >
                  {VCARD_FONT_OPTIONS.map((font) => (
                    <option key={font} value={font}>
                      {font}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Action Bar bridging seamlessly to Stage 3 QR */}
            <div className="pt-3 border-t border-[#E5EAF1] dark:border-[#1D232D] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void handleGoToStep3()}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#052E16] hover:bg-emerald-400 transition-colors disabled:opacity-60"
              >
                <span>
                  {lang === 'fr'
                    ? 'Passer à l’Étape 3 : Code QR'
                    : lang === 'es'
                    ? 'Ir al Paso 3: Código QR'
                    : 'Continue to Step 3: QR Code'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {user && (
                <button
                  type="button"
                  onClick={() => void handleSaveOnline()}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2.5 text-xs font-semibold text-white dark:text-[#0B1426] hover:bg-[#1c2d52] dark:hover:bg-[#19ccb8] disabled:opacity-60"
                >
                  <Save className="h-4 w-4" />
                  <span>
                    {saving
                      ? '...'
                      : editingCode
                      ? lang === 'fr' ? 'Mettre à jour la carte' : 'Update card'
                      : lang === 'fr' ? 'Publier la carte en ligne' : 'Publish online card'}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => downloadVcfFile(data)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#0D121A] px-4 py-2.5 text-xs font-semibold text-[#14213D] dark:text-white hover:bg-[#F7F9FC] dark:hover:bg-white/10"
              >
                <Download className="h-4 w-4 text-[#16B8A6]" />
                <span>{lang === 'fr' ? 'Télécharger (.vcf)' : 'Download (.vcf)'}</span>
              </button>
            </div>

            {statusMsg && (
              <p className={`text-xs font-medium ${statusMsg.kind === 'ok' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600'}`}>
                {statusMsg.text}
              </p>
            )}
          </div>

          {/* LIVE SMARTPHONE PREVIEW */}
          <div className="xl:col-span-4 xl:sticky xl:top-20 flex flex-col items-center gap-3">
            <VCardPhonePreview lang={lang} data={data} showSaveButton />
            {editingCode && (
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopy(editingCode)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] px-2.5 py-1 text-[11px] font-mono-data text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]"
                >
                  {copiedCode === editingCode ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                  <span>?vcard={editingCode}</span>
                </button>
                <a
                  href={buildPublicVCardUrl(editingCode)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] px-2.5 py-1 text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:border-[#16B8A6]"
                >
                  <span>{lang === 'fr' ? 'Ouvrir la carte' : 'Open card'}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
      </RevealBlock>

      {/* SAVED ONLINE VCARDS LIST */}
      {user && savedCards.length > 0 && (
        <RevealBlock variant="depth">
        <div className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-6 space-y-4">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
              {lang === 'fr' ? 'Mes cartes vCard enregistrées' : 'My Saved Digital Cards'}
            </h3>
            <button
              type="button"
              onClick={() => void loadSavedCards()}
              disabled={loadingList}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] bg-[#F7F9FC] dark:bg-[#0D121A] px-3 py-1.5 text-xs font-semibold text-[#334155] dark:text-slate-200"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingList ? 'animate-spin' : ''}`} />
              <span>{lang === 'fr' ? 'Actualiser' : 'Refresh'}</span>
            </button>
          </div>

          <div className="divide-y divide-[#E5EAF1] dark:divide-[#1D232D]">
            {savedCards.map((item) => (
              <div key={item.shortCode} className="py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#14213D] dark:text-white truncate">{item.fullName}</p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 truncate">
                    {[item.jobTitle, item.company].filter(Boolean).join(' · ') || item.shortCode}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEditSaved(item)}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] px-2.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-white/10"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>{lang === 'fr' ? 'Modifier' : 'Edit'}</span>
                  </button>
                  <a
                    href={buildPublicVCardUrl(item.shortCode)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] text-[#0E7A6E] dark:text-[#2DD4BF] hover:bg-[#F7F9FC] dark:hover:bg-white/10"
                    title={lang === 'fr' ? 'Ouvrir' : 'Open'}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleDeleteSaved(item.shortCode)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5EAF1] dark:border-[#1F2735] text-rose-600 dark:text-rose-400 hover:bg-rose-500/10"
                    title={lang === 'fr' ? 'Supprimer' : 'Delete'}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        </RevealBlock>
      )}
    </div>
  );
}
