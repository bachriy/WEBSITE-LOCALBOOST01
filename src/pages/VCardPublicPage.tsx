import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { AlertTriangle, CreditCard } from 'lucide-react';
import type { Lang } from '../types/site';
import type { VCardData, VCardFontFamily, VCardSocialKey, VCardTemplateId } from '../types/vcard';
import { db } from '../lib/firebase';
import { BrandLogo } from '../components/BrandLogo';
import { VCardPhonePreview } from '../components/vcard/VCardPhonePreview';

interface VCardPublicPageProps {
  lang: Lang;
  shortCode: string;
  onExit: () => void;
}

export function VCardPublicPage({ lang, shortCode, onExit }: VCardPublicPageProps) {
  const [loading, setLoading] = useState(true);
  const [card, setCard] = useState<VCardData | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      if (!/^[a-zA-Z0-9_-]{1,32}$/.test(shortCode)) {
        setLoading(false);
        return;
      }
      try {
        const snap = await getDoc(doc(db, 'vcards', shortCode));
        if (cancelled) return;
        if (!snap.exists()) {
          setCard(null);
        } else {
          const d = snap.data();
          setCard({
            templateId: (d.templateId as VCardTemplateId) || 'classic',
            fullName: String(d.fullName || ''),
            jobTitle: String(d.jobTitle || ''),
            company: String(d.company || ''),
            website: String(d.website || ''),
            mobilePhone: String(d.mobilePhone || ''),
            workPhone: String(d.workPhone || ''),
            homePhone: String(d.homePhone || ''),
            fax: String(d.fax || ''),
            email: String(d.email || ''),
            country: String(d.country || ''),
            state: String(d.state || ''),
            street: String(d.street || ''),
            city: String(d.city || ''),
            postalCode: String(d.postalCode || ''),
            bio: String(d.bio || ''),
            bgMode: d.bgMode === 'gradient' ? 'gradient' : 'solid',
            primaryColor: String(d.primaryColor || '#14213D'),
            secondaryColor: String(d.secondaryColor || '#16B8A6'),
            fontFamily: (d.fontFamily as VCardFontFamily) || 'Plus Jakarta Sans',
            socialLinks: (d.socialLinks as Partial<Record<VCardSocialKey, string>>) || {},
            photoDataUrl: null,
          });
        }
      } catch {
        if (!cancelled) setCard(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [shortCode]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center p-6">
        <div className="rounded-2xl border border-[#E5EAF1] bg-white p-8 text-center space-y-3 shadow-sm">
          <CreditCard className="h-7 w-7 text-[#16B8A6] mx-auto animate-pulse" />
          <p className="text-sm font-semibold text-[#14213D]">
            {lang === 'fr' ? 'Chargement de la carte de visite...' : 'Loading digital card...'}
          </p>
        </div>
      </div>
    );
  }

  if (!card) {
    return (
      <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-[#E5EAF1] bg-white p-8 text-center space-y-4 shadow-md">
          <div className="flex justify-center">
            <BrandLogo variant="dark" />
          </div>
          <div className="mx-auto h-11 w-11 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <h1 className="font-display text-xl font-bold text-[#14213D]">
            {lang === 'fr' ? 'Carte vCard introuvable' : 'Digital card not found'}
          </h1>
          <button
            type="button"
            onClick={onExit}
            className="rounded-xl bg-[#14213D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1c2d52]"
          >
            {lang === 'fr' ? 'Retour à LocalBoost' : 'Back to LocalBoost'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F9FC] py-8 px-4 flex flex-col items-center justify-center gap-5">
      <VCardPhonePreview lang={lang} data={card} standalone showSaveButton />
      <button
        type="button"
        onClick={onExit}
        className="text-xs font-medium text-[#64748B] hover:text-[#14213D]"
      >
        LocalBoost Digital Card
      </button>
    </div>
  );
}
