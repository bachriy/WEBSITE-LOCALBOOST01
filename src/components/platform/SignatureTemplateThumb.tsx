import type { Lang } from '../../types/site';
import { TEMPLATE_SAMPLE_VISUALS } from './signatureDemoAssets';

export type SignatureTemplateId =
  | 'classic'
  | 'modern'
  | 'minimal'
  | 'compact'
  | 'review_focus'
  | 'editorial'
  | 'portrait_serif'
  | 'consultant'
  | 'centered'
  | 'warm_card'
  | 'banner_studio'
  | 'duo_split'
  | 'inline_badge'
  | 'split_cta'
  | 'agency_banner'
  | 'vertical_portrait'
  | 'seal'
  | 'portrait_arch'
  | 'horizon'
  | 'brand_mark'
  | 'masthead';

export interface SignatureTemplateMeta {
  id: SignatureTemplateId;
  labels: Record<Lang, string>;
  desc: Record<Lang, string>;
  featured?: boolean;
}

export const SIGNATURE_TEMPLATE_OPTIONS: SignatureTemplateMeta[] = [
  {
    id: 'duo_split',
    labels: { fr: 'Duo Photo + Logo', en: 'Duo Photo + Logo', es: 'Dúo Foto + Logo' },
    desc: { fr: 'Avatar haut, logo & icônes droite', en: 'Top avatar, bottom-right logo', es: 'Avatar arriba, logo derecha' },
    featured: true,
  },
  {
    id: 'portrait_serif',
    labels: { fr: 'Portrait Serif', en: 'Portrait Serif', es: 'Retrato Serif' },
    desc: { fr: 'Typo Georgia, photo à droite & CTA', en: 'Serif name, right photo & CTA', es: 'Serif Georgia, foto y botón' },
    featured: true,
  },
  {
    id: 'editorial',
    labels: { fr: 'Éditorial', en: 'Editorial', es: 'Editorial' },
    desc: { fr: 'Logo large, nom XXL & filet fin', en: 'Wide logo, bold name & rule', es: 'Logo ancho y filet fino' },
    featured: true,
  },
  {
    id: 'consultant',
    labels: { fr: 'Consultant', en: 'Consultant', es: 'Consultor' },
    desc: { fr: 'Avatar rond, barre top & icônes', en: 'Round avatar, top bar & icons', es: 'Avatar redondo e iconos' },
    featured: true,
  },
  {
    id: 'warm_card',
    labels: { fr: 'Grand Portrait', en: 'Large Portrait', es: 'Retrato Grande' },
    desc: { fr: 'Grande photo gauche & barre bas', en: 'Large photo & contact bar', es: 'Foto grande y barra inferior' },
    featured: true,
  },
  {
    id: 'banner_studio',
    labels: { fr: 'Bandeau Studio', en: 'Studio Banner', es: 'Banner Estudio' },
    desc: { fr: 'Logo droite, bandeau 460px & grille', en: 'Right logo & 460px banner', es: 'Logo derecha y banner 460px' },
  },
  {
    id: 'centered',
    labels: { fr: 'Centré', en: 'Centered', es: 'Centrado' },
    desc: { fr: 'Avatar rond centré & note italique', en: 'Centered avatar & italic note', es: 'Avatar centrado y nota' },
  },
  {
    id: 'review_focus',
    labels: { fr: 'Avis Google ★', en: 'Google Review ★', es: 'Reseña Google ★' },
    desc: { fr: 'Met en avant vos avis 5★', en: 'Highlights 5★ review CTA', es: 'Destaca botón 5★' },
  },
  {
    id: 'classic',
    labels: { fr: 'Classique', en: 'Classic', es: 'Clásico' },
    desc: { fr: 'Photo/logo + barre verticale', en: 'Logo/photo + divider', es: 'Logo + separador' },
  },
  {
    id: 'modern',
    labels: { fr: 'Moderne', en: 'Modern', es: 'Moderno' },
    desc: { fr: 'Bandeau couleur + grille', en: 'Color bar + clean grid', es: 'Banda color + diseño' },
  },
  {
    id: 'minimal',
    labels: { fr: 'Minimaliste', en: 'Minimal', es: 'Minimalista' },
    desc: { fr: 'Typo épurée ultra-légère', en: 'Clean typography', es: 'Tipografía limpia' },
  },
  {
    id: 'compact',
    labels: { fr: 'Compact mobile', en: 'Compact', es: 'Compacto' },
    desc: { fr: 'Parfait pour réponses rapides', en: 'Great for quick replies', es: 'Ideal para móvil' },
  },
  {
    id: 'inline_badge',
    labels: { fr: 'Ligne compacte', en: 'Inline Strip', es: 'Línea compacta' },
    desc: { fr: 'Mini avatar carré & infos en ligne', en: 'Small square avatar & inline rows', es: 'Avatar pequeño y filas en línea' },
  },
  {
    id: 'split_cta',
    labels: { fr: 'Duo + Rendez-vous', en: 'Split + Booking', es: 'Dúo + Cita' },
    desc: { fr: 'Coordonnées gauche, appel à droite', en: 'Left contacts, right booking CTA', es: 'Datos izquierda, botón derecha' },
  },
  {
    id: 'agency_banner',
    labels: { fr: 'Bannière XXL', en: 'Full Banner', es: 'Banner XXL' },
    desc: { fr: 'En-tête compact & grande bannière', en: 'Compact header & wide banner', es: 'Cabecera compacta y banner grande' },
  },
  {
    id: 'vertical_portrait',
    labels: { fr: 'Portrait vertical', en: 'Tall Portrait', es: 'Retrato vertical' },
    desc: { fr: 'Photo 4:5 gauche & logo en bas', en: 'Tall left portrait & bottom logo', es: 'Retrato alto y logo abajo' },
  },
  {
    id: 'seal',
    labels: { fr: 'Sceau monogramme', en: 'Seal', es: 'Sello' },
    desc: { fr: 'Disque & anneau avec vos initiales', en: 'Circular monogram seal & initials', es: 'Sello circular con iniciales' },
  },
  {
    id: 'portrait_arch',
    labels: { fr: 'Portrait Arche', en: 'Arch Portrait', es: 'Retrato Arco' },
    desc: { fr: 'Portrait posé dans une arche pastel', en: 'Portrait framed in a pastel arch', es: 'Retrato en marco de arco pastel' },
  },
  {
    id: 'horizon',
    labels: { fr: 'Horizon', en: 'Horizon', es: 'Horizonte' },
    desc: { fr: 'Portrait émergeant d’une ligne couleur', en: 'Portrait rising from color line', es: 'Retrato sobre línea de color' },
  },
  {
    id: 'brand_mark',
    labels: { fr: 'Marque logo', en: 'Brand Mark', es: 'Marca logo' },
    desc: { fr: 'Initiale + nom façon papier à en-tête', en: 'Initial badge + letterhead name', es: 'Inicial y nombre tipo membrete' },
  },
  {
    id: 'masthead',
    labels: { fr: 'Masthead', en: 'Masthead', es: 'Cabecera' },
    desc: { fr: 'Nom XXL façon titre de magazine', en: 'Oversized magazine-style name', es: 'Nombre grande estilo revista' },
  },
];

export const TEMPLATE_VARIANTS: Partial<
  Record<SignatureTemplateId, Array<{ id: string; labels: Record<Lang, string> }>>
> = {
  seal: [
    { id: 'simple', labels: { fr: 'Simple', en: 'Simple', es: 'Simple' } },
    { id: 'double', labels: { fr: 'Double', en: 'Double', es: 'Doble' } },
    { id: 'disk', labels: { fr: 'Disque', en: 'Disc', es: 'Disco' } },
  ],
  portrait_arch: [
    { id: 'arch', labels: { fr: 'Arche', en: 'Arch', es: 'Arco' } },
    { id: 'classic', labels: { fr: 'Classique', en: 'Classic', es: 'Clásico' } },
  ],
  horizon: [
    { id: 'square', labels: { fr: 'Carré', en: 'Square', es: 'Cuadrado' } },
    { id: 'disk', labels: { fr: 'Disque', en: 'Disc', es: 'Disco' } },
    { id: 'sun', labels: { fr: 'Soleil', en: 'Sun', es: 'Sol' } },
  ],
  brand_mark: [
    { id: 'square', labels: { fr: 'Carré', en: 'Square', es: 'Cuadrado' } },
    { id: 'round', labels: { fr: 'Rond', en: 'Round', es: 'Redondo' } },
    { id: 'arch', labels: { fr: 'Arche', en: 'Arch', es: 'Arco' } },
  ],
  masthead: [
    { id: 'editorial', labels: { fr: 'Éditorial', en: 'Editorial', es: 'Editorial' } },
    { id: 'italic', labels: { fr: 'Italique', en: 'Italic', es: 'Cursiva' } },
    { id: 'display', labels: { fr: 'Titrage', en: 'Display', es: 'Titular' } },
    { id: 'signature', labels: { fr: 'Signature', en: 'Signature', es: 'Firma' } },
  ],
};

interface SignatureTemplateThumbProps {
  templateId: SignatureTemplateId;
  accent: string;
}

/**
 * Pure HTML/CSS wireframe thumbnail representing each email signature layout.
 * Zero external images so thumbnails always render cleanly and react to brand color.
 */
export function SignatureTemplateThumb({ templateId, accent }: SignatureTemplateThumbProps) {
  const darkLine = 'bg-slate-800 dark:bg-slate-200';
  const mutedLine = 'bg-slate-300 dark:bg-slate-600';
  const sample = TEMPLATE_SAMPLE_VISUALS[templateId] || {};

  if (templateId === 'duo_split') {
    return (
      <div className="w-full h-[54px] flex flex-col justify-between px-1.5 py-1">
        <div className="flex items-center gap-2">
          {sample.avatar ? (
            <img
              src={sample.avatar}
              alt=""
              referrerPolicy="no-referrer"
              className="h-5 w-5 rounded-full object-cover object-top shrink-0 border border-slate-200 dark:border-slate-700"
            />
          ) : (
            <span className="h-5 w-5 rounded-full shrink-0" style={{ backgroundColor: accent, opacity: 0.22 }} />
          )}
          <div className="flex-1 space-y-1">
            <span className={`block h-1.5 w-14 rounded-full ${darkLine}`} />
            <span className={`block h-1 w-9 rounded-full ${mutedLine}`} />
          </div>
        </div>
        <div className="w-full h-px" style={{ backgroundColor: accent }} />
        <div className="flex items-center justify-between gap-2">
          <div className="space-y-1">
            <span className={`block h-1 w-11 rounded-full ${mutedLine}`} />
            <span className={`block h-1 w-8 rounded-full ${mutedLine}`} />
          </div>
          {sample.companyLogo ? (
            <img
              src={sample.companyLogo}
              alt=""
              referrerPolicy="no-referrer"
              className="h-3.5 w-7 object-contain bg-white rounded-[2px] px-0.5 shrink-0"
            />
          ) : (
            <div className="flex items-center gap-0.5">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (templateId === 'portrait_serif') {
    return (
      <div className="w-full h-[54px] flex flex-col justify-between px-1.5 py-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 space-y-1 pt-0.5">
            <span className="block h-1 w-8 rounded-full" style={{ backgroundColor: accent }} />
            <span className={`block h-2 w-14 rounded-sm ${darkLine}`} />
            <span className="block h-0.5 w-4 rounded-full" style={{ backgroundColor: accent }} />
            <span className={`block h-1 w-12 rounded-full ${mutedLine}`} />
          </div>
          <img
            src={sample.avatar}
            alt=""
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded object-cover object-top shrink-0 border border-slate-200 dark:border-slate-700"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-9 rounded-[2px]" style={{ backgroundColor: accent }} />
          <span className={`h-1 w-8 rounded-full ${mutedLine}`} />
        </div>
      </div>
    );
  }

  if (templateId === 'editorial') {
    return (
      <div className="w-full h-[54px] flex flex-col justify-between px-1.5 py-1">
        <div className="flex items-center gap-2">
          <img
            src={sample.avatar}
            alt=""
            referrerPolicy="no-referrer"
            className="h-5 w-9 rounded-[2px] border border-slate-200 dark:border-slate-600 bg-white object-contain px-0.5 shrink-0"
          />
          <span className="w-px h-6 shrink-0" style={{ backgroundColor: accent }} />
          <div className="flex-1 space-y-1">
            <span className={`block h-1.5 w-11 rounded-full ${darkLine}`} />
            <span className={`block h-1 w-8 rounded-full ${mutedLine}`} />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className={`block h-1 w-10 rounded-full ${mutedLine}`} />
            <span className="block h-1 w-8 rounded-full" style={{ backgroundColor: accent, opacity: 0.7 }} />
          </div>
          <div className="flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-2 w-2 rounded-[2px] border" style={{ borderColor: accent }} />
            ))}
          </div>
        </div>
        <div className="w-full h-px" style={{ backgroundColor: accent }} />
      </div>
    );
  }

  if (templateId === 'consultant') {
    return (
      <div className="w-full h-[54px] flex flex-col justify-between px-1.5 py-1">
        <span className="block h-1 w-6 rounded-full" style={{ backgroundColor: accent }} />
        <div className="flex items-center justify-between gap-2">
          <div className="space-y-1">
            <span className={`block h-1.5 w-12 rounded-full ${darkLine}`} />
            <span className={`block h-1 w-9 rounded-full ${mutedLine}`} />
          </div>
          <img
            src={sample.avatar}
            alt=""
            referrerPolicy="no-referrer"
            className="h-5.5 w-5.5 rounded-full object-cover object-top shrink-0 border border-slate-200 dark:border-slate-700"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-8 rounded-[2px]" style={{ backgroundColor: accent }} />
          <div className="flex gap-0.5">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="h-2 w-2 rounded-[2px]" style={{ backgroundColor: accent, opacity: 0.85 }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'warm_card') {
    return (
      <div className="w-full h-[54px] flex flex-col justify-between px-1.5 py-1">
        <div className="flex items-center gap-2">
          <img
            src={sample.avatar}
            alt=""
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded object-cover object-top shrink-0 border border-slate-200 dark:border-slate-700"
          />
          <div className="flex-1 space-y-1">
            <span className={`block h-1 w-8 rounded-full ${mutedLine}`} />
            <span className={`block h-1.5 w-12 rounded-full ${darkLine}`} />
            <div className="flex gap-0.5 pt-0.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
              ))}
            </div>
          </div>
        </div>
        <div className="w-full h-px" style={{ backgroundColor: accent }} />
        <div className="flex gap-2">
          <span className={`h-1 w-7 rounded-full ${mutedLine}`} />
          <span className={`h-1 w-7 rounded-full ${mutedLine}`} />
          <span className={`h-1 w-7 rounded-full ${mutedLine}`} />
        </div>
      </div>
    );
  }

  if (templateId === 'banner_studio') {
    return (
      <div className="w-full h-[54px] flex flex-col justify-between px-1.5 py-1">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className={`block h-1.5 w-12 rounded-full ${darkLine}`} />
            <span className={`block h-1 w-8 rounded-full ${mutedLine}`} />
          </div>
          <img
            src={sample.avatar}
            alt=""
            referrerPolicy="no-referrer"
            className="h-3.5 w-7 rounded-[2px] bg-white object-contain px-0.5 border border-slate-200 dark:border-slate-600"
          />
        </div>
        {sample.banner ? (
          <img
            src={sample.banner}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-3.5 rounded-[2px] object-cover object-center"
          />
        ) : (
          <div className="w-full h-3.5 rounded-[2px]" style={{ backgroundColor: accent, opacity: 0.25 }} />
        )}
        <div className="flex gap-3">
          <span className={`h-1 w-10 rounded-full ${mutedLine}`} />
          <span className="h-1 w-8 rounded-full" style={{ backgroundColor: accent, opacity: 0.7 }} />
        </div>
      </div>
    );
  }

  if (templateId === 'centered') {
    return (
      <div className="w-full h-[54px] flex flex-col items-center justify-center gap-1 px-1.5 py-1">
        <img
          src={sample.avatar}
          alt=""
          referrerPolicy="no-referrer"
          className="h-5 w-5 rounded-full object-cover object-top border"
          style={{ borderColor: accent }}
        />
        <span className={`h-1.5 w-12 rounded-full ${darkLine}`} />
        <span className="h-0.5 w-4 rounded-full" style={{ backgroundColor: accent }} />
        <span className={`h-1 w-14 rounded-full ${mutedLine}`} />
        <div className="flex gap-0.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full border" style={{ borderColor: accent }} />
          ))}
        </div>
      </div>
    );
  }

  if (templateId === 'review_focus') {
    return (
      <div className="w-full h-[54px] flex flex-col justify-between px-1.5 py-1">
        <div className="flex items-center gap-2">
          <img
            src={sample.avatar}
            alt=""
            referrerPolicy="no-referrer"
            className="h-6 w-6 rounded object-cover object-top shrink-0 border border-slate-200 dark:border-slate-700"
          />
          <div className="flex-1 space-y-1">
            <span className={`block h-1.5 w-12 rounded-full ${darkLine}`} />
            <span className={`block h-1 w-9 rounded-full ${mutedLine}`} />
          </div>
        </div>
        <div className="w-full h-4 rounded-[3px] border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 flex items-center justify-between px-1.5">
          <span className="h-1 w-8 rounded-full bg-amber-400" />
          <span className="h-2 w-7 rounded-[2px]" style={{ backgroundColor: accent }} />
        </div>
      </div>
    );
  }

  if (templateId === 'classic') {
    return (
      <div className="w-full h-[54px] flex items-center gap-2 px-1.5 py-1">
        <img
          src={sample.avatar}
          alt=""
          referrerPolicy="no-referrer"
          className="h-8 w-8 rounded object-cover object-top shrink-0 border border-slate-200 dark:border-slate-700"
        />
        <span className="w-0.5 h-9 shrink-0" style={{ backgroundColor: accent }} />
        <div className="flex-1 space-y-1">
          <span className={`block h-1.5 w-12 rounded-full ${darkLine}`} />
          <span className="block h-1 w-9 rounded-full" style={{ backgroundColor: accent }} />
          <span className={`block h-1 w-14 rounded-full ${mutedLine}`} />
          <span className={`block h-1 w-10 rounded-full ${mutedLine}`} />
        </div>
      </div>
    );
  }

  if (templateId === 'modern') {
    return (
      <div className="w-full h-[54px] flex items-center gap-2 px-1.5 py-1">
        <span className="w-1 h-9 rounded-full shrink-0" style={{ backgroundColor: accent }} />
        <img
          src={sample.avatar}
          alt=""
          referrerPolicy="no-referrer"
          className="h-7 w-7 rounded object-cover object-top shrink-0 border border-slate-200 dark:border-slate-700"
        />
        <div className="flex-1 space-y-1">
          <span className={`block h-1.5 w-12 rounded-full ${darkLine}`} />
          <span className="block h-1 w-8 rounded-full" style={{ backgroundColor: accent }} />
          <span className={`block h-1 w-14 rounded-full ${mutedLine}`} />
        </div>
      </div>
    );
  }

  if (templateId === 'compact') {
    return (
      <div className="w-full h-[54px] flex flex-col justify-center gap-1.5 px-1.5 py-1">
        <div className="w-full h-0.5" style={{ backgroundColor: accent }} />
        <div className="flex items-center gap-1">
          <span className={`h-1.5 w-10 rounded-full ${darkLine}`} />
          <span className="h-1 w-6 rounded-full" style={{ backgroundColor: accent }} />
        </div>
        <span className={`h-1 w-16 rounded-full ${mutedLine}`} />
        <span className="h-1 w-9 rounded-full" style={{ backgroundColor: accent, opacity: 0.75 }} />
      </div>
    );
  }

  if (templateId === 'inline_badge') {
    return (
      <div className="w-full h-[54px] flex flex-col justify-between px-1.5 py-1">
        <div className="flex items-center gap-1.5">
          <img
            src={sample.avatar}
            alt=""
            referrerPolicy="no-referrer"
            className="h-5 w-5 rounded-[4px] object-cover object-top shrink-0 border border-slate-200 dark:border-slate-700"
          />
          <div className="flex-1 space-y-1">
            <span className={`block h-1.5 w-12 rounded-full ${darkLine}`} />
            <div className="flex items-center gap-1">
              <span className={`h-1 w-7 rounded-full ${mutedLine}`} />
              <span className="h-1 w-6 rounded-full" style={{ backgroundColor: accent }} />
            </div>
          </div>
        </div>
        <div className="w-full h-px" style={{ backgroundColor: accent }} />
        <div className="space-y-1">
          <div className="flex gap-2">
            <span className={`h-1 w-10 rounded-full ${mutedLine}`} />
            <span className="h-1 w-7 rounded-full" style={{ backgroundColor: accent, opacity: 0.75 }} />
          </div>
          <div className="flex gap-1.5">
            <span className={`h-1 w-8 rounded-full ${mutedLine}`} />
            <span className="h-1 w-4 rounded-full" style={{ backgroundColor: accent, opacity: 0.75 }} />
            <span className="h-1 w-4 rounded-full" style={{ backgroundColor: accent, opacity: 0.75 }} />
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'split_cta') {
    return (
      <div className="w-full h-[54px] flex items-center gap-2 px-1.5 py-1">
        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-1.5">
            <img
              src={sample.avatar}
              alt=""
              referrerPolicy="no-referrer"
              className="h-5 w-5 rounded-full object-cover object-top shrink-0 border border-slate-200 dark:border-slate-700"
            />
            <div className="space-y-0.5">
              <span className={`block h-1.5 w-9 rounded-full ${darkLine}`} />
              <span className={`block h-1 w-6 rounded-full ${mutedLine}`} />
            </div>
          </div>
          <span className={`block h-1 w-12 rounded-full ${mutedLine}`} />
          <span className={`block h-1 w-9 rounded-full ${mutedLine}`} />
        </div>
        <span className="w-px h-9 bg-slate-200 dark:bg-slate-700 shrink-0" />
        <div className="w-[38px] flex flex-col justify-center gap-1 shrink-0">
          <span className={`block h-1.5 w-full rounded-full ${darkLine}`} />
          <span className={`block h-1 w-7 rounded-full ${mutedLine}`} />
          <span className="block h-3 w-full rounded-full mt-0.5" style={{ backgroundColor: accent }} />
        </div>
      </div>
    );
  }

  if (templateId === 'agency_banner') {
    return (
      <div className="w-full h-[54px] flex flex-col justify-between px-1.5 py-1">
        <div className="flex items-center gap-1.5">
          <img
            src={sample.avatar}
            alt=""
            referrerPolicy="no-referrer"
            className="h-4.5 w-4.5 rounded-full object-cover object-top shrink-0 border border-slate-200 dark:border-slate-700"
          />
          <div className="flex-1 space-y-0.5">
            <span className={`block h-1.5 w-11 rounded-full ${darkLine}`} />
            <span className="block h-1 w-14 rounded-full" style={{ backgroundColor: accent, opacity: 0.7 }} />
          </div>
        </div>
        <div className="flex items-center justify-between gap-1">
          <span className={`h-1 w-14 rounded-full ${mutedLine}`} />
          <div className="flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-[1px]" style={{ backgroundColor: accent }} />
            ))}
          </div>
        </div>
        {sample.banner ? (
          <img
            src={sample.banner}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-4.5 rounded-[3px] object-cover object-center"
          />
        ) : (
          <div className="w-full h-4.5 rounded-[3px]" style={{ backgroundColor: accent, opacity: 0.25 }} />
        )}
      </div>
    );
  }

  if (templateId === 'vertical_portrait') {
    return (
      <div className="w-full h-[54px] flex flex-col justify-between px-1.5 py-1">
        <div className="flex items-start gap-2">
          <img
            src={sample.avatar}
            alt=""
            referrerPolicy="no-referrer"
            className="h-8 w-6.5 rounded-[3px] object-cover object-top shrink-0 border border-slate-200 dark:border-slate-700"
          />
          <div className="flex-1 space-y-1 pt-0.5">
            <span className={`block h-1.5 w-12 rounded-full ${darkLine}`} />
            <span className="block h-1 w-9 rounded-full" style={{ backgroundColor: accent }} />
            <span className="block h-0.5 w-4 rounded-full" style={{ backgroundColor: accent }} />
            <span className={`block h-1 w-13 rounded-full ${mutedLine}`} />
          </div>
        </div>
        <div className="flex items-center justify-between gap-1.5">
          {sample.companyLogo ? (
            <img
              src={sample.companyLogo}
              alt=""
              referrerPolicy="no-referrer"
              className="h-2.5 w-6 object-contain bg-white rounded-[2px] px-0.5 shrink-0"
            />
          ) : (
            <span className={`h-2 w-6 rounded-[2px] ${mutedLine}`} />
          )}
          <span className="h-2.5 w-8 rounded-[2px]" style={{ backgroundColor: accent }} />
          <div className="flex gap-0.5">
            {[0, 1].map((i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'seal') {
    return (
      <div className="w-full h-[54px] flex items-center gap-2.5 px-2 py-1">
        <div
          className="h-9 w-9 rounded-full shrink-0 flex items-center justify-center p-0.5"
          style={{ backgroundColor: accent }}
        >
          <span className="h-full w-full rounded-full border border-white/80 flex items-center justify-center text-[10px] font-serif text-white leading-none">
            LB
          </span>
        </div>
        <div className="flex-1 space-y-1">
          <span className={`block h-2 w-12 rounded-sm ${darkLine}`} />
          <span className={`block h-1 w-10 rounded-full ${mutedLine}`} />
          <span className="block h-1 w-8 rounded-full" style={{ backgroundColor: accent, opacity: 0.75 }} />
        </div>
      </div>
    );
  }

  if (templateId === 'portrait_arch') {
    return (
      <div className="w-full h-[54px] flex items-center gap-2 px-2 py-1">
        <div className="relative h-9 w-8 shrink-0 flex items-end justify-center">
          <span
            className="absolute inset-x-0 bottom-0 h-8 rounded-t-full"
            style={{ backgroundColor: accent, opacity: 0.2 }}
          />
          <img
            src={sample.avatar}
            alt=""
            referrerPolicy="no-referrer"
            className="relative h-8 w-6.5 rounded-t-full object-cover object-top"
          />
        </div>
        <div className="flex-1 space-y-1">
          <span className={`block h-2 w-12 rounded-sm ${darkLine}`} />
          <span className={`block h-1 w-9 rounded-full ${mutedLine}`} />
          <span className="block h-1 w-11 rounded-full" style={{ backgroundColor: accent, opacity: 0.7 }} />
        </div>
      </div>
    );
  }

  if (templateId === 'horizon') {
    return (
      <div className="w-full h-[54px] flex flex-col justify-between px-1.5 py-1">
        <div className="flex items-end gap-2">
          <div className="relative h-6.5 w-6.5 shrink-0 flex items-end justify-center">
            <span className="absolute inset-x-0 bottom-0 h-5 rounded-t-full" style={{ backgroundColor: accent }} />
            <img
              src={sample.avatar}
              alt=""
              referrerPolicy="no-referrer"
              className="relative h-6 w-5 rounded-t-full object-cover object-top"
            />
          </div>
          <div className="flex-1 space-y-1 pb-0.5">
            <span className={`block h-1.5 w-12 rounded-full ${darkLine}`} />
            <span className={`block h-1 w-9 rounded-full ${mutedLine}`} />
          </div>
        </div>
        <div className="w-full h-0.5" style={{ backgroundColor: accent }} />
        <div className="flex items-center justify-between gap-2">
          <span className={`h-1 w-10 rounded-full ${mutedLine}`} />
          <div className="flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'brand_mark') {
    return (
      <div className="w-full h-[54px] flex flex-col justify-between px-1.5 py-1">
        <div className="flex items-center gap-1.5">
          <span
            className="h-5 w-5 rounded-t-md rounded-b-[2px] shrink-0 flex items-center justify-center text-[10px] font-serif font-bold text-white"
            style={{ backgroundColor: accent }}
          >
            L
          </span>
          <div className="flex-1 space-y-0.5">
            <span className="block h-1.5 w-12 rounded-sm" style={{ backgroundColor: accent }} />
            <span className={`block h-0.5 w-10 rounded-full ${mutedLine}`} />
          </div>
        </div>
        <div className="w-full h-px bg-slate-200 dark:bg-slate-700" />
        <div className="space-y-1">
          <span className={`block h-1.5 w-11 rounded-full ${darkLine}`} />
          <span className="block h-1 w-14 rounded-full" style={{ backgroundColor: accent, opacity: 0.7 }} />
        </div>
      </div>
    );
  }

  if (templateId === 'masthead') {
    return (
      <div className="w-full h-[54px] flex flex-col justify-between px-1.5 py-1.5">
        <div className="w-full h-0.5" style={{ backgroundColor: accent }} />
        <div
          className="text-[13px] leading-none font-serif italic tracking-tight truncate"
          style={{ color: accent }}
        >
          Marc Laurent
        </div>
        <div className="w-full h-px bg-slate-200 dark:bg-slate-700" />
        <div className="flex items-center justify-between gap-2">
          <span className={`h-1 w-9 rounded-full ${darkLine}`} />
          <span className={`h-1 w-9 rounded-full ${mutedLine}`} />
        </div>
      </div>
    );
  }

  // minimal
  return (
    <div className="w-full h-[54px] flex flex-col justify-center gap-1.5 px-1.5 py-1">
      <span className={`h-1.5 w-14 rounded-full ${darkLine}`} />
      <span className={`h-1 w-10 rounded-full ${mutedLine}`} />
      <span className={`h-1 w-16 rounded-full ${mutedLine}`} />
      <div className="flex gap-1 pt-0.5">
        <span className="h-1 w-6 rounded-full" style={{ backgroundColor: accent }} />
        <span className="h-1 w-6 rounded-full" style={{ backgroundColor: accent, opacity: 0.55 }} />
      </div>
    </div>
  );
}
