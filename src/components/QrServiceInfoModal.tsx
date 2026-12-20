import { useEffect } from 'react';
import { X, Check, ArrowRight, Star, Wifi, MapPin, MessageCircle, Mail, Globe, ScanLine } from 'lucide-react';
import type { Lang } from '../types/site';
import type { QrServiceTypeDef, QrServiceTypeId } from '../data/qrServiceTypes';
import { ASSETS } from '../data/assets';
import { t } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import { RealQrCode } from './RealQrCode';

interface QrServiceInfoModalProps {
  lang: Lang;
  service: QrServiceTypeDef | null;
  signedIn: boolean;
  onClose: () => void;
  onConfigure: () => void;
  onOpenAuth?: (mode: 'login' | 'signup') => void;
}

function getPreviewPhoto(id: QrServiceTypeId): string {
  switch (id) {
    case 'review':
    case 'booking':
      return ASSETS.qrPopupReview;
    case 'menu':
      return ASSETS.qrPopupMenu;
    case 'vcard':
      return ASSETS.vcardHero;
    case 'whatsapp':
    case 'sms':
      return ASSETS.qrPopupWhatsapp;
    case 'location':
      return ASSETS.qrPopupLocation;
    case 'wifi':
    case 'email':
    case 'text':
      return ASSETS.qrPopupWifi;
    default:
      return ASSETS.qrPopupSocial;
  }
}

export function QrServiceInfoModal({
  lang,
  service,
  signedIn,
  onClose,
  onConfigure,
  onOpenAuth,
}: QrServiceInfoModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  const previewPhoto = getPreviewPhoto(service.id);

  const renderAccentIcon = () => {
    switch (service.id) {
      case 'review':
        return (
          <div className="flex items-center gap-0.5 text-[#F4B942]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </div>
        );
      case 'wifi':
        return <Wifi className="h-4 w-4 text-[#16B8A6]" />;
      case 'location':
        return <MapPin className="h-4 w-4 text-[#16B8A6]" />;
      case 'whatsapp':
      case 'sms':
        return <MessageCircle className="h-4 w-4 text-emerald-400" />;
      case 'email':
        return <Mail className="h-4 w-4 text-[#16B8A6]" />;
      default:
        return <Globe className="h-4 w-4 text-[#16B8A6]" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1426]/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-service-modal-title"
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl border border-[#E5EAF1] bg-white shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'fr' ? 'Fermer' : 'Close'}
          className="absolute right-3.5 top-3.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1426]/70 text-white backdrop-blur-xs hover:bg-[#0B1426] transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* LEFT: LocalBoost Explanation & Actions */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#0E7A6E]">
                {t(service.previewTag, lang)}
              </span>
            </div>

            <h3
              id="qr-service-modal-title"
              className="font-display text-2xl sm:text-[26px] font-extrabold text-[#14213D] leading-tight"
            >
              {t(service.modalTitle, lang)}
            </h3>

            <p className="text-sm leading-relaxed text-[#475569]">
              {t(service.modalDesc, lang)}
            </p>

            <ul className="space-y-2.5 pt-1">
              {service.highlights.map((h) => (
                <li key={h.en} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]">
                  <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{t(h, lang)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={onConfigure}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-3 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
            >
              <span>
                {lang === 'fr'
                  ? `Configurer mon QR ${t(service.label, lang)}`
                  : lang === 'es'
                  ? `Configurar QR ${t(service.label, lang)}`
                  : `Configure ${t(service.label, lang)} QR`}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>

            {!signedIn && onOpenAuth && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAuth('signup');
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#14213D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1c2d52] transition-colors"
              >
                <span>
                  {lang === 'fr'
                    ? 'Créez votre compte gratuit'
                    : lang === 'es'
                    ? 'Crea tu cuenta gratis'
                    : 'Create your free account'}
                </span>
              </button>
            )}

            <p className="text-center text-[11px] text-[#64748B]">
              {lang === 'fr'
                ? 'Aucune carte bancaire requise pour tester le studio.'
                : lang === 'es'
                ? 'No se requiere tarjeta de crédito para probar.'
                : 'No credit card required to try the studio.'}
            </p>
          </div>
        </div>

        {/* RIGHT: Full-Bleed Editorial Photo + Live LocalBoost QR Card Overlay */}
        <div className="md:col-span-6 relative min-h-[340px] md:min-h-[460px] overflow-hidden bg-[#0B1426]">
          <img
            src={previewPhoto}
            alt={t(service.previewHeadline, lang)}
            loading="eager"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Subtle gradient scrims for crisp logo & caption legibility */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(11,20,38,0.68) 0%, rgba(11,20,38,0.08) 38%, rgba(11,20,38,0.35) 62%, rgba(11,20,38,0.92) 100%)',
            }}
          />

          <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-6">
            {/* Top LocalBoost Brand Header */}
            <div className="flex items-center justify-between gap-2 pr-10">
              <div className="rounded-lg bg-[#0B1426]/65 backdrop-blur-md px-3 py-1.5 border border-white/15">
                <BrandLogo variant="light" />
              </div>
            </div>

            {/* Bottom Floating Scannable QR Card + Action Banner */}
            <div className="flex items-end gap-3.5 sm:gap-4">
              <div className="lb-keep-light shrink-0 rounded-xl bg-white p-2 shadow-2xl ring-2 ring-white/40 flex flex-col items-center gap-1.5">
                <RealQrCode value={service.sampleQrValue} color={service.accentHex} size={108} />
                <span
                  className="w-full rounded-md py-1 text-center text-[10px] font-bold uppercase tracking-wider text-white"
                  style={{ backgroundColor: service.accentHex }}
                >
                  {t(service.label, lang)}
                </span>
              </div>

              <div className="flex-1 min-w-0 space-y-2 pb-0.5 text-white">
                {renderAccentIcon()}
                <p className="font-display text-base sm:text-lg font-extrabold leading-snug drop-shadow-sm">
                  {t(service.previewHeadline, lang)}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-200 leading-snug drop-shadow-sm">
                  {t(service.previewSub, lang)}
                </p>
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1426]/80 backdrop-blur-md border border-white/20 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  <ScanLine className="h-3.5 w-3.5 text-[#16B8A6] shrink-0" />
                  <span>
                    {service.dynamic
                      ? lang === 'fr'
                        ? 'Scanner · Dynamique'
                        : lang === 'es'
                        ? 'Escanear · Dinámico'
                        : 'Scan · Live Dynamic'
                      : lang === 'fr'
                      ? 'Scanner · Hors ligne'
                      : lang === 'es'
                      ? 'Escanear · Offline'
                      : 'Scan · Direct Offline'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
