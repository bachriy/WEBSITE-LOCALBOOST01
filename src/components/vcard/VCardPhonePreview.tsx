import {
  Phone,
  Mail,
  Globe,
  MapPin,
  Printer,
  Smartphone,
  Building2,
  UserPlus,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  VCARD_SOCIAL_META,
  VCARD_TEMPLATE_PORTRAITS,
  downloadVcfFile,
  type VCardData,
  type VCardTemplateId,
} from '../../types/vcard';

interface VCardPhonePreviewProps {
  lang: Lang;
  data: VCardData;
  mini?: boolean;
  onTemplateOverride?: VCardTemplateId;
  showSaveButton?: boolean;
  standalone?: boolean;
}

function getHeaderBackground(data: VCardData): string {
  if (data.bgMode === 'gradient') {
    return `linear-gradient(135deg, ${data.primaryColor} 0%, ${data.secondaryColor} 100%)`;
  }
  return data.primaryColor;
}

function LocalBoostEmblem({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" fill="#0B1426" />
      <path
        d="M18 7.5C13.3 7.5 9.5 11.1 9.5 15.6C9.5 21.4 18 28.5 18 28.5C18 28.5 26.5 21.4 26.5 15.6C26.5 11.1 22.7 7.5 18 7.5Z"
        stroke="#16B8A6"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 17.5V14.2M18 19.3V12.2M21.5 19.3V13.2"
        stroke="#F4B942"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function VCardPhonePreview({
  lang,
  data,
  mini = false,
  onTemplateOverride,
  showSaveButton = true,
  standalone = false,
}: VCardPhonePreviewProps) {
  const tpl = onTemplateOverride ?? data.templateId;
  const bg = getHeaderBackground(data);
  const portraitSrc = data.photoDataUrl || VCARD_TEMPLATE_PORTRAITS[tpl];
  const showBadge = data.showBrandBadge !== false;
  const fullAddress = [
    data.street,
    [data.postalCode, data.city].filter(Boolean).join(' '),
    data.state,
    data.country,
  ]
    .filter((v) => v.trim())
    .join(', ');
  const primaryTel = data.mobilePhone || data.workPhone || data.homePhone;
  const activeSocials = VCARD_SOCIAL_META.filter((s) => Boolean(data.socialLinks[s.key]?.trim()));

  const brandBadge = showBadge ? (
    <div
      className={`inline-flex items-center justify-center rounded-lg bg-white shadow-md ring-1 ring-black/10 overflow-hidden shrink-0 ${
        mini ? 'h-5 w-5 p-0.5' : 'h-7 w-7 p-0.5'
      }`}
      title={data.company || 'LocalBoost'}
    >
      {data.logoDataUrl ? (
        <img src={data.logoDataUrl} alt={data.company || 'Logo'} className="h-full w-full object-contain rounded-sm" />
      ) : (
        <LocalBoostEmblem size={mini ? 14 : 22} />
      )}
    </div>
  ) : null;

  const isDefaultPortrait = !data.photoDataUrl;

  const portraitImgClass = (variant: 'circle' | 'editorial') => {
    if (!isDefaultPortrait) {
      return 'h-full w-full object-cover object-top';
    }
    if (variant === 'editorial') {
      return 'h-full w-full object-cover object-[50%_24%] scale-[1.28] origin-[50%_28%]';
    }
    return 'h-full w-full object-cover object-[50%_20%] scale-[1.12] origin-[50%_22%]';
  };

  const avatarEl = (sizeClass: string, ringClass = 'ring-4 ring-white shadow-md') => (
    <div
      className={`${sizeClass} ${ringClass} rounded-full overflow-hidden flex items-center justify-center shrink-0 bg-white`}
    >
      <img
        src={portraitSrc}
        alt={data.fullName || 'Portrait'}
        loading={mini ? 'lazy' : 'eager'}
        decoding="async"
        className={portraitImgClass('circle')}
      />
    </div>
  );

  const actionRow = (btnStyle: 'pill' | 'circle' | 'block') => {
    const items = [
      {
        label: lang === 'fr' ? 'Appel' : lang === 'es' ? 'Llamar' : 'Call',
        href: primaryTel ? `tel:${primaryTel.replace(/\s+/g, '')}` : undefined,
        icon: Phone,
      },
      {
        label: 'Email',
        href: data.email ? `mailto:${data.email}` : undefined,
        icon: Mail,
      },
      {
        label: lang === 'fr' ? 'Site' : 'Web',
        href: data.website && /^https?:\/\//i.test(data.website) ? data.website : undefined,
        icon: Globe,
      },
    ];

    if (btnStyle === 'circle') {
      return (
        <div className={`flex items-center justify-center ${mini ? 'gap-2.5 mt-2' : 'gap-4 mt-2.5'}`}>
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href?.startsWith('http') ? '_blank' : undefined}
                rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                onClick={mini ? (e) => e.preventDefault() : undefined}
                className="flex flex-col items-center gap-0.5"
              >
                <span
                  className={`${mini ? 'h-6 w-6' : 'h-9 w-9'} rounded-full text-white flex items-center justify-center shadow-sm`}
                  style={{ background: bg }}
                >
                  <Icon className={mini ? 'h-2.5 w-2.5' : 'h-4 w-4'} />
                </span>
                {!mini && <span className="text-[10px] font-semibold text-slate-600">{item.label}</span>}
              </a>
            );
          })}
        </div>
      );
    }

    if (btnStyle === 'block') {
      return (
        <div className={`grid grid-cols-1 ${mini ? 'gap-1 mt-2' : 'gap-2 mt-3'}`}>
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href?.startsWith('http') ? '_blank' : undefined}
                rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                onClick={mini ? (e) => e.preventDefault() : undefined}
                className={`w-full rounded-lg text-white font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-opacity hover:opacity-90 ${
                  mini ? 'py-1 text-[8px]' : 'py-2 text-xs'
                }`}
                style={{ background: bg }}
              >
                <Icon className={mini ? 'h-2.5 w-2.5' : 'h-3.5 w-3.5'} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      );
    }

    return (
      <div className={`grid grid-cols-3 ${mini ? 'gap-1.5 mt-2' : 'gap-2 mt-3'}`}>
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              target={item.href?.startsWith('http') ? '_blank' : undefined}
              rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
              onClick={mini ? (e) => e.preventDefault() : undefined}
              className={`rounded-lg border border-white/25 bg-white/15 backdrop-blur-xs text-white font-semibold flex items-center justify-center gap-1 ${
                mini ? 'py-1 text-[7.5px]' : 'py-1.5 text-[11px]'
              }`}
            >
              <Icon className={mini ? 'h-2.5 w-2.5' : 'h-3 w-3'} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    );
  };

  const detailRows = [
    data.workPhone ? { icon: Building2, label: lang === 'fr' ? 'Téléphone (Pro)' : 'Work Phone', value: data.workPhone } : null,
    data.mobilePhone ? { icon: Smartphone, label: lang === 'fr' ? 'Mobile' : 'Mobile Phone', value: data.mobilePhone } : null,
    data.homePhone ? { icon: Phone, label: lang === 'fr' ? 'Téléphone' : 'Phone', value: data.homePhone } : null,
    data.fax ? { icon: Printer, label: 'Fax', value: data.fax } : null,
    data.email ? { icon: Mail, label: 'Email', value: data.email } : null,
    data.website ? { icon: Globe, label: lang === 'fr' ? 'Site web' : 'Website', value: data.website } : null,
    fullAddress ? { icon: MapPin, label: lang === 'fr' ? 'Adresse' : 'Address', value: fullAddress } : null,
  ].filter(Boolean) as Array<{ icon: typeof Phone; label: string; value: string }>;

  const cardBody = (
    <div
      className="lb-phone-screen lb-vcard-screen bg-white text-[#14213D] flex flex-col overflow-hidden h-full w-full"
      style={{ fontFamily: `"${data.fontFamily}", system-ui, sans-serif` }}
    >
      {/* TEMPLATE 1: CLASSIC */}
      {tpl === 'classic' && (
        <div
          className={`relative shrink-0 ${mini ? 'px-3 pt-4 pb-3' : 'px-5 pt-6 pb-4'} text-white text-center rounded-b-3xl`}
          style={{ background: bg }}
        >
          {showBadge && (
            <div className={`absolute ${mini ? 'top-2 right-2' : 'top-3 right-3'}`}>{brandBadge}</div>
          )}
          <div className="flex justify-center mb-2">
            {avatarEl(mini ? 'h-[5.5rem] w-[5.5rem]' : 'h-28 w-28', 'ring-4 ring-white shadow-lg')}
          </div>
          <p className={`font-bold truncate ${mini ? 'text-[11px]' : 'text-lg'}`}>{data.fullName || 'Votre nom'}</p>
          <p className={`text-white/80 truncate ${mini ? 'text-[8px]' : 'text-xs'}`}>
            {[data.jobTitle, data.company].filter(Boolean).join(' · ') || 'Poste · Entreprise'}
          </p>
          {actionRow('pill')}
        </div>
      )}

      {/* TEMPLATE 2: ARCH */}
      {tpl === 'arch' && (
        <div className={`relative shrink-0 ${mini ? 'pt-4 px-3 pb-2' : 'pt-6 px-5 pb-3'} text-center bg-white`}>
          <div
            className={`absolute inset-x-0 top-0 ${mini ? 'h-[4.25rem] rounded-b-[2.25rem]' : 'h-28 rounded-b-[4rem]'}`}
            style={{ background: bg }}
          />
          {showBadge && (
            <div className={`absolute ${mini ? 'top-2 right-2' : 'top-3 right-3'} z-10`}>{brandBadge}</div>
          )}
          <div className="relative z-10 mx-auto flex justify-center">
            <div className={`${mini ? 'h-[5.75rem] w-[5.75rem]' : 'h-32 w-32'} rounded-full overflow-hidden ring-4 ring-white shadow-xl bg-white`}>
              <img
                src={portraitSrc}
                alt={data.fullName || 'Portrait'}
                loading={mini ? 'lazy' : 'eager'}
                decoding="async"
                className={portraitImgClass('circle')}
              />
            </div>
          </div>
          <p className={`mt-2 font-bold text-[#14213D] truncate ${mini ? 'text-[11px]' : 'text-lg'}`}>
            {data.fullName || 'Votre nom'}
          </p>
          <p className={`text-slate-500 truncate ${mini ? 'text-[8px]' : 'text-xs'}`}>
            {[data.jobTitle, data.company].filter(Boolean).join(' · ') || 'Poste · Entreprise'}
          </p>
          {actionRow('circle')}
        </div>
      )}

      {/* TEMPLATE 3: WAVE */}
      {tpl === 'wave' && (
        <div className="shrink-0">
          <div className={`relative ${mini ? 'h-[5.5rem]' : 'h-36'}`} style={{ background: bg }}>
            {showBadge && (
              <div className={`absolute ${mini ? 'top-2 right-2' : 'top-3 right-3'} z-10`}>{brandBadge}</div>
            )}
            <svg
              viewBox="0 0 320 60"
              preserveAspectRatio="none"
              className="absolute -bottom-px left-0 right-0 w-full h-6"
              aria-hidden="true"
            >
              <path d="M0,20 C110,65 210,-15 320,30 L320,60 L0,60 Z" fill="#FFFFFF" />
            </svg>
            <div className={`absolute left-1/2 -translate-x-1/2 ${mini ? '-bottom-8' : '-bottom-11'} z-10`}>
              {avatarEl(mini ? 'h-[5.5rem] w-[5.5rem]' : 'h-28 w-28', 'ring-4 ring-white shadow-lg')}
            </div>
          </div>
          <div className={`${mini ? 'pt-9 px-3 pb-2' : 'pt-13 px-5 pb-3'} text-center`}>
            <p className={`font-bold text-[#14213D] truncate ${mini ? 'text-[11px]' : 'text-lg'}`}>
              {data.fullName || 'Votre nom'}
            </p>
            <p className={`text-slate-500 truncate ${mini ? 'text-[8px]' : 'text-xs'}`}>
              {[data.jobTitle, data.company].filter(Boolean).join(' · ') || 'Poste · Entreprise'}
            </p>
            {actionRow('circle')}
          </div>
        </div>
      )}

      {/* TEMPLATE 4: SPLIT (Large Centered Portrait Hero) */}
      {tpl === 'split' && (
        <div
          className={`relative shrink-0 ${mini ? 'px-3 pt-4 pb-3' : 'px-5 pt-6 pb-4'} text-white text-center rounded-b-2xl`}
          style={{ background: bg }}
        >
          {showBadge && (
            <div className={`absolute ${mini ? 'top-2 right-2' : 'top-3 right-3'}`}>{brandBadge}</div>
          )}
          <div className="flex justify-center mb-2">
            {avatarEl(mini ? 'h-[5.5rem] w-[5.5rem]' : 'h-32 w-32', 'ring-4 ring-white/95 shadow-xl')}
          </div>
          <p className={`font-bold truncate ${mini ? 'text-[11px]' : 'text-lg'}`}>{data.fullName || 'Votre nom'}</p>
          <p className={`text-white/85 truncate ${mini ? 'text-[8px]' : 'text-xs'}`}>
            {[data.jobTitle, data.company].filter(Boolean).join(' · ') || 'Poste · Entreprise'}
          </p>
          {actionRow('pill')}
        </div>
      )}

      {/* TEMPLATE 5: EDITORIAL (Large Curved Portrait Arc — Default Launch Template) */}
      {tpl === 'editorial' && (
        <div className="relative shrink-0 bg-white">
          <div className={`relative ${mini ? 'h-[9.5rem]' : 'h-60'} w-full overflow-hidden bg-white`}>
            <img
              src={portraitSrc}
              alt={data.fullName || 'Portrait'}
              loading={mini ? 'lazy' : 'eager'}
              decoding="async"
              className={portraitImgClass('editorial')}
            />
            {showBadge && (
              <div className={`absolute ${mini ? 'top-2 right-2' : 'top-3 right-3'} z-10`}>{brandBadge}</div>
            )}
            {/* Subtle accent arc framing the portrait smoothly into white */}
            <svg
              viewBox="0 0 320 48"
              preserveAspectRatio="none"
              className={`absolute -bottom-px left-0 right-0 w-full ${mini ? 'h-5' : 'h-9'}`}
              aria-hidden="true"
            >
              <path
                d="M0,12 Q160,52 320,12 L320,48 L0,48 Z"
                fill={data.primaryColor}
                fillOpacity="0.18"
              />
              <path
                d="M0,22 Q160,56 320,22 L320,48 L0,48 Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>
          <div className={`${mini ? 'px-3 pt-0.5 pb-1' : 'px-5 pt-1'} text-center`}>
            <p className={`font-bold text-[#14213D] truncate ${mini ? 'text-[11px]' : 'text-lg'}`}>
              {data.fullName || 'Votre nom'}
            </p>
            <p className={`text-slate-500 truncate ${mini ? 'text-[8px]' : 'text-xs'}`}>
              {[data.jobTitle, data.company].filter(Boolean).join(' · ') || 'Poste · Entreprise'}
            </p>
            {actionRow('block')}
          </div>
        </div>
      )}

      {/* TEMPLATE 6: DIAGONAL (Slanted geometric header + left-aligned avatar) */}
      {tpl === 'diagonal' && (
        <div className="relative shrink-0 bg-white">
          <div className={`relative ${mini ? 'h-[5rem]' : 'h-32'} w-full`} style={{ background: bg }}>
            {showBadge && (
              <div className={`absolute ${mini ? 'top-2 right-2' : 'top-3 right-3'} z-10`}>{brandBadge}</div>
            )}
            <svg
              viewBox="0 0 320 60"
              preserveAspectRatio="none"
              className="absolute -bottom-px left-0 right-0 w-full h-7"
              aria-hidden="true"
            >
              <polygon points="0,60 320,8 320,60" fill="#FFFFFF" />
            </svg>
          </div>
          <div className={`relative ${mini ? 'px-3 -mt-10 pb-2' : 'px-5 -mt-14 pb-3'} text-left`}>
            {avatarEl(mini ? 'h-[4.75rem] w-[4.75rem]' : 'h-[6.5rem] w-[6.5rem]', 'ring-4 ring-white shadow-lg')}
            <p className={`mt-2 font-bold text-[#14213D] truncate ${mini ? 'text-[11px]' : 'text-lg'}`}>
              {data.fullName || 'Votre nom'}
            </p>
            <p className={`text-slate-500 truncate ${mini ? 'text-[8px]' : 'text-xs'}`}>
              {[data.jobTitle, data.company].filter(Boolean).join(' · ') || 'Poste · Entreprise'}
            </p>
            <div className={mini ? 'flex justify-start' : ''}>
              {actionRow('circle')}
            </div>
          </div>
        </div>
      )}

      {/* TEMPLATE 7: BANNER (Cover banner + rounded-square avatar overlapping seam) */}
      {tpl === 'banner' && (
        <div className="relative shrink-0 bg-white">
          <div className={`relative ${mini ? 'h-[4.25rem]' : 'h-28'} w-full`} style={{ background: bg }}>
            {showBadge && (
              <div className={`absolute ${mini ? 'top-2 right-2' : 'top-3 right-3'} z-10`}>{brandBadge}</div>
            )}
          </div>
          <div className={`relative ${mini ? 'px-3 pb-2' : 'px-5 pb-3'}`}>
            <div className={`flex items-end ${mini ? 'gap-2 -mt-9' : 'gap-3 -mt-11'}`}>
              <div
                className={`${mini ? 'h-[4.75rem] w-[4.75rem] rounded-xl ring-[3px]' : 'h-24 w-24 rounded-2xl ring-4'} overflow-hidden ring-white shadow-md bg-white shrink-0`}
              >
                <img
                  src={portraitSrc}
                  alt={data.fullName || 'Portrait'}
                  loading={mini ? 'lazy' : 'eager'}
                  decoding="async"
                  className={portraitImgClass('circle')}
                />
              </div>
              <div className="min-w-0 flex-1 pb-0.5">
                <p className={`font-bold text-[#14213D] truncate ${mini ? 'text-[10.5px]' : 'text-base'}`}>
                  {data.fullName || 'Votre nom'}
                </p>
                <p className={`text-slate-500 truncate ${mini ? 'text-[7.5px]' : 'text-[11px]'}`}>
                  {[data.jobTitle, data.company].filter(Boolean).join(' · ') || 'Poste · Entreprise'}
                </p>
              </div>
            </div>
            {actionRow('block')}
          </div>
        </div>
      )}

      {/* TEMPLATE 8: FLOATING (Elevated white card floating over colored backdrop) */}
      {tpl === 'floating' && (
        <div className={`relative shrink-0 ${mini ? 'pt-8 px-2.5 pb-2' : 'pt-10 px-4 pb-3'} bg-white`}>
          <div
            className={`absolute inset-x-0 top-0 ${mini ? 'h-[5.5rem]' : 'h-32'}`}
            style={{ background: bg }}
          />
          {showBadge && (
            <div className={`absolute ${mini ? 'top-2 right-2' : 'top-3 right-3'} z-10`}>{brandBadge}</div>
          )}
          <div
            className={`relative z-10 rounded-2xl bg-white border border-slate-100 shadow-lg text-center ${
              mini ? 'px-2 pt-2 pb-2.5' : 'px-4 pt-3 pb-4'
            }`}
          >
            <div className={`flex justify-center ${mini ? '-mt-7 mb-1.5' : '-mt-8 mb-2'}`}>
              {avatarEl(mini ? 'h-[4.75rem] w-[4.75rem]' : 'h-[6.5rem] w-[6.5rem]', 'ring-4 ring-white shadow-md')}
            </div>
            <p className={`font-bold text-[#14213D] truncate ${mini ? 'text-[11px]' : 'text-lg'}`}>
              {data.fullName || 'Votre nom'}
            </p>
            <p className={`text-slate-500 truncate ${mini ? 'text-[8px]' : 'text-xs'}`}>
              {[data.jobTitle, data.company].filter(Boolean).join(' · ') || 'Poste · Entreprise'}
            </p>
            {actionRow('circle')}
          </div>
        </div>
      )}

      {/* TEMPLATE 9: MINIMAL (Clean gallery white with thin colored accent ring) */}
      {tpl === 'minimal' && (
        <div className={`relative shrink-0 bg-white text-center ${mini ? 'px-3 pt-4 pb-2' : 'px-5 pt-7 pb-3'}`}>
          {showBadge && (
            <div className={`absolute ${mini ? 'top-2 right-2' : 'top-3 right-3'}`}>{brandBadge}</div>
          )}
          <div className="flex justify-center">
            <div
              className={`${mini ? 'h-[5.75rem] w-[5.75rem] p-[3px]' : 'h-28 w-28 p-1'} rounded-full`}
              style={{ background: bg }}
            >
              <div className="h-full w-full rounded-full overflow-hidden ring-2 ring-white bg-white">
                <img
                  src={portraitSrc}
                  alt={data.fullName || 'Portrait'}
                  loading={mini ? 'lazy' : 'eager'}
                  decoding="async"
                  className={portraitImgClass('circle')}
                />
              </div>
            </div>
          </div>
          <p className={`mt-2 font-bold text-[#14213D] truncate ${mini ? 'text-[11px]' : 'text-lg'}`}>
            {data.fullName || 'Votre nom'}
          </p>
          <p className={`text-slate-500 truncate ${mini ? 'text-[8px]' : 'text-xs'}`}>
            {[data.jobTitle, data.company].filter(Boolean).join(' · ') || 'Poste · Entreprise'}
          </p>
          <div className="mx-auto my-2 h-px w-10" style={{ backgroundColor: data.primaryColor, opacity: 0.35 }} />
          {actionRow('circle')}
        </div>
      )}

      {/* TEMPLATE 10: HORIZON (Horizontal split portrait + details inside full color header) */}
      {tpl === 'horizon' && (
        <div
          className={`relative shrink-0 text-white ${mini ? 'px-3 pt-5 pb-3' : 'px-5 pt-7 pb-4'} rounded-b-2xl`}
          style={{ background: bg }}
        >
          {showBadge && (
            <div className={`absolute ${mini ? 'top-2 right-2' : 'top-3 right-3'}`}>{brandBadge}</div>
          )}
          <div className={`flex items-center ${mini ? 'gap-2.5' : 'gap-3.5'} text-left`}>
            {avatarEl(mini ? 'h-[4.75rem] w-[4.75rem]' : 'h-24 w-24', 'ring-[3px] ring-white/95 shadow-lg')}
            <div className="min-w-0 flex-1">
              <p className={`font-bold truncate ${mini ? 'text-[11px] leading-tight' : 'text-lg leading-tight'}`}>
                {data.fullName || 'Votre nom'}
              </p>
              <p className={`text-white/85 truncate ${mini ? 'text-[8px] mt-0.5' : 'text-xs mt-0.5'}`}>
                {data.jobTitle || 'Poste'}
              </p>
              {data.company && (
                <p className={`text-white/75 truncate ${mini ? 'text-[7px]' : 'text-[11px]'}`}>
                  {data.company}
                </p>
              )}
            </div>
          </div>
          {actionRow('pill')}
        </div>
      )}

      {/* TEMPLATE 11: POSTER (Full-bleed portrait photo with gradient color scrim overlay) */}
      {tpl === 'poster' && (
        <div className={`relative shrink-0 overflow-hidden ${mini ? 'h-[11rem]' : 'h-72'} bg-[#0B1426]`}>
          <img
            src={portraitSrc}
            alt={data.fullName || 'Portrait'}
            loading={mini ? 'lazy' : 'eager'}
            decoding="async"
            className="h-full w-full object-cover object-[50%_20%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: `linear-gradient(180deg, transparent 25%, ${data.primaryColor}CC 72%, ${data.primaryColor} 100%)`,
            }}
          />
          {showBadge && (
            <div className={`absolute ${mini ? 'top-2 right-2' : 'top-3 right-3'} z-10`}>{brandBadge}</div>
          )}
          <div className={`absolute inset-x-0 bottom-0 text-white ${mini ? 'p-3' : 'p-5'}`}>
            <p className={`font-bold truncate ${mini ? 'text-[11.5px]' : 'text-xl leading-tight'}`}>
              {data.fullName || 'Votre nom'}
            </p>
            <p className={`text-white/85 truncate ${mini ? 'text-[8px]' : 'text-xs mt-0.5'}`}>
              {[data.jobTitle, data.company].filter(Boolean).join(' · ') || 'Poste · Entreprise'}
            </p>
            {actionRow('pill')}
          </div>
        </div>
      )}

      {/* TEMPLATE 12: RIBBON (Vertical center color stripe + framed rounded-square portrait) */}
      {tpl === 'ribbon' && (
        <div className={`relative shrink-0 bg-white text-center ${mini ? 'px-3 pt-4 pb-2' : 'px-5 pt-6 pb-3'}`}>
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[38%] opacity-15"
            style={{ background: bg }}
          />
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 ${mini ? 'h-1.5' : 'h-2'}`}
            style={{ background: bg }}
          />
          {showBadge && (
            <div className={`absolute ${mini ? 'top-2.5 right-2' : 'top-3.5 right-3'} z-10`}>{brandBadge}</div>
          )}
          <div className="relative z-10 flex justify-center">
            <div
              className={`${mini ? 'h-[5.25rem] w-[5.25rem] rounded-2xl ring-[3px]' : 'h-28 w-28 rounded-2xl ring-4'} overflow-hidden ring-white shadow-xl bg-white`}
            >
              <img
                src={portraitSrc}
                alt={data.fullName || 'Portrait'}
                loading={mini ? 'lazy' : 'eager'}
                decoding="async"
                className={portraitImgClass('circle')}
              />
            </div>
          </div>
          <p className={`relative z-10 mt-2 font-bold text-[#14213D] truncate ${mini ? 'text-[11px]' : 'text-lg'}`}>
            {data.fullName || 'Votre nom'}
          </p>
          <p className={`relative z-10 text-slate-500 truncate ${mini ? 'text-[8px]' : 'text-xs'}`}>
            {[data.jobTitle, data.company].filter(Boolean).join(' · ') || 'Poste · Entreprise'}
          </p>
          <div className="relative z-10">{actionRow('circle')}</div>
        </div>
      )}

      {/* TEMPLATE 13: HEXAGON (Angled geometric crown + hexagon-framed portrait) */}
      {tpl === 'hexagon' && (
        <div className="relative shrink-0 bg-white text-center">
          <div className={`relative ${mini ? 'h-[4.75rem]' : 'h-28'} w-full`} style={{ background: bg }}>
            {showBadge && (
              <div className={`absolute ${mini ? 'top-2 right-2' : 'top-3 right-3'} z-10`}>{brandBadge}</div>
            )}
            <svg
              viewBox="0 0 320 40"
              preserveAspectRatio="none"
              className="absolute -bottom-px left-0 right-0 w-full h-5"
              aria-hidden="true"
            >
              <polygon points="0,40 160,0 320,40" fill="#FFFFFF" />
            </svg>
          </div>
          <div className={`relative z-10 ${mini ? '-mt-11 px-3 pb-2' : '-mt-14 px-5 pb-3'}`}>
            <div className="flex justify-center">
              <div
                className={`${mini ? 'h-[5.5rem] w-[5.5rem]' : 'h-28 w-28'} p-[3px] shadow-md`}
                style={{
                  background: '#FFFFFF',
                  clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                }}
              >
                <img
                  src={portraitSrc}
                  alt={data.fullName || 'Portrait'}
                  loading={mini ? 'lazy' : 'eager'}
                  decoding="async"
                  className={portraitImgClass('circle')}
                  style={{
                    clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                  }}
                />
              </div>
            </div>
            <p className={`mt-1.5 font-bold text-[#14213D] truncate ${mini ? 'text-[11px]' : 'text-lg'}`}>
              {data.fullName || 'Votre nom'}
            </p>
            <p className={`text-slate-500 truncate ${mini ? 'text-[8px]' : 'text-xs'}`}>
              {[data.jobTitle, data.company].filter(Boolean).join(' · ') || 'Poste · Entreprise'}
            </p>
            {actionRow('circle')}
          </div>
        </div>
      )}

      {/* TEMPLATE 14: DUOTONE (Magazine 50/50 split color panel & portrait) */}
      {tpl === 'duotone' && (
        <div className="relative shrink-0 bg-white border-b border-slate-100">
          <div className={`grid grid-cols-12 ${mini ? 'h-[8.5rem]' : 'h-48'}`}>
            <div
              className={`col-span-6 flex flex-col justify-end text-white ${mini ? 'p-2.5' : 'p-4'}`}
              style={{ background: bg }}
            >
              <p className={`font-bold leading-tight truncate ${mini ? 'text-[10.5px]' : 'text-base'}`}>
                {data.fullName || 'Votre nom'}
              </p>
              <p className={`text-white/85 truncate ${mini ? 'text-[7.5px]' : 'text-[11px] mt-0.5'}`}>
                {data.jobTitle || 'Poste'}
              </p>
              {data.company && (
                <p className={`text-white/75 truncate ${mini ? 'text-[7px]' : 'text-[10px]'}`}>
                  {data.company}
                </p>
              )}
            </div>
            <div className="col-span-6 relative overflow-hidden bg-slate-100">
              <img
                src={portraitSrc}
                alt={data.fullName || 'Portrait'}
                loading={mini ? 'lazy' : 'eager'}
                decoding="async"
                className={portraitImgClass('editorial')}
              />
              {showBadge && (
                <div className={`absolute ${mini ? 'top-1.5 right-1.5' : 'top-2.5 right-2.5'} z-10`}>{brandBadge}</div>
              )}
            </div>
          </div>
          <div className={mini ? 'px-3 pb-2' : 'px-4 pb-3'}>
            {actionRow('block')}
          </div>
        </div>
      )}

      {/* TEMPLATE 15: NOIR (Executive dark header with accent ring & bottom rule) */}
      {tpl === 'noir' && (
        <div
          className={`relative shrink-0 bg-[#0B1426] text-white text-center ${mini ? 'px-3 pt-4 pb-3' : 'px-5 pt-6 pb-4'}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px]"
            style={{ background: bg }}
          />
          {showBadge && (
            <div className={`absolute ${mini ? 'top-2 right-2' : 'top-3 right-3'}`}>{brandBadge}</div>
          )}
          <div className="flex justify-center mb-2">
            <div
              className={`${mini ? 'h-[5.5rem] w-[5.5rem] p-[3px]' : 'h-28 w-28 p-[3px]'} rounded-full shadow-lg`}
              style={{ background: bg }}
            >
              <div className="h-full w-full rounded-full overflow-hidden ring-2 ring-[#0B1426] bg-[#0B1426]">
                <img
                  src={portraitSrc}
                  alt={data.fullName || 'Portrait'}
                  loading={mini ? 'lazy' : 'eager'}
                  decoding="async"
                  className={portraitImgClass('circle')}
                />
              </div>
            </div>
          </div>
          <p className={`font-bold truncate ${mini ? 'text-[11px]' : 'text-lg'}`}>
            {data.fullName || 'Votre nom'}
          </p>
          <p className={`text-slate-300 truncate ${mini ? 'text-[8px]' : 'text-xs'}`}>
            {[data.jobTitle, data.company].filter(Boolean).join(' · ') || 'Poste · Entreprise'}
          </p>
          {actionRow('pill')}
        </div>
      )}

      {/* BODY: Bio, Contact Rows, Social Links & Save VCF */}
      <div className={`${mini ? 'px-3 py-2 space-y-1.5' : 'px-5 py-3.5 space-y-3'} flex-1 overflow-y-auto`}>
        {data.bio && !mini && (
          <p className="text-[11px] leading-relaxed text-slate-600 text-center border-b border-slate-100 pb-2.5">
            {data.bio}
          </p>
        )}

        <div className={mini ? 'space-y-1.5' : 'space-y-2'}>
          {(mini ? detailRows.slice(0, 3) : detailRows).map((row) => {
            const Icon = row.icon;
            return (
              <div key={row.label} className="flex items-start gap-2 min-w-0">
                <span
                  className={`${mini ? 'h-5 w-5' : 'h-6 w-6'} rounded-md flex items-center justify-center shrink-0 mt-0.5`}
                  style={{ backgroundColor: `${data.primaryColor}14`, color: data.primaryColor }}
                >
                  <Icon className={mini ? 'h-2.5 w-2.5' : 'h-3.5 w-3.5'} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className={`${mini ? 'text-[6.5px]' : 'text-[9px]'} text-slate-400 uppercase tracking-wide font-semibold`}>
                    {row.label}
                  </p>
                  <p className={`${mini ? 'text-[8px]' : 'text-xs'} text-[#14213D] font-medium truncate`}>
                    {row.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {!mini && activeSocials.length > 0 && (
          <div className="pt-2 border-t border-slate-100">
            <div className="flex flex-wrap justify-center gap-2">
              {activeSocials.map((s) => (
                <a
                  key={s.key}
                  href={data.socialLinks[s.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  className="h-7 w-7 rounded-full text-[10px] font-bold text-white flex items-center justify-center shadow-xs"
                  style={{ backgroundColor: data.primaryColor }}
                >
                  {s.short}
                </a>
              ))}
            </div>
          </div>
        )}

        {!mini && showSaveButton && (
          <button
            type="button"
            onClick={() => downloadVcfFile(data)}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl py-2.5 px-4 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            style={{ background: bg }}
          >
            <UserPlus className="h-4 w-4" />
            <span>
              {lang === 'fr'
                ? 'Enregistrer le contact (.vcf)'
                : lang === 'es'
                ? 'Guardar contacto (.vcf)'
                : 'Save Contact (.vcf)'}
            </span>
          </button>
        )}
      </div>
    </div>
  );

  if (mini) {
    return (
      <div className="w-full aspect-[9/15] rounded-xl border border-[#E5EAF1] bg-white overflow-hidden shadow-sm">
        {cardBody}
      </div>
    );
  }

  if (standalone) {
    return (
      <div className="w-full max-w-[390px] min-h-[600px] mx-auto rounded-3xl border border-[#E5EAF1] bg-white shadow-2xl overflow-hidden flex flex-col">
        {cardBody}
      </div>
    );
  }

  return (
    <div className="w-[316px] sm:w-[348px] mx-auto rounded-[2.5rem] border-[8px] border-[#0B1426] bg-[#0B1426] shadow-2xl overflow-hidden ring-1 ring-white/15">
      <div className="h-6 bg-[#0B1426] flex items-center justify-center">
        <span className="h-1.5 w-16 rounded-full bg-white/25" />
      </div>
      <div className="rounded-[1.75rem] overflow-hidden h-[620px] flex flex-col bg-white">
        {cardBody}
      </div>
    </div>
  );
}
