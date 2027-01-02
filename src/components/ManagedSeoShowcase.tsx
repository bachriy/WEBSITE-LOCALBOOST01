import { useState } from 'react';
import {
  ChevronDown,
  Grid2x2,
  Building2,
  User,
  Share2,
  Settings,
  TrendingUp,
  Star,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Calendar,
  Sparkles,
  FileBarChart2,
  MessageSquare,
  Download,
  Plus,
  Minus,
  MapPin,
  ArrowUpRight,
  Clock,
  Eye,
  Globe2,
  Camera,
  Bot,
  BellRing,
} from 'lucide-react';
import type { Lang } from '../types/site';
import { ASSETS } from '../data/assets';
import { UI_COPY, t } from '../data/translations';
import {
  SectionBackdrop,
  SectionOrnament,
  useRevealOnScroll,
} from './SectionMotion';
import {
  RANK_COLOR_TIERS,
  buildUnifiedGeoGrid49,
  getRankPinStyle,
} from '../utils/geoGrid';

type SeoTabId = 'manage' | 'optimize' | 'grow';
type MockupKind =
  | 'position-map'
  | 'issues'
  | 'protection'
  | 'posts-ai'
  | 'reviews'
  | 'reports'
  | 'directories'
  | 'photos'
  | 'ai-agent';

interface AccordionRichDetails {
  heading: { en: string; fr: string; es: string };
  intro: { en: string; fr: string; es: string };
  subHeading: { en: string; fr: string; es: string };
  subBody: { en: string; fr: string; es: string };
  listTitle: { en: string; fr: string; es: string };
  bullets: Array<{
    bold: { en: string; fr: string; es: string };
    text: { en: string; fr: string; es: string };
  }>;
}

interface AccordionItem {
  id: string;
  mockup: MockupKind;
  lead: { en: string; fr: string; es: string };
  rest: { en: string; fr: string; es: string };
  desc: { en: string; fr: string; es: string };
  richDetails?: AccordionRichDetails;
}

const ACCORDION_DATA: Record<SeoTabId, AccordionItem[]> = {
  manage: [
    {
      id: 'track-rankings',
      mockup: 'position-map',
      lead: {
        en: 'We monitor',
        fr: 'Nous surveillons',
        es: 'Monitorizamos',
      },
      rest: {
        en: 'your rankings in local search results.',
        fr: 'vos positions dans les résultats de recherche locaux.',
        es: 'tus posiciones en los resultados de búsqueda locales.',
      },
      desc: {
        en: 'Our team checks your exact Google Maps positions street by street across your service area and tracks top local competitors.',
        fr: 'Notre équipe suit vos positions exactes sur Google Maps rue par rue dans votre zone d’intervention et surveille vos principaux concurrents locaux.',
        es: 'Nuestro equipo revisa tus posiciones exactas en Google Maps calle por calle en tu zona y sigue a tus principales competidores locales.',
      },
      richDetails: {
        heading: {
          en: 'Local Google Ranking Tracking',
          fr: 'Suivi des positions locales sur Google',
          es: 'Seguimiento de posiciones locales en Google',
        },
        intro: {
          en: 'Entrust our team with tracking your Google rankings for your strategic keywords. We analyze your visibility in every neighborhood and compare it against your main competitors to uncover growth opportunities.',
          fr: 'Confiez à notre équipe le suivi de vos positions sur Google pour vos mots-clés stratégiques. Nous analysons votre visibilité dans chaque quartier et la comparons à celle de vos principaux concurrents afin d’identifier les opportunités de croissance.',
          es: 'Confía a nuestro equipo el seguimiento de tus posiciones en Google para tus palabras clave estratégicas. Analizamos tu visibilidad en cada barrio y la comparamos con tus principales competidores para identificar oportunidades de crecimiento.',
        },
        subHeading: {
          en: 'Neighborhood-by-neighborhood local visibility analysis',
          fr: 'Analyse de votre visibilité locale, quartier par quartier',
          es: 'Análisis de tu visibilidad local, barrio por barrio',
        },
        subBody: {
          en: 'Using an interactive map, our team tracks your Google Maps rankings across different areas of your city. We pinpoint the neighborhoods where your business leads the results and those where competitors are still capturing potential customers.',
          fr: 'Grâce à une carte interactive, notre équipe surveille vos positions sur Google Maps dans différentes zones de votre ville. Nous identifions les quartiers où votre établissement domine les résultats et ceux où vos concurrents captent encore vos clients potentiels.',
          es: 'Mediante un mapa interactivo, nuestro equipo supervisa tus posiciones en Google Maps en distintas zonas de tu ciudad. Identificamos los barrios donde tu negocio domina los resultados y aquellos donde tus competidores aún captan a tus clientes potenciales.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: {
              en: 'Up to 20 local keywords',
              fr: 'Jusqu’à 20 mots-clés locaux',
              es: 'Hasta 20 palabras clave locales',
            },
            text: {
              en: 'tracked and analyzed.',
              fr: 'suivis et analysés.',
              es: 'monitorizadas y analizadas.',
            },
          },
          {
            bold: {
              en: 'Full ranking history',
              fr: 'Historique complet des positions',
              es: 'Historial completo de posiciones',
            },
            text: {
              en: 'to measure your progress.',
              fr: 'pour mesurer votre progression.',
              es: 'para medir tu progreso.',
            },
          },
          {
            bold: {
              en: 'Weekly updates',
              fr: 'Mises à jour hebdomadaires',
              es: 'Actualizaciones semanales',
            },
            text: {
              en: 'on your local performance.',
              fr: 'de vos performances locales.',
              es: 'de tu rendimiento local.',
            },
          },
          {
            bold: {
              en: 'More than 35 geographic zones',
              fr: 'Plus de 35 zones géographiques',
              es: 'Más de 35 zonas geográficas',
            },
            text: {
              en: 'analyzed across your city.',
              fr: 'analysées dans votre ville.',
              es: 'analizadas en tu ciudad.',
            },
          },
          {
            bold: {
              en: 'Competitive analysis',
              fr: 'Analyse concurrentielle',
              es: 'Análisis competitivo',
            },
            text: {
              en: 'to identify your strengths and opportunities.',
              fr: 'pour identifier vos avantages et vos opportunités.',
              es: 'para identificar tus ventajas y oportunidades.',
            },
          },
        ],
      },
    },
    {
      id: 'fix-issues',
      mockup: 'issues',
      lead: {
        en: 'We detect and fix',
        fr: 'Nous détectons et corrigeons',
        es: 'Detectamos y corregimos',
      },
      rest: {
        en: 'issues holding back your visibility.',
        fr: 'les problèmes qui freinent votre visibilité.',
        es: 'los problemas que frenan tu visibilidad.',
      },
      desc: {
        en: 'We spot missing categories, incomplete hours, NAP mismatches, and technical blockers on your profile and resolve them for you.',
        fr: 'Nous repérons les catégories manquantes, horaires incomplets, incohérences de coordonnées et blocages techniques pour les corriger à votre place.',
        es: 'Detectamos categorías ausentes, horarios incompletos, incoherencias de datos y bloqueos técnicos para resolverlos por ti.',
      },
      richDetails: {
        heading: {
          en: '116-Factor Local SEO Audit & Fixes',
          fr: 'Audit SEO local sur 116 facteurs et corrections',
          es: 'Auditoría SEO local de 116 factores y correcciones',
        },
        intro: {
          en: 'Entrust our team with analyzing and fixing every weak point on your local presence. We audit your Google Business Profile, website, and local citations against the top-performing businesses in your area to remove everything slowing your rankings.',
          fr: 'Confiez à notre équipe l’analyse complète et la correction de chaque frein à votre visibilité locale. Nous auditons votre fiche Google Business Profile, votre site web et vos citations locales face aux leaders de votre zone pour éliminer tout ce qui pénalise votre classement.',
          es: 'Confía a nuestro equipo el análisis completo y la corrección de cada freno a tu visibilidad local. Auditamos tu Perfil de Empresa de Google, tu sitio web y tus citas locales frente a los líderes de tu zona para eliminar lo que penaliza tu posicionamiento.',
        },
        subHeading: {
          en: 'Prioritized diagnostic across 9 key categories',
          fr: 'Un diagnostic priorisé sur 9 catégories clés',
          es: 'Un diagnóstico priorizado en 9 categorías clave',
        },
        subBody: {
          en: 'We turn technical findings into clear, prioritized actions handled by our specialists: profile info, categories, services, attributes, hours, photos, reviews, posts, SERP, technical crawl, backlinks, and local citations.',
          fr: 'Nous transformons chaque point technique en actions claires et priorisées prises en charge par nos spécialistes : fiche Google, catégories, services, attributs, horaires, photos, avis, posts, SERP, crawl technique, backlinks et citations locales.',
          es: 'Transformamos cada hallazgo técnico en acciones claras y priorizadas ejecutadas por nuestros especialistas: perfil de Google, categorías, servicios, atributos, horarios, fotos, reseñas, publicaciones, SERP, rastreo técnico, backlinks y citas locales.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: {
              en: 'Complete 116-factor audit',
              fr: 'Audit complet sur 116 facteurs',
              es: 'Auditoría completa de 116 factores',
            },
            text: {
              en: 'covering 9 local SEO categories.',
              fr: 'répartis sur 9 catégories SEO locales.',
              es: 'distribuidos en 9 categorías de SEO local.',
            },
          },
          {
            bold: {
              en: 'Deep Google profile rebuild',
              fr: 'Optimisation complète de votre fiche Google',
              es: 'Optimización completa de tu ficha de Google',
            },
            text: {
              en: 'categories, services, products, attributes, hours, and Q&A.',
              fr: 'catégories, services, produits, attributs, horaires et questions-réponses.',
              es: 'categorías, servicios, productos, atributos, horarios y preguntas frecuentes.',
            },
          },
          {
            bold: {
              en: 'NAP & local citation consistency',
              fr: 'Cohérence NAP et citations locales',
              es: 'Consistencia NAP y citas locales',
            },
            text: {
              en: 'across directories to reinforce Google trust.',
              fr: 'corrigée sur vos annuaires pour renforcer la confiance de Google.',
              es: 'corregida en directorios para reforzar la confianza de Google.',
            },
          },
          {
            bold: {
              en: 'Technical & content blocker fixes',
              fr: 'Correction des blocages techniques et éditoriaux',
              es: 'Corrección de bloqueos técnicos y de contenido',
            },
            text: {
              en: 'flagged on your profile and website crawl.',
              fr: 'détectés sur votre fiche et lors du crawl de votre site.',
              es: 'detectados en tu perfil y en el rastreo de tu sitio web.',
            },
          },
          {
            bold: {
              en: 'Benchmark vs. local leaders',
              fr: 'Comparaison face aux leaders locaux',
              es: 'Comparativa frente a los líderes locales',
            },
            text: {
              en: 'to prioritize the fixes with the highest impact first.',
              fr: 'pour traiter en priorité les actions à plus fort impact.',
              es: 'para priorizar primero las acciones de mayor impacto.',
            },
          },
        ],
      },
    },
    {
      id: 'protect-presence',
      mockup: 'protection',
      lead: {
        en: 'We protect',
        fr: 'Nous protégeons',
        es: 'Protegemos',
      },
      rest: {
        en: 'your reputation and online presence.',
        fr: 'votre réputation et votre présence en ligne.',
        es: 'tu reputación y tu presencia online.',
      },
      desc: {
        en: 'We watch for unauthorized edits, duplicate listings, or suspicious changes on your Google Business Profile and intervene quickly.',
        fr: 'Nous veillons en continu sur les modifications non autorisées, fiches en double ou changements suspects sur votre profil Google et intervenons rapidement.',
        es: 'Vigilamos ediciones no autorizadas, fichas duplicadas o cambios sospechosos en tu Perfil de Empresa de Google e intervenimos rápido.',
      },
      richDetails: {
        heading: {
          en: 'Continuous Profile Protection & Competitor Alerts',
          fr: 'Protection continue de votre fiche et veille concurrentielle',
          es: 'Protección continua de tu perfil y alertas de competencia',
        },
        intro: {
          en: 'Entrust our team with safeguarding your Google Business Profile and brand reputation. We monitor suspicious edits, duplicate listings, sensitive reviews, and competitor moves so your visibility stays secure.',
          fr: 'Confiez à notre équipe la protection de votre fiche Google et de votre e-réputation. Nous surveillons les modifications non souhaitées, les doublons, les avis sensibles et l’activité de vos concurrents afin de sécuriser durablement votre présence locale.',
          es: 'Confía a nuestro equipo la protección de tu perfil de Google y tu reputación online. Supervisamos ediciones no deseadas, duplicados, reseñas delicadas y movimientos de la competencia para proteger tu visibilidad local.',
        },
        subHeading: {
          en: 'Rapid response when something changes',
          fr: 'Une intervention rapide au moindre changement',
          es: 'Respuesta rápida ante cualquier cambio',
        },
        subBody: {
          en: 'Whenever hours, categories, phone numbers, or ratings shift unexpectedly—or a review breaks Google policies—our specialists step in to restore accuracy and defend your brand.',
          fr: 'Dès qu’un horaire, une catégorie, un numéro ou une note évolue de façon anormale — ou qu’un avis enfreint les règles de Google — nos spécialistes interviennent pour rétablir des informations exactes et défendre votre image.',
          es: 'Cada vez que un horario, categoría, teléfono o valoración cambia de forma inesperada — o una reseña incumple las normas de Google — nuestros especialistas actúan para restaurar datos exactos y defender tu marca.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: {
              en: 'Profile edit monitoring',
              fr: 'Surveillance des modifications de fiche',
              es: 'Monitoreo de cambios en el perfil',
            },
            text: {
              en: 'to catch unauthorized hours, name, or category changes.',
              fr: 'pour détecter toute altération d’horaires, de nom ou de catégorie.',
              es: 'para detectar alteraciones en horarios, nombre o categorías.',
            },
          },
          {
            bold: {
              en: 'Competitor shift alerts',
              fr: 'Alertes sur l’activité concurrente',
              es: 'Alertas sobre movimientos de la competencia',
            },
            text: {
              en: 'tracking review spikes, new photos, category changes, and rank moves.',
              fr: 'hausses d’avis, nouvelles photos, catégories et variations de position.',
              es: 'picos de reseñas, nuevas fotos, cambios de categoría y posiciones.',
            },
          },
          {
            bold: {
              en: 'Negative review handling',
              fr: 'Gestion des avis négatifs',
              es: 'Gestión de reseñas negativas',
            },
            text: {
              en: 'with measured, professional, brand-safe replies.',
              fr: 'avec des réponses posées, professionnelles et rassurantes.',
              es: 'con respuestas serenas, profesionales y alineadas con tu marca.',
            },
          },
          {
            bold: {
              en: 'Policy violation disputes',
              fr: 'Signalement et contestation d’avis abusifs',
              es: 'Reporte y disputa de reseñas abusivas',
            },
            text: {
              en: 'for fake or abusive feedback violating Google guidelines.',
              fr: 'pour les avis faux ou contraires aux règles de Google.',
              es: 'para reseñas falsas o que incumplen las políticas de Google.',
            },
          },
          {
            bold: {
              en: 'Duplicate listing checks',
              fr: 'Contrôle des fiches en double',
              es: 'Control de fichas duplicadas',
            },
            text: {
              en: 'to avoid confusing customers or splitting local authority.',
              fr: 'afin d’éviter de disperser vos avis et votre autorité locale.',
              es: 'para evitar dividir tus reseñas y tu autoridad local.',
            },
          },
          {
            bold: {
              en: 'Instant WhatsApp alerts',
              fr: 'Alertes WhatsApp instantanées',
              es: 'Alertas instantáneas por WhatsApp',
            },
            text: {
              en: 'notifying you immediately on sensitive reviews or profile changes.',
              fr: 'pour vous prévenir aussitôt en cas d’avis sensible ou de modification.',
              es: 'para avisarte al instante ante reseñas delicadas o cambios.',
            },
          },
        ],
      },
    },
    {
      id: 'gbp-creation-directories',
      mockup: 'directories',
      lead: {
        en: 'We create',
        fr: 'Nous créons',
        es: 'Creamos',
      },
      rest: {
        en: 'your Google Business Profile and register your business in local directories.',
        fr: 'votre fiche Google et inscrivons votre entreprise dans les annuaires locaux.',
        es: 'tu perfil de Google y registramos tu negocio en directorios locales.',
      },
      desc: {
        en: 'We launch or complete your Google Business Profile from day one and submit your business to 10 local directories at launch, then +2 new directories every week.',
        fr: 'Nous créons ou complétons votre fiche Google dès le premier jour et inscrivons votre entreprise sur 10 annuaires locaux au lancement, puis +2 nouveaux annuaires chaque semaine.',
        es: 'Creamos o completamos tu Perfil de Empresa de Google desde el primer día y damos de alta tu negocio en 10 directorios al inicio y +2 cada semana.',
      },
      richDetails: {
        heading: {
          en: 'Google Business Profile Launch & Directory Syndication',
          fr: 'Création de fiche Google et soumission aux annuaires locaux',
          es: 'Creación de ficha de Google y alta en directorios locales',
        },
        intro: {
          en: 'Starting from scratch or missing key local listings? Our team sets up your Google Business Profile properly and progressively registers your business across trusted local directories to build strong geographic authority.',
          fr: 'Vous démarrez de zéro ou manquez de présence sur les annuaires ? Notre équipe crée et configure votre fiche Google sur de bonnes bases, puis inscrit progressivement votre entreprise dans des annuaires locaux fiables pour renforcer votre autorité géographique.',
          es: '¿Empiezas desde cero o te faltan citas locales? Nuestro equipo crea y configura tu ficha de Google correctamente y registra tu negocio de forma progresiva en directorios locales de confianza.',
        },
        subHeading: {
          en: 'A strong, consistent local footprint from week one',
          fr: 'Une présence locale cohérente et durable dès la première semaine',
          es: 'Una presencia local sólida y coherente desde la primera semana',
        },
        subBody: {
          en: 'Google trusts businesses whose name, address, phone number, hours, and website match identically across the web. Steady directory submissions strengthen your credibility on both Google Maps and AI search engines.',
          fr: 'Google accorde davantage de confiance aux entreprises dont le nom, l’adresse, le téléphone, les horaires et le site web sont identiques partout. Ces inscriptions progressives consolident votre visibilité sur Google Maps comme dans les réponses IA.',
          es: 'Google confía más en negocios cuyo nombre, dirección, teléfono, horarios y web coinciden en toda la red. Las altas progresivas refuerzan tu visibilidad tanto en Google Maps como en motores de IA.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: {
              en: 'Google Business Profile creation',
              fr: 'Création complète de votre fiche Google',
              es: 'Creación completa de tu ficha de Google',
            },
            text: {
              en: 'initial setup, service areas, hours, and verification guidance.',
              fr: 'paramétrage initial, zones d’intervention, horaires et accompagnement à la validation.',
              es: 'configuración inicial, zonas de servicio, horarios y apoyo en la verificación.',
            },
          },
          {
            bold: {
              en: '10 directories at launch',
              fr: '10 annuaires inclus au démarrage',
              es: '10 directorios incluidos al inicio',
            },
            text: {
              en: 'submitted with accurate, uniform contact details.',
              fr: 'soumis avec des coordonnées exactes et uniformes.',
              es: 'registrados con datos de contacto exactos y uniformes.',
            },
          },
          {
            bold: {
              en: '+2 new directories every week',
              fr: '+2 nouveaux annuaires chaque semaine',
              es: '+2 nuevos directorios cada semana',
            },
            text: {
              en: 'building local citations steadily and naturally.',
              fr: 'pour développer vos citations locales de façon régulière et naturelle.',
              es: 'para reforzar tus citas locales de forma constante y natural.',
            },
          },
          {
            bold: {
              en: 'Unified NAP consistency',
              fr: 'Cohérence stricte de vos coordonnées (NAP)',
              es: 'Consistencia estricta de tus datos (NAP)',
            },
            text: {
              en: 'identical name, address, phone, and website across every listing.',
              fr: 'nom, adresse, téléphone et site web alignés sur chaque plateforme.',
              es: 'nombre, dirección, teléfono y web alineados en cada plataforma.',
            },
          },
          {
            bold: {
              en: 'Service-area business setup',
              fr: 'Configuration artisans & sans boutique',
              es: 'Configuración para servicios a domicilio',
            },
            text: {
              en: 'tailored for plumbers, electricians, and mobile local pros.',
              fr: 'adaptée aux artisans et professionnels mobiles sans local ouvert au public.',
              es: 'adaptada a profesionales móviles sin local abierto al público.',
            },
          },
        ],
      },
    },
    {
      id: 'schedule-posts-ai',
      mockup: 'posts-ai',
      lead: {
        en: 'We plan and publish',
        fr: 'Nous planifions et publions',
        es: 'Planificamos y publicamos',
      },
      rest: {
        en: 'your Google posts to strengthen your visibility and presence in AI answers.',
        fr: 'vos posts Google pour renforcer votre visibilité et votre présence dans les réponses des IA.',
        es: 'tus publicaciones de Google para reforzar tu visibilidad y presencia en las respuestas de IA.',
      },
      desc: {
        en: 'We write and publish regular updates, offers, and local FAQs structured to boost citations across ChatGPT, Claude, Perplexity, and Gemini.',
        fr: 'Nous rédigeons et publions régulièrement vos actualités, offres et FAQ locales structurées pour renforcer vos citations sur ChatGPT, Claude, Perplexity et Gemini.',
        es: 'Redactamos y publicamos actualizaciones, ofertas y preguntas frecuentes locales estructuradas para impulsar tus menciones en ChatGPT, Claude, Perplexity y Gemini.',
      },
      richDetails: {
        heading: {
          en: 'Google Posts & AI Search Visibility',
          fr: 'Publications Google et visibilité dans les réponses IA',
          es: 'Publicaciones de Google y visibilidad en respuestas de IA',
        },
        intro: {
          en: 'Entrust our team with keeping your profile active every week. We craft posts aligned with your brand tone and check how ChatGPT, Claude, Perplexity, and Gemini recommend your business on local queries.',
          fr: 'Confiez à notre équipe l’animation régulière de votre fiche Google. Nous créons des publications fidèles à votre image et vérifions la manière dont ChatGPT, Claude, Perplexity et Gemini recommandent votre entreprise.',
          es: 'Confía a nuestro equipo la actividad semanal de tu perfil de Google. Creamos publicaciones acordes a tu tono de marca y verificamos cómo ChatGPT, Claude, Perplexity y Gemini recomiendan tu negocio.',
        },
        subHeading: {
          en: 'Consistent freshness signals for Google & AI assistants',
          fr: 'Des signaux d’activité réguliers pour Google et les assistants IA',
          es: 'Señales constantes de actividad para Google y los asistentes de IA',
        },
        subBody: {
          en: 'By combining scheduled Google Posts, clean visuals, local FAQs, and steady updates, we strengthen both your map rankings and the clarity of information AI engines cite about your services.',
          fr: 'En combinant des Google Posts programmés, des visuels soignés, des FAQ locales et des mises à jour régulières, nous renforçons à la fois votre position sur la carte et la qualité des informations reprises par les IA.',
          es: 'Al combinar publicaciones programadas en Google, imágenes cuidadas, preguntas frecuentes locales y actualizaciones constantes, reforzamos tu posición en el mapa y las citas de tu marca en motores de IA.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: {
              en: 'Weekly Google Posts',
              fr: 'Google Posts hebdomadaires',
              es: 'Publicaciones semanales en Google',
            },
            text: {
              en: 'written in your brand tone with tailored text and visuals.',
              fr: 'rédigés dans votre ton éditorial avec textes et visuels adaptés.',
              es: 'redactadas en el tono de tu marca con texto e imágenes.',
            },
          },
          {
            bold: {
              en: 'Advance scheduling',
              fr: 'Planification à l’avance',
              es: 'Programación anticipada',
            },
            text: {
              en: 'up to 50 Google Posts queued seamlessly in your calendar.',
              fr: 'jusqu’à 50 Google Posts programmés dans votre calendrier.',
              es: 'hasta 50 publicaciones de Google organizadas en tu calendario.',
            },
          },
          {
            bold: {
              en: '4 AI engines tracked',
              fr: 'Suivi sur 4 moteurs IA',
              es: 'Seguimiento en 4 motores de IA',
            },
            text: {
              en: 'monitoring mentions across ChatGPT, Claude, Perplexity, and Gemini.',
              fr: 'vérification de vos citations sur ChatGPT, Claude, Perplexity et Gemini.',
              es: 'control de menciones en ChatGPT, Claude, Perplexity y Gemini.',
            },
          },
          {
            bold: {
              en: 'Cross-channel social planner',
              fr: 'Relais sur vos réseaux et votre blog',
              es: 'Planificador multicanal',
            },
            text: {
              en: 'repurposing key updates for Facebook, Instagram, and blog articles.',
              fr: 'déclinaison de vos actualités sur Facebook, Instagram et votre blog.',
              es: 'adaptación de contenidos para Facebook, Instagram y tu blog.',
            },
          },
          {
            bold: {
              en: 'Local freshness signals',
              fr: 'Signaux réguliers de fraîcheur locale',
              es: 'Señales constantes de actualidad local',
            },
            text: {
              en: 'showing Google and customers that your business is active.',
              fr: 'démontrant à Google et à vos clients une activité continue.',
              es: 'que muestran a Google y a tus clientes un negocio activo.',
            },
          },
        ],
      },
    },
    {
      id: 'automate-reviews',
      mockup: 'reviews',
      lead: {
        en: 'We automate and handle',
        fr: 'Nous automatisons et prenons en charge',
        es: 'Automatizamos y gestionamos',
      },
      rest: {
        en: 'your Google review management.',
        fr: 'la gestion de vos avis Google.',
        es: 'tus reseñas de Google.',
      },
      desc: {
        en: 'We set up review requests via SMS, WhatsApp, or QR code and take care of replying warmly to every new customer review.',
        fr: 'Nous mettons en place les demandes d’avis par SMS, WhatsApp ou QR code et assurons des réponses soignées à chaque nouvel avis client.',
        es: 'Configuramos solicitudes de reseña por SMS, WhatsApp o código QR y nos encargamos de responder con cercanía a cada nueva reseña.',
      },
      richDetails: {
        heading: {
          en: 'Automated Google Review Growth & Replies',
          fr: 'Collecte et gestion automatisée de vos avis Google',
          es: 'Captación y gestión automatizada de reseñas de Google',
        },
        intro: {
          en: 'Entrust our team with growing your 5-star reputation without chasing customers manually. We set up effortless review invites, smart follow-ups, and personalized replies so every job builds lasting trust.',
          fr: 'Confiez à notre équipe le développement de vos avis 5 étoiles sans relancer vos clients à la main. Nous automatisons vos invitations, vos rappels et vos réponses personnalisées pour transformer chaque client satisfait en preuve de confiance.',
          es: 'Confía a nuestro equipo el crecimiento de tus reseñas de 5 estrellas sin perseguir clientes manualmente. Automatizamos invitaciones, recordatorios y respuestas personalizadas para que cada trabajo genere confianza.',
        },
        subHeading: {
          en: 'From happy customer to fresh 5-star review',
          fr: 'Du client satisfait à l’avis 5 étoiles publié',
          es: 'De cliente satisfecho a nueva reseña de 5 estrellas',
        },
        subBody: {
          en: 'We combine SMS, WhatsApp, email, and custom printable QR review cards with gentle day 3, 5, and 7 reminders that stop automatically as soon as the review is posted.',
          fr: 'Nous associons SMS, WhatsApp, e-mail et cartes QR personnalisées à votre image avec des relances douces à J+3, J+5 et J+7 qui s’arrêtent automatiquement dès que l’avis est publié.',
          es: 'Combinamos SMS, WhatsApp, correo electrónico y tarjetas QR personalizadas con recordatorios amables los días 3, 5 y 7 que se detienen automáticamente al publicarse la reseña.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: {
              en: 'Multi-channel review requests',
              fr: 'Demandes d’avis multicanaux',
              es: 'Solicitudes de reseña multicanal',
            },
            text: {
              en: 'via SMS, WhatsApp, email, and branded printable QR cards.',
              fr: 'par SMS, WhatsApp, e-mail et cartes QR personnalisées imprimables.',
              es: 'por SMS, WhatsApp, correo y tarjetas QR personalizadas.',
            },
          },
          {
            bold: {
              en: 'Smart automatic reminders',
              fr: 'Relances intelligentes automatiques',
              es: 'Recordatorios automáticos inteligentes',
            },
            text: {
              en: 'stopping immediately once a customer leaves feedback.',
              fr: 'qui s’interrompent dès que le client a publié son avis.',
              es: 'que se detienen al instante cuando el cliente publica su reseña.',
            },
          },
          {
            bold: {
              en: 'Personalized AI-assisted replies',
              fr: 'Réponses personnalisées au ton naturel',
              es: 'Respuestas personalizadas y naturales',
            },
            text: {
              en: 'published consistently in your brand voice on every review.',
              fr: 'rédigées dans votre ton de marque pour chaque nouvel avis.',
              es: 'redactadas con el tono de tu marca en cada nueva reseña.',
            },
          },
          {
            bold: {
              en: 'Past-customer reactivation',
              fr: 'Campagnes auprès de vos anciens clients',
              es: 'Reactivación de clientes anteriores',
            },
            text: {
              en: 'in steady daily batches to grow reviews safely.',
              fr: 'par lots quotidiens progressifs pour développer vos avis naturellement.',
              es: 'en lotes diarios constantes para sumar reseñas de forma natural.',
            },
          },
          {
            bold: {
              en: 'Social posts & website widgets',
              fr: 'Valorisation sur vos réseaux et votre site',
              es: 'Publicaciones sociales y widgets web',
            },
            text: {
              en: 'turning top 5-star reviews into ready-to-share visuals.',
              fr: 'transformant vos meilleurs avis en visuels prêts à partager.',
              es: 'convirtiendo tus mejores reseñas en piezas listas para compartir.',
            },
          },
        ],
      },
    },
    {
      id: 'seo-reports',
      mockup: 'reports',
      lead: {
        en: 'We create and deliver',
        fr: 'Nous créons et vous fournissons',
        es: 'Creamos y te entregamos',
      },
      rest: {
        en: 'detailed reports on your local SEO performance.',
        fr: 'des rapports détaillés sur les performances de votre SEO local.',
        es: 'informes detallados sobre el rendimiento de tu SEO local.',
      },
      desc: {
        en: 'You receive clear reports combining map rankings, review growth, calls, direction requests, and every action completed by our team.',
        fr: 'Vous recevez des rapports clairs regroupant vos positions sur la carte, la progression des avis, les appels, les itinéraires et toutes nos actions réalisées.',
        es: 'Recibes informes claros con tus posiciones en el mapa, evolución de reseñas, llamadas, rutas y todas las acciones completadas por nuestro equipo.',
      },
      richDetails: {
        heading: {
          en: 'Clear Local SEO Reports & Activity Logs',
          fr: 'Rapports SEO locaux détaillés et suivi des actions',
          es: 'Informes detallados de SEO local y registro de acciones',
        },
        intro: {
          en: 'Always know what is improving and what our team has completed. We deliver transparent weekly logs and clear monthly reports combining rankings, reviews, AI citations, and customer engagement.',
          fr: 'Gardez une vision limpide de vos progrès et de chaque action menée par notre équipe. Nous vous transmettons des journaux hebdomadaires transparents et des rapports mensuels clairs regroupant positions, avis, citations IA et engagement client.',
          es: 'Conoce en todo momento qué mejora y qué ha completado nuestro equipo. Te entregamos registros semanales transparentes e informes mensuales claros con posiciones, reseñas, citas en IA e interacciones.',
        },
        subHeading: {
          en: 'Built to understand results at a glance',
          fr: 'Conçus pour comprendre vos résultats en un coup d’œil',
          es: 'Diseñados para entender tus resultados de un vistazo',
        },
        subBody: {
          en: 'No confusing jargon or raw spreadsheets—just clear visual comparisons, trend curves, and prioritized next steps ready to share with partners or clients.',
          fr: 'Aucun jargon complexe ni tableau indigeste : des graphiques lisibles, des courbes de progression et vos prochaines priorités, prêts à être consultés ou partagés.',
          es: 'Sin jerga técnica ni hojas complejas: gráficos claros, curvas de tendencia y próximos pasos priorizados, listos para consultar o compartir.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: {
              en: 'Weekly activity logs',
              fr: 'Journaux d’activité hebdomadaires',
              es: 'Registros de actividad semanales',
            },
            text: {
              en: 'detailing every optimization, post, and fix completed.',
              fr: 'détaillant chaque optimisation, post et correction réalisés.',
              es: 'con cada optimización, publicación y mejora ejecutada.',
            },
          },
          {
            bold: {
              en: 'Monthly performance reports',
              fr: 'Rapports mensuels complets',
              es: 'Informes mensuales completos',
            },
            text: {
              en: 'tracking map visibility, calls, directions, and review velocity.',
              fr: 'suivant visibilité carte, appels, itinéraires et évolution des avis.',
              es: 'con visibilidad en mapa, llamadas, rutas y ritmo de reseñas.',
            },
          },
          {
            bold: {
              en: '116-factor audit progress',
              fr: 'Suivi du score d’audit (116 facteurs)',
              es: 'Evolución de la auditoría (116 factores)',
            },
            text: {
              en: 'showing completed fixes across all 9 local SEO categories.',
              fr: 'visualisant les améliorations validées sur les 9 catégories.',
              es: 'mostrando las mejoras logradas en las 9 categorías.',
            },
          },
          {
            bold: {
              en: 'AI & competitor snapshots',
              fr: 'Synthèses IA et concurrents',
              es: 'Resúmenes de IA y competencia',
            },
            text: {
              en: 'highlighting brand mentions and local ranking shifts.',
              fr: 'mettant en lumière vos citations IA et l’écart concurrentiel.',
              es: 'destacando tus menciones en IA y cambios frente a rivales.',
            },
          },
          {
            bold: {
              en: 'White-label ready sharing',
              fr: 'Rapports prêts à partager',
              es: 'Informes listos para compartir',
            },
            text: {
              en: 'clean client-ready summaries delivered by Email or WhatsApp.',
              fr: 'synthèses soignées envoyées par e-mail ou WhatsApp.',
              es: 'resúmenes profesionales enviados por correo o WhatsApp.',
            },
          },
        ],
      },
    },
    {
      id: 'ai-seo-agent-whatsapp',
      mockup: 'ai-agent',
      lead: {
        en: 'We steer',
        fr: 'Nous pilotons',
        es: 'Guiamos',
      },
      rest: {
        en: 'your strategy with a local SEO AI Agent and real-time WhatsApp alerts.',
        fr: 'votre stratégie avec un Agent IA SEO local et des alertes WhatsApp.',
        es: 'tu estrategia con un Agente IA de SEO local y alertas por WhatsApp.',
      },
      desc: {
        en: 'Your dedicated AI SEO & Marketing Assistant cross-references rankings, audits, reviews, and competitors to guide exact next actions, paired with instant WhatsApp updates.',
        fr: 'Notre Agent IA SEO & marketing croise vos positions, votre audit, vos avis et vos concurrents pour cibler chaque action prioritaire, avec suivi instantané sur WhatsApp.',
        es: 'Nuestro Agente IA de SEO y marketing cruza rankings, auditoría, reseñas y competencia para priorizar cada acción junto a alertas por WhatsApp.',
      },
      richDetails: {
        heading: {
          en: 'AI Local SEO Agent & WhatsApp Updates',
          fr: 'Agent IA SEO local et alertes WhatsApp en temps réel',
          es: 'Agente IA de SEO local y alertas en tiempo real por WhatsApp',
        },
        intro: {
          en: 'No more guessing what to do next or logging into five dashboards every week. Our AI SEO & Marketing Assistant reads your real ranking, audit, review, and competitor data alongside our team to prioritize the highest-impact steps.',
          fr: 'Fini de deviner quelle action lancer ensuite ou de vérifier cinq tableaux de bord chaque semaine. Notre Agent IA SEO & marketing analyse en permanence vos positions, votre audit, vos avis et vos concurrents aux côtés de notre équipe pour guider chaque priorité.',
          es: 'Deja de adivinar qué acción tocar después o de revisar varios paneles cada semana. Nuestro Agente IA cruza tus datos reales de ranking, auditoría, reseñas y competencia junto a nuestro equipo.',
        },
        subHeading: {
          en: 'Clear guidance delivered right where you read messages',
          fr: 'Des réponses claires et des alertes directement sur WhatsApp',
          es: 'Orientación clara y alertas donde ya lees tus mensajes',
        },
        subBody: {
          en: 'Whether you want to check a keyword shift, review your latest 5-star feedback, or receive your weekly summary without opening a laptop, everything arrives clearly by Email or WhatsApp.',
          fr: 'Pour vérifier une progression de mot-clé, être informé d’un nouvel avis 5 étoiles ou recevoir votre bilan hebdomadaire sans ouvrir d’ordinateur, tout vous parvient simplement par e-mail ou WhatsApp.',
          es: 'Para comprobar un cambio de posición, enterarte de una nueva reseña de 5 estrellas o leer tu resumen semanal sin abrir el ordenador, todo llega por correo o WhatsApp.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: {
              en: 'Dedicated AI SEO Agent',
              fr: 'Agent IA SEO local inclus',
              es: 'Agente IA de SEO local incluido',
            },
            text: {
              en: '100 to 500 messages/month depending on your plan.',
              fr: 'de 100 à 500 messages/mois selon votre forfait.',
              es: 'de 100 a 500 mensajes al mes según tu plan.',
            },
          },
          {
            bold: {
              en: 'Data-backed action plans',
              fr: 'Plans d’action basés sur vos données',
              es: 'Planes de acción basados en datos reales',
            },
            text: {
              en: 'cross-referencing geo-grid rankings, 116-factor audit, and reviews.',
              fr: 'croisant grille Maps, audit 116 facteurs, avis et concurrents.',
              es: 'cruzando mapa de posiciones, auditoría de 116 factores y reseñas.',
            },
          },
          {
            bold: {
              en: 'Instant new-review alerts',
              fr: 'Notifications immédiates des nouveaux avis',
              es: 'Notificaciones inmediatas de nuevas reseñas',
            },
            text: {
              en: 'so you celebrate 5-star praise and handle sensitive comments fast.',
              fr: 'pour célébrer vos avis positifs et réagir vite en cas d’avis délicat.',
              es: 'para celebrar reseñas positivas y atender rápido las delicadas.',
            },
          },
          {
            bold: {
              en: 'Weekly WhatsApp & Email digest',
              fr: 'Rapport hebdomadaire par WhatsApp et e-mail',
              es: 'Informe semanal por WhatsApp y correo',
            },
            text: {
              en: 'concise summary of views, actions taken, and ranking progress.',
              fr: 'synthèse lisible de vos vues, actions menées et positions.',
              es: 'resumen claro de visitas, acciones realizadas y posiciones.',
            },
          },
          {
            bold: {
              en: '24/7 profile watch notifications',
              fr: 'Alertes de protection 24/7',
              es: 'Alertas de protección 24/7',
            },
            text: {
              en: 'warning you right away if Google suggests unwanted profile edits.',
              fr: 'vous prévenant aussitôt si Google propose une modification indésirable.',
              es: 'avisándote al instante si Google sugiere cambios no deseados.',
            },
          },
        ],
      },
    },
  ],
  optimize: [
    {
      id: 'opt-categories',
      mockup: 'issues',
      lead: {
        en: 'We optimize',
        fr: 'Nous optimisons',
        es: 'Optimizamos',
      },
      rest: {
        en: 'your categories, services, and attributes.',
        fr: 'vos catégories, services et attributs.',
        es: 'tus categorías, servicios y atributos.',
      },
      desc: {
        en: 'We align primary and secondary categories, service descriptions, and local keywords with how customers actually search nearby.',
        fr: 'Nous alignons vos catégories principales et secondaires, descriptions de services et mots-clés locaux sur les vraies recherches de vos clients.',
        es: 'Alineamos tus categorías principales y secundarias, descripciones de servicios y palabras clave locales con las búsquedas reales.',
      },
      richDetails: {
        heading: {
          en: 'Complete Google Business Profile Optimization',
          fr: 'Optimisation approfondie de votre fiche Google',
          es: 'Optimización profunda de tu Perfil de Empresa de Google',
        },
        intro: {
          en: 'Our team restructures every ranking field on your profile so both Google and nearby customers immediately understand what you do and where you serve.',
          fr: 'Notre équipe restructure chaque élément stratégique de votre fiche afin que Google et les clients locaux comprennent immédiatement vos prestations et votre zone d’intervention.',
          es: 'Nuestro equipo reestructura cada campo clave de tu perfil para que tanto Google como los clientes cercanos entiendan al instante tus servicios y tu zona.',
        },
        subHeading: {
          en: 'Built around real local search intent',
          fr: 'Aligné sur les recherches réelles de vos clients',
          es: 'Alineado con la intención real de búsqueda local',
        },
        subBody: {
          en: 'We match your primary and secondary categories, service catalog, practical attributes, description, hours, and Q&A directly with high-converting local searches.',
          fr: 'Nous alignons vos catégories principale et secondaires, votre catalogue de services, vos attributs pratiques, votre description, vos horaires et votre rubrique Q&A sur les requêtes locales qui convertissent.',
          es: 'Ajustamos tus categorías principal y secundarias, lista de servicios, atributos útiles, descripción, horarios y preguntas frecuentes a las búsquedas locales con mayor intención.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: { en: 'Primary & secondary categories', fr: 'Catégories principale et secondaires', es: 'Categorías principal y secundarias' },
            text: { en: 'selected to match top local competitors.', fr: 'choisies pour capter un maximum de requêtes pertinentes.', es: 'elegidas para igualar y superar a los líderes locales.' },
          },
          {
            bold: { en: 'Services & products catalog', fr: 'Catalogue de services et produits', es: 'Catálogo de servicios y productos' },
            text: { en: 'clearly structured with local descriptions.', fr: 'structuré avec des descriptions claires et locales.', es: 'estructurado con descripciones claras y locales.' },
          },
          {
            bold: { en: 'Attributes, hours & Q&A', fr: 'Attributs, horaires et Q&A', es: 'Atributos, horarios y preguntas frecuentes' },
            text: { en: 'kept accurate and helpful for every visitor.', fr: 'tenus à jour pour lever chaque frein avant l’appel.', es: 'actualizados para resolver dudas antes de llamar.' },
          },
          {
            bold: { en: 'Local photo quality scoring', fr: 'Analyse de la qualité de vos photos', es: 'Evaluación de calidad fotográfica' },
            text: { en: 'comparing owner vs. customer uploads.', fr: 'comparant vos visuels à ceux publiés par les clients.', es: 'comparando tus fotos con las subidas por clientes.' },
          },
        ],
      },
    },
    {
      id: 'opt-geo-grid',
      mockup: 'position-map',
      lead: {
        en: 'We target',
        fr: 'Nous ciblons',
        es: 'Priorizamos',
      },
      rest: {
        en: 'the highest-impact neighborhood zones.',
        fr: 'les zones géographiques à plus fort potentiel.',
        es: 'las zonas geográficas de mayor impacto.',
      },
      desc: {
        en: 'We focus improvements on the exact neighborhoods where moving into the Top 3 drives the most calls and bookings.',
        fr: 'Nous concentrons nos actions sur les quartiers précis où entrer dans le Top 3 génère le plus d’appels et de rendez-vous.',
        es: 'Centramos nuestras mejoras en los barrios exactos donde entrar en el Top 3 genera más llamadas y reservas.',
      },
      richDetails: {
        heading: {
          en: 'Neighborhood-Level Ranking Priorities',
          fr: 'Priorisation des quartiers à fort potentiel',
          es: 'Priorización de barrios con mayor potencial',
        },
        intro: {
          en: 'Rather than guessing where to act next, we use your interactive geo-grid data to pinpoint neighborhoods just outside the Top 3 where targeted updates deliver the fastest gains.',
          fr: 'Au lieu d’agir au hasard, nous exploitons votre carte de classement interactive pour repérer les quartiers proches du Top 3 où des actions ciblées génèrent les gains les plus rapides.',
          es: 'En lugar de improvisar, usamos tu mapa interactivo de posiciones para detectar los barrios cercanos al Top 3 donde las mejoras generan resultados más rápidos.',
        },
        subHeading: {
          en: 'Focus effort where calls actually come from',
          fr: 'Concentrez les efforts là où se trouvent vos futurs clients',
          es: 'Enfoca el esfuerzo donde están tus clientes',
        },
        subBody: {
          en: 'We cross-check keyword difficulty, competitor density, and your current visibility across 35+ geographic points to guide every weekly optimization cycle.',
          fr: 'Nous croisons concurrence locale, mots-clés stratégiques et visibilité actuelle sur plus de 35 points géographiques pour guider chaque cycle hebdomadaire.',
          es: 'Cruzamos dificultad, densidad de competencia y visibilidad actual en más de 35 puntos geográficos para guiar cada ciclo semanal.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: { en: 'Zone opportunity mapping', fr: 'Cartographie des zones prioritaires', es: 'Mapa de zonas prioritarias' },
            text: { en: 'highlighting near-Top-3 neighborhoods first.', fr: 'isolant d’abord les secteurs proches du Top 3.', es: 'destacando primero los sectores cercanos al Top 3.' },
          },
          {
            bold: { en: 'Competitor gap breakdown', fr: 'Analyse des écarts concurrentiels', es: 'Análisis de brecha competitiva' },
            text: { en: 'comparing reviews, categories, and profile activity.', fr: 'avis, catégories et activité comparés aux leaders.', es: 'reseñas, categorías y actividad frente a líderes.' },
          },
          {
            bold: { en: 'Weekly action adjustments', fr: 'Ajustements hebdomadaires ciblés', es: 'Ajustes semanales dirigidos' },
            text: { en: 'adapting posts and optimizations to movement on the map.', fr: 'adaptant posts et optimisations à l’évolution de la carte.', es: 'adaptando publicaciones y mejoras según el mapa.' },
          },
          {
            bold: { en: 'Progress verification', fr: 'Vérification mesurable des progrès', es: 'Verificación medible del progreso' },
            text: { en: 'through clear weekly grid snapshots.', fr: 'grâce à l’historique clair de vos relevés de grille.', es: 'mediante el historial claro de tus capturas semanales.' },
          },
        ],
      },
    },
    {
      id: 'opt-ai-answers',
      mockup: 'posts-ai',
      lead: {
        en: 'We structure',
        fr: 'Nous structurons',
        es: 'Estructuramos',
      },
      rest: {
        en: 'your FAQs and local signals for AI search assistants.',
        fr: 'vos FAQ et signaux locaux pour les assistants IA.',
        es: 'tus preguntas frecuentes y señales locales para IA.',
      },
      desc: {
        en: 'We keep service details, pricing cues, and local proof consistent so AI assistants recommend your business with confidence.',
        fr: 'Nous gardons vos informations de services, zones et preuves locales cohérentes afin que les assistants IA recommandent votre entreprise.',
        es: 'Mantenemos tus servicios, zonas y pruebas locales coherentes para que los asistentes de IA recomienden tu negocio con confianza.',
      },
      richDetails: {
        heading: {
          en: 'AI Search Readiness (GEO & AEO)',
          fr: 'Préparation aux moteurs et assistants IA (GEO & AEO)',
          es: 'Preparación para buscadores y asistentes de IA (GEO y AEO)',
        },
        intro: {
          en: 'More customers now ask ChatGPT, Claude, Perplexity, and Gemini who to hire locally. We strengthen the clarity and consistency of your online footprint so AI answers cite your business confidently.',
          fr: 'De plus en plus de clients demandent directement à ChatGPT, Claude, Perplexity et Gemini quel professionnel contacter. Nous structurons vos informations locales afin que ces moteurs vous recommandent avec confiance.',
          es: 'Cada vez más clientes preguntan a ChatGPT, Claude, Perplexity y Gemini a quién contratar localmente. Reforzamos tus señales digitales para que estos motores te recomienden con confianza.',
        },
        subHeading: {
          en: 'Consistent facts across your profile, website & citations',
          fr: 'Des informations cohérentes entre fiche, site et annuaires',
          es: 'Datos coherentes entre tu perfil, web y directorios',
        },
        subBody: {
          en: 'AI assistants trust businesses whose services, service areas, hours, reviews, and local FAQs align seamlessly across the web.',
          fr: 'Les assistants IA privilégient les entreprises dont les services, zones d’intervention, horaires, avis et FAQ locales sont parfaitement cohérents partout sur le web.',
          es: 'Los asistentes de IA confían en negocios cuyos servicios, zonas, horarios, reseñas y preguntas frecuentes coinciden con claridad en toda la web.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: { en: 'Structured local FAQs', fr: 'FAQ locales structurées', es: 'Preguntas frecuentes locales estructuradas' },
            text: { en: 'answering real customer questions clearly.', fr: 'répondant clairement aux vraies questions des clients.', es: 'respondiendo con claridad a las dudas reales.' },
          },
          {
            bold: { en: '4-engine mention tracking', fr: 'Suivi sur 4 moteurs IA', es: 'Seguimiento en 4 motores de IA' },
            text: { en: 'ChatGPT, Claude, Perplexity, and Gemini checks.', fr: 'vérifications sur ChatGPT, Claude, Perplexity et Gemini.', es: 'revisiones en ChatGPT, Claude, Perplexity y Gemini.' },
          },
          {
            bold: { en: 'Consistent service & NAP signals', fr: 'Signaux NAP et services alignés', es: 'Señales NAP y servicios alineados' },
            text: { en: 'reinforcing entity trust across Google and directories.', fr: 'renforçant la fiabilité de votre marque sur le web.', es: 'reforzando la fiabilidad de tu marca online.' },
          },
          {
            bold: { en: 'Fresh local content cadence', fr: 'Contenu local régulièrement mis à jour', es: 'Contenido local actualizado con frecuencia' },
            text: { en: 'through weekly Google Posts and blog updates.', fr: 'via des Google Posts et contenus éditoriaux réguliers.', es: 'mediante publicaciones de Google y artículos periódicos.' },
          },
        ],
      },
    },
    {
      id: 'opt-reputation',
      mockup: 'reviews',
      lead: {
        en: 'We turn',
        fr: 'Nous transformons',
        es: 'Convertimos',
      },
      rest: {
        en: 'your customer reviews into strong local ranking signals.',
        fr: 'vos avis clients en signaux forts de classement local.',
        es: 'tus reseñas en sólidas señales de posicionamiento local.',
      },
      desc: {
        en: 'We help maintain a steady cadence of fresh 5-star reviews and keyword-natural replies that boost trust and map visibility.',
        fr: 'Nous maintenons un rythme régulier d’avis 5 étoiles récents et de réponses naturelles qui renforcent la confiance et la visibilité locale.',
        es: 'Mantenemos un ritmo constante de nuevas reseñas de 5 estrellas y respuestas naturales que fortalecen tu confianza y visibilidad.',
      },
      richDetails: {
        heading: {
          en: 'Reputation Signals That Boost Rankings & Calls',
          fr: 'Des avis clients qui stimulent votre classement et vos appels',
          es: 'Reseñas que impulsan tu posicionamiento y llamadas',
        },
        intro: {
          en: 'Freshness, volume, rating average, and owner responsiveness all influence local visibility. We turn your satisfied customers into a dependable engine of trust and ranking power.',
          fr: 'La fraîcheur, la régularité, la note moyenne et la réactivité des réponses pèsent directement sur votre visibilité locale. Nous transformons vos clients satisfaits en véritable levier de confiance et de classement.',
          es: 'La frecuencia, el volumen, la nota media y la velocidad de respuesta influyen directamente en tu visibilidad local. Convertimos a tus clientes satisfechos en un motor constante de confianza.',
        },
        subHeading: {
          en: 'Steady momentum without awkward follow-ups',
          fr: 'Un rythme régulier sans relances contraignantes',
          es: 'Ritmo constante sin seguimientos incómodos',
        },
        subBody: {
          en: 'Automated SMS, WhatsApp, email, and QR requests keep fresh reviews coming in naturally while every reply reinforces local relevance.',
          fr: 'Nos séquences SMS, WhatsApp, e-mail et QR code assurent un flux régulier d’avis récents, pendant que chaque réponse renforce votre pertinence locale.',
          es: 'Las solicitudes automáticas por SMS, WhatsApp, correo y QR mantienen un flujo constante de reseñas recientes mientras cada respuesta refuerza tu relevancia local.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: { en: 'Steady review velocity', fr: 'Flux régulier de nouveaux avis', es: 'Ritmo constante de nuevas reseñas' },
            text: { en: 'combining new-job invites and past-client reactivation.', fr: 'alliant demandes après intervention et réactivation d’anciens clients.', es: 'combinando invitaciones recientes y reactivación de antiguos clientes.' },
          },
          {
            bold: { en: 'Fast, natural replies', fr: 'Réponses rapides et naturelles', es: 'Respuestas rápidas y naturales' },
            text: { en: 'crafted to match your voice on every review.', fr: 'adaptées à votre image pour chaque retour client.', es: 'adaptadas a la voz de tu marca en cada comentario.' },
          },
          {
            bold: { en: 'Negative feedback protection', fr: 'Traitement encadré des avis négatifs', es: 'Gestión cuidada de críticas negativas' },
            text: { en: 'calm responses and Google policy dispute support.', fr: 'réponses maîtrisées et accompagnement en cas de contestation.', es: 'respuestas serenas y apoyo ante disputas.' },
          },
          {
            bold: { en: 'Website review widgets', fr: 'Widgets d’avis intégrés au site', es: 'Widgets de reseñas en tu sitio web' },
            text: { en: 'showcasing live proof to convert more visitors.', fr: 'affichant votre preuve sociale pour convertir davantage.', es: 'mostrando prueba social real para convertir más visitas.' },
          },
        ],
      },
    },
    {
      id: 'opt-photos-ai',
      mockup: 'photos',
      lead: {
        en: 'We manage and optimize',
        fr: 'Nous gérons et optimisons',
        es: 'Gestionamos y optimizamos',
      },
      rest: {
        en: 'your Google photos using AI quality scoring.',
        fr: 'vos photos Google grâce à l’analyse qualité IA.',
        es: 'tus fotos de Google con análisis de calidad IA.',
      },
      desc: {
        en: 'We publish fresh local photos automatically, score image quality with AI, and compare your visuals against customer uploads and top local competitors.',
        fr: 'Nous publions régulièrement de nouvelles photos, évaluons leur qualité grâce à l’IA et comparons vos visuels à ceux des clients et des leaders locaux.',
        es: 'Publicamos nuevas fotos regularmente, evaluamos su calidad con IA y comparamos tus imágenes frente a clientes y líderes locales.',
      },
      richDetails: {
        heading: {
          en: 'Google Photo Management & AI Quality Scoring',
          fr: 'Gestion des photos Google et analyse qualité IA',
          es: 'Gestión de fotos de Google y puntuación de calidad IA',
        },
        intro: {
          en: 'Photos directly influence whether nearby searchers tap your business or scroll past to a competitor. Our team keeps your Google gallery fresh and uses AI photo analysis to make sure every image inspires trust.',
          fr: 'Vos photos influencent directement la décision des internautes d’appeler votre entreprise ou un concurrent. Notre équipe maintient une galerie Google vivante et exploite l’analyse qualité IA pour que chaque visuel inspire immédiatement confiance.',
          es: 'Las fotos influyen directamente en si un cliente te llama o elige a la competencia. Nuestro equipo mantiene actualizada tu galería y analiza cada imagen con IA para transmitir confianza.',
        },
        subHeading: {
          en: 'Stand out visually against the local Top 10',
          fr: 'Démarquez-vous visuellement face au Top 10 local',
          es: 'Destaca visualmente frente al Top 10 local',
        },
        subBody: {
          en: 'We compare owner-uploaded images against customer photos, flag weak or outdated visuals, and schedule clean updates showing your team, workspace, and real completed jobs.',
          fr: 'Nous comparons les photos publiées par votre entreprise à celles des clients, identifions les visuels faibles ou anciens et planifions des ajouts réguliers montrant votre équipe, vos locaux et vos réalisations.',
          es: 'Comparamos las fotos del negocio con las de clientes, detectamos imágenes débiles o antiguas y programamos actualizaciones reales de tu equipo, local y trabajos.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: { en: 'Regular fresh photo publishing', fr: 'Publication régulière de nouvelles photos', es: 'Publicación constante de fotos nuevas' },
            text: { en: 'keeping your Google Business Profile active and authentic.', fr: 'maintenant une fiche Google vivante, rassurante et actuelle.', es: 'manteniendo tu ficha de Google activa y auténtica.' },
          },
          {
            bold: { en: 'AI photo quality scoring', fr: 'Score qualité photo par IA', es: 'Evaluación de calidad fotográfica con IA' },
            text: { en: 'highlighting clarity, framing, lighting, and local relevance.', fr: 'évaluant la netteté, le cadrage, la lumière et la pertinence locale.', es: 'midiendo nitidez, encuadre, iluminación y relevancia local.' },
          },
          {
            bold: { en: 'Owner vs. customer comparison', fr: 'Comparaison photos pro / clients', es: 'Comparativa fotos propias vs. clientes' },
            text: { en: 'ensuring your best visuals represent your business first.', fr: 'pour que vos meilleurs visuels représentent toujours votre établissement.', es: 'asegurando que tus mejores imágenes lideren tu perfil.' },
          },
          {
            bold: { en: 'Top 10 competitor visual audit', fr: 'Benchmark visuel face aux concurrents', es: 'Comparativa visual frente a líderes' },
            text: { en: 'tracking photo volume and freshness against nearby leaders.', fr: 'comparant le volume et la fraîcheur de vos images au marché local.', es: 'comparando volumen y frescura visual frente al mercado local.' },
          },
        ],
      },
    },
  ],
  grow: [
    {
      id: 'grow-presence',
      mockup: 'position-map',
      lead: {
        en: 'We expand',
        fr: 'Nous étendons',
        es: 'Ampliamos',
      },
      rest: {
        en: 'your Top 3 footprint across new neighborhoods and cities.',
        fr: 'votre présence dans le Top 3 sur de nouvelles zones et villes.',
        es: 'tu presencia en el Top 3 a nuevas zonas y ciudades.',
      },
      desc: {
        en: 'We coordinate multi-location visibility from one workspace and replicate winning profiles across every branch.',
        fr: 'Nous pilotons la visibilité de plusieurs établissements depuis un seul espace clair et dupliquons les bonnes pratiques sur chaque agence.',
        es: 'Coordinamos la visibilidad de múltiples ubicaciones desde un único panel y replicamos las fichas ganadoras en cada sede.',
      },
      richDetails: {
        heading: {
          en: 'Multi-Location Growth & Expansion',
          fr: 'Expansion locale et pilotage multi-établissements',
          es: 'Crecimiento y gestión multi-ubicación',
        },
        intro: {
          en: 'Ready to reach more neighborhoods or manage several branches? We centralize every Google profile, audit, ranking grid, and action plan inside one calm workspace.',
          fr: 'Prêt à couvrir davantage de quartiers ou à piloter plusieurs établissements ? Nous centralisons toutes vos fiches Google, audits, cartes de classement et plans d’action dans un espace unique et lisible.',
          es: '¿Listo para llegar a más barrios o gestionar varias sedes? Centralizamos cada perfil de Google, auditoría, mapa de posiciones y plan de acción en un solo panel.',
        },
        subHeading: {
          en: 'Scale what already works across every location',
          fr: 'Dupliquez ce qui fonctionne sur chaque établissement',
          es: 'Replica lo que funciona en cada ubicación',
        },
        subBody: {
          en: 'We apply winning category setups, post calendars, and review workflows to every branch while tracking local differences zone by zone.',
          fr: 'Nous appliquons vos meilleures configurations de catégories, calendriers de posts et séquences d’avis à chaque agence tout en suivant les spécificités de chaque zone.',
          es: 'Aplicamos tus mejores configuraciones de categorías, calendarios de publicaciones y flujos de reseñas en cada sede respetando las particularidades locales.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: { en: 'Centralized multi-location console', fr: 'Console multi-établissements centralisée', es: 'Consola multi-ubicación centralizada' },
            text: { en: 'for viewing rankings, audits, and reviews side by side.', fr: 'pour comparer positions, audits et avis en un coup d’œil.', es: 'para comparar posiciones, auditorías y reseñas a la vez.' },
          },
          {
            bold: { en: 'Shared client dashboards', fr: 'Tableaux de bord partagés', es: 'Paneles compartidos' },
            text: { en: 'making team and branch reporting effortless.', fr: 'facilitant le suivi entre équipes et responsables d’agence.', es: 'facilitando la coordinación entre equipos y sedes.' },
          },
          {
            bold: { en: 'Localized expansion strategy', fr: 'Déploiement progressif par zone', es: 'Estrategia de expansión por zonas' },
            text: { en: 'tailoring keywords and content to each service city.', fr: 'adaptant mots-clés et contenus à chaque ville ciblée.', es: 'adaptando palabras clave y contenidos a cada ciudad.' },
          },
          {
            bold: { en: 'Volume-ready scalability', fr: 'Accompagnement évolutif', es: 'Escalabilidad flexible' },
            text: { en: 'from a single local shop to multi-city networks.', fr: 'd’un commerce indépendant à un réseau multi-villes.', es: 'desde un negocio local hasta redes de varias ciudades.' },
          },
        ],
      },
    },
    {
      id: 'grow-protection',
      mockup: 'protection',
      lead: {
        en: 'We secure',
        fr: 'Nous sécurisons',
        es: 'Protegemos',
      },
      rest: {
        en: 'your growth with continuous monitoring and fast fixes.',
        fr: 'votre croissance grâce à une veille continue et réactive.',
        es: 'tu crecimiento con monitoreo continuo y correcciones rápidas.',
      },
      desc: {
        en: 'Our specialists monitor listing health, duplicates, and competitor moves so your progress stays protected month after month.',
        fr: 'Nos spécialistes surveillent la santé de vos fiches, les doublons et les mouvements concurrents pour protéger vos acquis mois après mois.',
        es: 'Nuestro equipo vigila la salud de tus fichas, duplicados y competidores para proteger tu progreso mes tras mes.',
      },
      richDetails: {
        heading: {
          en: 'Long-Term Growth Protection',
          fr: 'Sécurisation durable de votre croissance locale',
          es: 'Protección duradera de tu crecimiento local',
        },
        intro: {
          en: 'Reaching the Top 3 is only half the win—staying there takes active oversight. We continuously guard your rankings, profile health, and online reputation against unexpected drops.',
          fr: 'Atteindre le Top 3 n’est que la première étape : y rester demande une vigilance continue. Nous veillons sur vos positions, la santé de vos fiches et votre réputation pour prévenir toute baisse brutale.',
          es: 'Llegar al Top 3 es solo el primer paso: mantenerse requiere vigilancia constante. Protegemos tus posiciones, la salud de tu perfil y tu reputación frente a caídas inesperadas.',
        },
        subHeading: {
          en: 'Proactive oversight instead of late reactions',
          fr: 'Une veille proactive plutôt que de subir les imprévus',
          es: 'Supervisión proactiva en lugar de reacciones tardías',
        },
        subBody: {
          en: 'From sudden competitor surges to missing hours or disputed reviews, our team stays ahead of risks so your customer acquisition stays steady.',
          fr: 'Poussée soudaine d’un concurrent, horaire modifié ou avis litigieux : notre équipe anticipe chaque risque pour préserver votre flux de clients.',
          es: 'Desde subidas repentinas de competidores hasta horarios alterados o reseñas conflictivas, nuestro equipo se anticipa para mantener estable tu captación.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: { en: 'Ongoing rank & health monitoring', fr: 'Veille continue positions et santé', es: 'Monitoreo continuo de posiciones y salud' },
            text: { en: 'catching anomalies before they cost calls.', fr: 'détectant toute anomalie avant qu’elle n’impacte vos appels.', es: 'detectando anomalías antes de perder llamadas.' },
          },
          {
            bold: { en: 'Competitor movement tracking', fr: 'Suivi actif des concurrents', es: 'Seguimiento activo de la competencia' },
            text: { en: 'reacting quickly when rivals push reviews or categories.', fr: 'réagissant rapidement dès qu’un concurrent accélère.', es: 'reaccionando rápido cuando los rivales ganan impulso.' },
          },
          {
            bold: { en: 'Listing hygiene & edits review', fr: 'Contrôle permanent des informations', es: 'Revisión constante de datos' },
            text: { en: 'protecting accurate hours, phone, services, and links.', fr: 'préservant l’exactitude de vos horaires, téléphone et liens.', es: 'manteniendo exactos horarios, teléfono, servicios y enlaces.' },
          },
          {
            bold: { en: 'Reputation defense support', fr: 'Défense continue de votre réputation', es: 'Defensa continua de tu reputación' },
            text: { en: 'handling sensitive feedback and policy disputes.', fr: 'gérant les retours sensibles et signalements d’avis abusifs.', es: 'atendiendo comentarios delicados y disputas de políticas.' },
          },
        ],
      },
    },
    {
      id: 'grow-content',
      mockup: 'posts-ai',
      lead: {
        en: 'We repurpose',
        fr: 'Nous valorisons',
        es: 'Convertimos',
      },
      rest: {
        en: 'your 5-star reviews into local posts that attract new calls.',
        fr: 'vos avis 5 étoiles en publications locales pour attirer plus de clients.',
        es: 'tus reseñas de 5 estrellas en publicaciones que atraen más clientes.',
      },
      desc: {
        en: 'We turn standout customer stories into ready-to-publish Google, Facebook, and Instagram updates.',
        fr: 'Nous transformons vos meilleurs témoignages clients en publications prêtes à diffuser sur Google, Facebook et Instagram.',
        es: 'Transformamos tus mejores testimonios en publicaciones listas para Google, Facebook e Instagram.',
      },
      richDetails: {
        heading: {
          en: 'Turn 5-Star Reviews Into Social Momentum',
          fr: 'Transformez vos avis 5 étoiles en levier d’acquisition',
          es: 'Convierte tus reseñas de 5 estrellas en nuevos clientes',
        },
        intro: {
          en: 'Your best sales argument is what satisfied local customers say about you. We automatically transform standout 5-star reviews into branded visuals for Google, Facebook, and Instagram.',
          fr: 'Votre meilleur argument commercial reste la parole de vos clients satisfaits. Nous transformons vos plus beaux avis 5 étoiles en visuels professionnels prêts à publier sur Google, Facebook et Instagram.',
          es: 'Tu mejor argumento comercial es lo que dicen tus clientes satisfechos. Convertimos tus mejores reseñas de 5 estrellas en creatividades con tu marca listas para Google, Facebook e Instagram.',
        },
        subHeading: {
          en: 'More local trust everywhere prospects check you out',
          fr: 'Plus de confiance partout où vos prospects vous découvrent',
          es: 'Más confianza en cada canal donde te descubren',
        },
        subBody: {
          en: 'Paired with our social planner and website review widgets, every great review keeps working long after it is posted to convert hesitant visitors.',
          fr: 'Associé au planificateur social et aux widgets d’avis sur votre site web, chaque excellent avis continue de rassurer et convertir bien après sa publication.',
          es: 'Junto con el planificador social y los widgets web de reseñas, cada gran opinión sigue trabajando para convertir visitantes indecisos.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: { en: 'Branded review graphics', fr: 'Visuels d’avis à votre image', es: 'Gráficos de reseñas con tu marca' },
            text: { en: 'formatted for Google Posts, feed, and stories.', fr: 'adaptés aux Google Posts, publications et stories.', es: 'adaptados a Google Posts, feed e historias.' },
          },
          {
            bold: { en: 'Consistent multi-network calendar', fr: 'Calendrier éditorial multicanal', es: 'Calendario editorial multicanal' },
            text: { en: 'keeping Google, Facebook, and Instagram active together.', fr: 'animant Google, Facebook et Instagram de façon coordonnée.', es: 'manteniendo activos Google, Facebook e Instagram.' },
          },
          {
            bold: { en: 'Website social proof widgets', fr: 'Widgets de preuve sociale sur le site', es: 'Widgets de prueba social en la web' },
            text: { en: 'embedding lightweight live 5-star reviews.', fr: 'affichant vos derniers avis vérifiés sur vos pages clés.', es: 'mostrando reseñas reales en tus páginas clave.' },
          },
          {
            bold: { en: 'Conversion-focused captions', fr: 'Textes orientés prise de contact', es: 'Textos orientados a conversión' },
            text: { en: 'inviting nearby readers to call, book, or request a quote.', fr: 'incitant à appeler, réserver ou demander un devis.', es: 'invitando a llamar, reservar o pedir presupuesto.' },
          },
        ],
      },
    },
    {
      id: 'grow-reports',
      mockup: 'reports',
      lead: {
        en: 'We track',
        fr: 'Nous mesurons',
        es: 'Medimos',
      },
      rest: {
        en: 'your real ROI with clear monthly growth reports.',
        fr: 'votre ROI réel avec des rapports mensuels clairs.',
        es: 'tu retorno real con informes mensuales claros.',
      },
      desc: {
        en: 'See clear trends in map impressions, phone calls, direction requests, and review velocity tied directly to growth.',
        fr: 'Suivez clairement vos impressions sur la carte, appels téléphoniques, itinéraires et nouveaux avis liés à votre croissance.',
        es: 'Visualiza claramente impresiones en el mapa, llamadas, solicitudes de ruta y evolución de reseñas ligadas a tu crecimiento.',
      },
      richDetails: {
        heading: {
          en: 'Growth Tracking & Measurable ROI',
          fr: 'Suivi de croissance et mesure concrète du ROI',
          es: 'Seguimiento de crecimiento y ROI medible',
        },
        intro: {
          en: 'Every month, we translate your local SEO work into tangible business outcomes: more visibility in the Top 3, stronger review velocity, more calls, and more direction requests.',
          fr: 'Chaque mois, nous relions le travail SEO local à des résultats concrets pour votre activité : meilleure présence dans le Top 3, progression des avis, plus d’appels et plus de demandes d’itinéraires.',
          es: 'Cada mes traducimos el trabajo de SEO local en resultados reales para tu negocio: más presencia en el Top 3, mayor ritmo de reseñas, más llamadas y más solicitudes de ruta.',
        },
        subHeading: {
          en: 'Transparent momentum month after month',
          fr: 'Une progression lisible mois après mois',
          es: 'Progreso transparente mes tras mes',
        },
        subBody: {
          en: 'Compare current performance against your starting baseline and use clear recommendations to guide the next phase of local expansion.',
          fr: 'Comparez vos performances actuelles à votre point de départ et appuyez-vous sur des recommandations claires pour piloter la suite de votre développement local.',
          es: 'Compara tu rendimiento actual con tu punto de partida y usa recomendaciones claras para guiar la siguiente fase de expansión local.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: { en: 'Calls & direction trends', fr: 'Évolution des appels et itinéraires', es: 'Tendencias de llamadas y rutas' },
            text: { en: 'measuring real customer actions generated locally.', fr: 'mesurant les actions concrètes générées localement.', es: 'midiendo acciones reales generadas a nivel local.' },
          },
          {
            bold: { en: 'Top 3 footprint growth', fr: 'Progression du Top 3 sur la carte', es: 'Crecimiento del Top 3 en el mapa' },
            text: { en: 'comparing historical geo-grid snapshots.', fr: 'comparant vos relevés de grille dans le temps.', es: 'comparando tus capturas históricas del mapa.' },
          },
          {
            bold: { en: 'Review & rating acceleration', fr: 'Progression des avis et de la note', es: 'Aceleración de reseñas y valoración' },
            text: { en: 'monitoring volume, average score, and response consistency.', fr: 'suivant le volume, la note moyenne et la régularité des réponses.', es: 'controlando volumen, nota media y constancia de respuestas.' },
          },
          {
            bold: { en: 'Next-month growth roadmap', fr: 'Feuille de route du mois suivant', es: 'Hoja de ruta del próximo mes' },
            text: { en: 'clear priorities backed by real performance data.', fr: 'des priorités claires appuyées sur vos chiffres réels.', es: 'prioridades claras respaldadas por datos reales.' },
          },
        ],
      },
    },
    {
      id: 'grow-branded-reviews',
      mockup: 'reviews',
      lead: {
        en: 'We accelerate',
        fr: 'Nous accélérons',
        es: 'Aceleramos',
      },
      rest: {
        en: 'your 5-star reviews with branded custom requests and past-client reactivation.',
        fr: 'vos avis 5 étoiles avec des demandes personnalisées et la réactivation d’anciens clients.',
        es: 'tus reseñas de 5 estrellas con solicitudes con tu marca y reactivación de clientes.',
      },
      desc: {
        en: 'Send up to 100 branded review invitations (with your logo and client first name) and up to 100 past-customer reactivation campaigns each month.',
        fr: 'Envoyez jusqu’à 100 demandes d’avis personnalisées (logo, image et prénom du client) et jusqu’à 100 campagnes de réactivation d’anciens clients par mois.',
        es: 'Envía hasta 100 solicitudes personalizadas (logo, imagen y nombre) y hasta 100 campañas a antiguos clientes cada mes.',
      },
      richDetails: {
        heading: {
          en: 'Branded Review Campaigns & Past-Customer Reactivation',
          fr: 'Demandes d’avis personnalisées et réactivation d’anciens clients',
          es: 'Solicitudes de reseña con tu marca y reactivación de clientes',
        },
        intro: {
          en: 'Generic links get ignored. We combine branded visual invitations carrying your logo and each client’s first name with respectful past-customer outreach so your 5-star review count grows steadily without bothering anyone.',
          fr: 'Les liens impersonnels passent souvent inaperçus. Nous combinons des invitations visuelles à votre marque (avec logo et prénom du client) et des campagnes douces auprès de vos anciens clients satisfaits pour faire grandir vos avis 5 étoiles naturellement.',
          es: 'Los enlaces genéricos pasan desapercibidos. Combinamos invitaciones visuales con tu logo y el nombre de cada cliente con campañas amables para antiguos clientes y hacer crecer tus reseñas de forma constante.',
        },
        subHeading: {
          en: 'Designed for higher response rates and total respect',
          fr: 'Conçu pour maximiser les retours tout en respectant vos clients',
          es: 'Diseñado para obtener más reseñas sin resultar intrusivo',
        },
        subBody: {
          en: 'Invitations go out in steady batches with smart dynamic follow-ups tailored to clicks or replies—and stop automatically the moment a review is posted.',
          fr: 'Les envois partent par petits lots réguliers avec des relances dynamiques selon l’ouverture ou le clic — et s’arrêtent automatiquement dès que l’avis est publié.',
          es: 'Los envíos salen en lotes constantes con seguimientos dinámicos según apertura o clic, y se detienen automáticamente al publicarse la reseña.',
        },
        listTitle: {
          en: 'What we take care of:',
          fr: 'Ce que nous prenons en charge :',
          es: 'De lo que nos encargamos:',
        },
        bullets: [
          {
            bold: { en: 'Branded review cards & requests', fr: 'Demandes d’avis visuelles à votre marque', es: 'Solicitudes visuales con tu marca' },
            text: { en: '50 to 100/month personalized with your logo and client first name.', fr: '50 à 100/mois personnalisées avec votre logo et le prénom du client.', es: '50 a 100/mes con tu logo y el nombre de cada cliente.' },
          },
          {
            bold: { en: 'Past-customer reactivation', fr: 'Campagnes anciens clients', es: 'Reactivación de clientes pasados' },
            text: { en: '50 to 100/month in gentle batches to convert happy history into reviews.', fr: '50 à 100/mois par lots progressifs pour valoriser votre historique client.', es: '50 a 100/mes en lotes suaves para sumar nuevas reseñas.' },
          },
          {
            bold: { en: 'Dynamic smart reminders', fr: 'Relances dynamiques intelligentes', es: 'Recordatorios dinámicos inteligentes' },
            text: { en: 'tailored to clicks and stopped instantly once reviewed.', fr: 'adaptées aux ouvertures/clics et coupées dès que l’avis est publié.', es: 'adaptados a clics y detenidos al instante tras reseñar.' },
          },
          {
            bold: { en: 'Instant new-review notifications', fr: 'Notifications instantanées des nouveaux avis', es: 'Alertas inmediatas de nuevas reseñas' },
            text: { en: 'plus desktop & phone sync so your team never misses feedback.', fr: 'synchronisées sur téléphone et ordinateur pour ne rien manquer.', es: 'sincronizadas entre móvil y ordenador para no perder ningún aviso.' },
          },
        ],
      },
    },
  ],
};

interface MapPinNode {
  x: number;
  y: number;
  rank: number;
  delta?: string;
  size?: 'sm' | 'md';
}

const MAP_PINS: MapPinNode[] = [
  { x: 56, y: 15, rank: 3, delta: '+1' },
  { x: 38, y: 24, rank: 4 },
  { x: 73, y: 23, rank: 4 },
  { x: 91, y: 22, rank: 4, delta: '-1' },
  { x: 58, y: 31, rank: 3, delta: '+1' },
  { x: 46, y: 34, rank: 6 },
  { x: 24, y: 33, rank: 4 },
  { x: 33, y: 40, rank: 4 },
  { x: 56, y: 42, rank: 4, delta: '-1' },
  { x: 71, y: 38, rank: 4 },
  { x: 86, y: 37, rank: 4, delta: '-1' },
  { x: 18, y: 48, rank: 4 },
  { x: 31, y: 52, rank: 3, delta: '+1' },
  { x: 44, y: 51, rank: 5 },
  { x: 52, y: 54, rank: 6, delta: '-2' },
  { x: 60, y: 55, rank: 5, delta: '-1' },
  { x: 68, y: 52, rank: 5, delta: '-1' },
  { x: 83, y: 53, rank: 4 },
  { x: 56, y: 60, rank: 10 },
  { x: 49, y: 63, rank: 7 },
  { x: 62, y: 64, rank: 5 },
  { x: 25, y: 66, rank: 4 },
  { x: 39, y: 69, rank: 4 },
  { x: 53, y: 71, rank: 3, delta: '+1' },
  { x: 71, y: 69, rank: 4 },
  { x: 87, y: 67, rank: 4 },
  { x: 33, y: 80, rank: 4 },
  { x: 48, y: 82, rank: 4 },
  { x: 66, y: 81, rank: 4 },
  { x: 80, y: 84, rank: 4 },
];

function LocalBoostMockHeader({ lang }: { lang: Lang }) {
  return (
    <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-[#E5EAF1] dark:border-[#1D232D] bg-[#0B1426] text-white">
      <div className="flex items-center gap-2 min-w-0">
        <span className="inline-flex items-center gap-1.5 font-display text-xs font-extrabold text-white shrink-0">
          <span className="grid h-5 w-5 place-items-center rounded-md bg-[#16B8A6]/20 border border-[#16B8A6]/30">
            <MapPin className="h-3 w-3 text-[#2DD4BF]" />
          </span>
          Local<span className="text-[#2DD4BF]">Boost</span>
        </span>
        <span className="hidden sm:inline-flex items-center rounded bg-[#072220] border border-[#16B8A6]/35 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-[#2DD4BF]">
          {lang === 'fr' ? 'APERÇU' : lang === 'es' ? 'VISTA' : 'PREVIEW'}
        </span>
        <span className="hidden md:inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-medium text-slate-200 truncate">
          <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-[#16B8A6] text-[8px] font-extrabold text-[#0B1426]">L</span>
          <span>{lang === 'fr' ? 'Mon espace' : lang === 'es' ? 'Mi espacio' : 'Workspace'}</span>
          <ChevronDown className="h-2.5 w-2.5 opacity-60" />
        </span>
      </div>
      <div className="flex items-center gap-2 text-[9px] font-semibold text-slate-300 shrink-0">
        <span className="hidden sm:inline-flex items-center gap-1">
          <Grid2x2 className="h-3 w-3 text-[#2DD4BF]" />
          <span>{lang === 'fr' ? 'Outils Pro' : lang === 'es' ? 'Funciones Pro' : 'Pro features'}</span>
        </span>
        <span className="hidden sm:inline-flex items-center gap-1">
          <Building2 className="h-3 w-3 text-[#2DD4BF]" />
          <span>{lang === 'fr' ? 'Fiches' : lang === 'es' ? 'Perfiles' : 'All profiles'}</span>
        </span>
        <span className="grid h-5 w-5 place-items-center rounded-full bg-[#072220] border border-[#16B8A6]/35 text-[#2DD4BF]">
          <User className="h-3 w-3" />
        </span>
      </div>
    </div>
  );
}

const PREVIEW_RADIUS_STEPS = [1, 1.5, 2, 3, 5];

function PositionMapPreview({ lang }: { lang: Lang }) {
  const [selectedKw, setSelectedKw] = useState(2);
  const [radiusIdx, setRadiusIdx] = useState(1); // 1.5 km default
  const radiusKm = PREVIEW_RADIUS_STEPS[radiusIdx] ?? 1.5;
  const radiusText =
    lang === 'en'
      ? `${Number.isInteger(radiusKm) ? radiusKm : radiusKm.toFixed(1)} km`
      : `${(Number.isInteger(radiusKm) ? String(radiusKm) : radiusKm.toFixed(1)).replace('.', ',')} km`;

  const competitors = [
    { rank: 1, name: lang === 'fr' ? 'Concurrent 1' : lang === 'es' ? 'Competidor 1' : 'Competitor 1', img: ASSETS.phoneBusinessSalon, rating: '4.9' },
    { rank: 2, name: lang === 'fr' ? 'Concurrent 2' : lang === 'es' ? 'Competidor 2' : 'Competitor 2', img: ASSETS.phoneBusinessBistro, rating: '4.8' },
    { rank: 3, name: lang === 'fr' ? 'Concurrent 3' : lang === 'es' ? 'Competidor 3' : 'Competitor 3', img: ASSETS.heroStorefront, rating: '4.7' },
  ];

  const keywordLabel = lang === 'fr' ? 'Mot-clé' : lang === 'es' ? 'Palabra clave' : 'Keyword';
  const grid = buildUnifiedGeoGrid49(`localboost-showcase-${selectedKw}`, radiusKm, 240, 178, 148);
  const outLabel = lang === 'fr' ? 'Hors top 60' : lang === 'es' ? 'Fuera top 60' : 'Outside top 60';
  const mapScale = 1.18 - (radiusIdx / (PREVIEW_RADIUS_STEPS.length - 1)) * 0.3;

  return (
    <div className="grid grid-cols-12 min-h-[340px] sm:min-h-[380px]">
      {/* Left sidebar — unified LocalBoost teal palette */}
      <div className="col-span-5 sm:col-span-5 border-r border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B1426] p-2.5 sm:p-3 flex flex-col justify-between gap-2 text-[10px]">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[9px] text-[#0E7A6E] dark:text-[#2DD4BF] font-semibold">
            <span>← {lang === 'fr' ? 'Comprendre la carte ?' : lang === 'es' ? '¿Cómo leer el mapa?' : 'How to read map?'}</span>
            <Eye className="h-3 w-3 text-[#64748B]" />
          </div>

          <div>
            <p className="text-[9px] font-bold text-[#14213D] dark:text-slate-200 mb-1">
              {lang === 'fr' ? 'Mots-clés (6)' : lang === 'es' ? 'Palabras clave (6)' : 'Keywords (6)'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedKw(i)}
                  className={`min-h-[24px] min-w-[24px] rounded-full px-2 py-1 text-[9px] leading-none font-semibold border transition-colors ${
                    i === selectedKw
                      ? 'bg-[#0E7A6E] text-white border-[#0E7A6E]'
                      : 'bg-[#F8FAFC] dark:bg-white/[0.04] text-[#0E7A6E] dark:text-[#2DD4BF] border-[#CCF2EC] dark:border-[#16B8A6]/30 hover:border-[#16B8A6]'
                  }`}
                >
                  {keywordLabel} {i + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Business Card */}
          <div className="rounded-lg border border-[#CCF2EC] dark:border-[#16B8A6]/30 bg-[#F4FBF9] dark:bg-[#072220]/60 p-2 space-y-1.5">
            <div className="flex items-start gap-2">
              <div className="shrink-0 text-center">
                <p className="text-[8px] font-extrabold text-[#0E7A6E] dark:text-[#2DD4BF] tabular-nums">
                  {lang === 'fr' ? `Moy. #${grid.avgRank}` : lang === 'es' ? `Prom. #${grid.avgRank}` : `Avg #${grid.avgRank}`}
                </p>
                <img
                  src={ASSETS.phoneBusinessSalon}
                  alt=""
                  className="mt-0.5 h-8 w-8 rounded-md object-cover border border-white/60"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-[9px] font-bold text-[#14213D] dark:text-white truncate">
                  {lang === 'fr' ? 'Votre fiche Google' : lang === 'es' ? 'Tu perfil Google' : 'Business Profile'}
                </p>
                <div>
                  <div className="flex items-center justify-between text-[8px] text-[#64748B] dark:text-slate-300 tabular-nums">
                    <span>{lang === 'fr' ? 'Score local' : lang === 'es' ? 'Puntuación' : 'SEO Score'}</span>
                    <span className="font-bold text-[#10B981]">{grid.seoScore}/100</span>
                  </div>
                  <div className="mt-0.5 h-1.5 w-full rounded-full bg-[#E2E8F0] dark:bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#10B981] transition-all duration-300"
                      style={{ width: `${grid.seoScore}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-[8px] text-[#64748B] dark:text-slate-300 tabular-nums">
                    <span>{lang === 'fr' ? 'Dans le top 3' : lang === 'es' ? 'En el top 3' : 'In top 3'}</span>
                    <span className="font-bold text-[#0E7A6E] dark:text-[#2DD4BF]">
                      {grid.top3Count}/49
                    </span>
                  </div>
                  <div className="mt-0.5 h-1.5 w-full rounded-full bg-[#E2E8F0] dark:bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#16B8A6] transition-all duration-300"
                      style={{ width: `${Math.round((grid.top3Count / 49) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[8px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
              <span className="inline-flex items-center gap-0.5">
                {lang === 'fr' ? 'Ouvrir sur Google Maps' : lang === 'es' ? 'Abrir en Google Maps' : 'Open in Google Maps'}
                <ArrowUpRight className="h-2.5 w-2.5" />
              </span>
            </div>
            <div className="w-full rounded-md bg-[#16B8A6] py-1 text-center text-[9px] font-extrabold text-[#0B1426]">
              {lang === 'fr' ? 'Voir les tâches' : lang === 'es' ? 'Ver tareas' : 'Show tasks'}
            </div>
          </div>

          {/* Competitors list */}
          <div>
            <p className="text-[9px] font-bold text-[#14213D] dark:text-slate-200 mb-1">
              {lang === 'fr' ? 'Concurrents (50)' : lang === 'es' ? 'Competidores (50)' : 'Competitors (50)'}
            </p>
            <div className="space-y-1">
              {competitors.map((comp) => (
                <div
                  key={comp.rank}
                  className="flex items-center gap-1.5 rounded-md border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-white/[0.03] p-1"
                >
                  <div className="shrink-0 text-center w-6">
                    <p className="text-[7px] font-bold text-[#10B981]">#{comp.rank}</p>
                    <img
                      src={comp.img}
                      alt=""
                      className="mx-auto mt-0.5 h-5 w-5 rounded object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[8.5px] font-bold text-[#14213D] dark:text-slate-100 truncate">
                      {comp.name}
                    </p>
                    <div className="flex items-center gap-0.5 text-[7.5px] text-[#64748B] dark:text-slate-400">
                      <span className="inline-flex text-amber-400">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <Star key={s} className="h-2 w-2 fill-current" />
                        ))}
                      </span>
                      <span>({comp.rating})</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right geo-grid map — exact same light cartographic 49-point radial map as BusinessAuditModal */}
      <div className="col-span-7 flex flex-col bg-white dark:bg-[#0A0C10]">
        <div className="relative flex-1 bg-[#EBECE7] overflow-hidden lb-keep-light min-h-[280px]">
          {/* Top-left Radius badge + Top-right status */}
          <div className="absolute left-2.5 top-2.5 z-10 flex items-center gap-1.5">
            <span className="rounded-lg border border-slate-200/90 bg-white/95 px-2 py-0.5 text-[9px] font-semibold text-[#14213D] shadow-sm tabular-nums">
              {lang === 'fr' ? `Rayon de ${radiusText}` : lang === 'es' ? `Radio de ${radiusText}` : `${radiusText} radius`}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-[#16B8A6]/30 bg-[#E6F9F6]/95 px-2 py-0.5 text-[9px] font-bold text-[#0E7A6E] shadow-sm tabular-nums">
              49/49 pts
            </span>
          </div>

          <div className="absolute right-2.5 top-2.5 z-10 flex flex-col gap-1">
            <span className="grid h-5 w-5 place-items-center rounded-md bg-white/95 border border-slate-200/90 text-[#0E7A6E] shadow-sm">
              <Share2 className="h-2.5 w-2.5" />
            </span>
            <span className="grid h-5 w-5 place-items-center rounded-md bg-[#0E7A6E] text-white shadow-sm">
              <Settings className="h-2.5 w-2.5" />
            </span>
            <span className="grid h-5 w-5 place-items-center rounded-md bg-[#16B8A6] text-[#0B1426] shadow-sm">
              <TrendingUp className="h-2.5 w-2.5" />
            </span>
          </div>

          <svg
            viewBox="0 0 480 356"
            className="w-full h-full object-cover block"
            role="img"
            aria-label={lang === 'fr' ? 'Carte locale radiale en 49 points' : '49-point radial local map'}
          >
            <rect x="0" y="0" width="480" height="356" fill="#EBECE7" />
            <g
              style={{
                transform: `translate(240px, 178px) scale(${mapScale}) translate(-240px, -178px)`,
                transition: 'transform 320ms ease-out',
              }}
            >
              <polygon points="-20,70 72,48 86,108 18,128" fill="#CDE5BF" />
              <polygon points="365,24 468,18 482,92 382,102" fill="#CDE5BF" />
              <polygon points="390,260 495,248 500,340 402,340" fill="#CDE5BF" />
              <polygon points="18,265 95,250 112,315 26,332" fill="#CDE5BF" />
              <path
                d="M 278 -30 Q 252 95, 224 180 T 175 390"
                fill="none"
                stroke="#8AD0E6"
                strokeWidth="20"
                opacity="0.72"
              />
              <g stroke="#FFFFFF" strokeWidth="2.5" opacity="0.85">
                <line x1="-40" y1="60" x2="520" y2="82" />
                <line x1="-40" y1="125" x2="520" y2="148" />
                <line x1="-40" y1="192" x2="520" y2="215" />
                <line x1="-40" y1="262" x2="520" y2="282" />
                <line x1="75" y1="-30" x2="55" y2="390" />
                <line x1="150" y1="-30" x2="128" y2="390" />
                <line x1="335" y1="-30" x2="355" y2="390" />
                <line x1="412" y1="-30" x2="430" y2="390" />
              </g>
              <g stroke="#F8E7B9" strokeWidth="5.5" opacity="0.92">
                <line x1="-40" y1="24" x2="520" y2="290" />
                <line x1="-40" y1="305" x2="520" y2="132" />
              </g>
            </g>

            {/* 4 concentric teal scan rings */}
            {[0.28, 0.52, 0.76, 1.0].map((frac, idx) => (
              <circle
                key={idx}
                cx="240"
                cy="178"
                r={148 * frac}
                fill="none"
                stroke="#0E7A6E"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />
            ))}

            {/* 49 numbered rank pins */}
            {grid.points.map((pt) => {
              const style = getRankPinStyle(pt.rank);
              const isCenter = pt.ring === 0;
              const r = isCenter ? 14 : 11.2;
              return (
                <g key={pt.id}>
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r={r}
                    fill={style.fill}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <text
                    x={pt.cx}
                    y={pt.cy + 3.5}
                    textAnchor="middle"
                    fontSize={isCenter ? '11' : pt.rank > 60 ? '7.5' : '9.5'}
                    fontWeight="800"
                    fill={style.text}
                    fontFamily="Manrope, system-ui, sans-serif"
                  >
                    {pt.rank > 60 ? '60+' : pt.rank}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Interactive radius zoom buttons */}
          <div className="lb-keep-light absolute right-2.5 bottom-2.5 z-10 flex flex-col overflow-hidden rounded-lg border border-slate-200/90 bg-white/95 shadow-sm text-[#14213D]">
            <button
              type="button"
              onClick={() => setRadiusIdx((i) => Math.max(0, i - 1))}
              disabled={radiusIdx === 0}
              aria-label={lang === 'fr' ? 'Réduire le rayon' : 'Decrease radius'}
              className="grid h-6 w-6 place-items-center border-b border-slate-200/80 hover:bg-slate-100 disabled:opacity-35"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setRadiusIdx((i) => Math.min(PREVIEW_RADIUS_STEPS.length - 1, i + 1))}
              disabled={radiusIdx === PREVIEW_RADIUS_STEPS.length - 1}
              aria-label={lang === 'fr' ? 'Agrandir le rayon' : 'Increase radius'}
              className="grid h-6 w-6 place-items-center hover:bg-slate-100 disabled:opacity-35"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Unified 6-tier color legend footer */}
        <div className="px-3 py-2 border-t border-[#E5EAF1] dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-[9px] text-[#475569] dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            {RANK_COLOR_TIERS.map((tier) => (
              <span key={tier.label} className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: tier.color }} />
                {tier.label === '60+' ? outLabel : tier.label}
              </span>
            ))}
          </div>
          <span className="font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] tabular-nums">
            {lang === 'fr' ? 'Moy.' : lang === 'es' ? 'Prom.' : 'Avg.'} #{grid.avgRank}
          </span>
        </div>
      </div>
    </div>
  );
}

function SecondaryMockup({ kind, lang }: { kind: Exclude<MockupKind, 'position-map'>; lang: Lang }) {
  if (kind === 'issues') {
    const items = [
      {
        label: lang === 'fr' ? 'Catégorie secondaire manquante' : lang === 'es' ? 'Categoría secundaria faltante' : 'Missing secondary category',
        status: 'fix',
      },
      {
        label: lang === 'fr' ? 'Horaires spéciaux jours fériés' : lang === 'es' ? 'Horarios de festivos pendientes' : 'Holiday hours not confirmed',
        status: 'fix',
      },
      {
        label: lang === 'fr' ? 'Adresse & téléphone cohérents (NAP)' : lang === 'es' ? 'Dirección y teléfono consistentes' : 'NAP consistency verified',
        status: 'done',
      },
      {
        label: lang === 'fr' ? '12 nouvelles photos géo-qualifiées' : lang === 'es' ? '12 fotos recientes añadidas' : '12 fresh storefront photos added',
        status: 'done',
      },
    ];
    return (
      <div className="p-5 min-h-[340px] sm:min-h-[370px] bg-[#F8FAFC] dark:bg-[#0A0F16] flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white">
              {lang === 'fr' ? 'Audit & corrections rapides' : lang === 'es' ? 'Auditoría y correcciones rápidas' : 'Audit & Quick Fixes'}
            </h3>
            <span className="rounded-full bg-[#FEF3C7] dark:bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-[#B45309] dark:text-amber-300">
              2 {lang === 'fr' ? 'actions' : lang === 'es' ? 'acciones' : 'to fix'}
            </span>
          </div>
          <div className="mt-4 space-y-2.5">
            {items.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0F141D] px-3.5 py-3"
              >
                <span className="flex items-center gap-2.5 text-xs font-semibold text-[#14213D] dark:text-slate-100">
                  {item.status === 'done' ? (
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-[#F59E0B] shrink-0" />
                  )}
                  {item.label}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${
                    item.status === 'done'
                      ? 'bg-[#ECFDF5] dark:bg-emerald-500/15 text-[#047857] dark:text-emerald-300'
                      : 'bg-[#EEF2FF] dark:bg-blue-500/15 text-[#3B6BFF] dark:text-blue-300'
                  }`}
                >
                  {item.status === 'done'
                    ? lang === 'fr' ? 'Validé' : lang === 'es' ? 'Listo' : 'Done'
                    : lang === 'fr' ? 'Corriger' : lang === 'es' ? 'Corregir' : 'Fix now'}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-[#3B6BFF] px-4 py-2.5 text-center text-xs font-bold text-white">
          {lang === 'fr' ? 'Lancer l’optimisation automatique' : lang === 'es' ? 'Ejecutar optimización automática' : 'Run guided fixes'}
        </div>
      </div>
    );
  }

  if (kind === 'protection') {
    const alerts = [
      {
        title: lang === 'fr' ? 'Surveillance 24/7 active' : lang === 'es' ? 'Monitoreo 24/7 activo' : '24/7 monitoring active',
        meta: lang === 'fr' ? 'Aucune modification suspecte détectée' : lang === 'es' ? 'Sin cambios sospechosos' : 'No unauthorized edits detected',
        ok: true,
      },
      {
        title: lang === 'fr' ? 'Tentative de changement d’horaires bloquée' : lang === 'es' ? 'Cambio de horario bloqueado' : 'Suggested hours change flagged',
        meta: lang === 'fr' ? 'Vérifié et restauré en 12 min' : lang === 'es' ? 'Verificado y restaurado' : 'Verified & restored automatically',
        ok: true,
      },
      {
        title: lang === 'fr' ? 'Contrôle des fiches en double' : lang === 'es' ? 'Control de fichas duplicadas' : 'Duplicate listing scan',
        meta: lang === 'fr' ? '0 doublon trouvé dans un rayon de 15 km' : lang === 'es' ? '0 duplicados en 15 km' : '0 duplicates found within 15 km',
        ok: true,
      },
    ];
    return (
      <div className="p-5 min-h-[340px] sm:min-h-[370px] bg-[#F8FAFC] dark:bg-[#0A0F16] flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#ECFDF5] dark:bg-emerald-500/15 text-[#16A34A]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Protection de votre fiche Google' : lang === 'es' ? 'Protección de tu perfil Google' : 'Google Profile Protection'}
              </h3>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                {lang === 'fr' ? 'Alertes temps réel activées' : lang === 'es' ? 'Alertas en tiempo real' : 'Real-time alerts enabled'}
              </p>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {alerts.map((a) => (
              <div
                key={a.title}
                className="rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0F141D] p-3.5"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#14213D] dark:text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <span>{a.title}</span>
                </div>
                <p className="mt-1 pl-6 text-[11px] text-[#64748B] dark:text-slate-400">{a.meta}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-[11px] font-semibold text-[#0E7A6E] dark:text-teal-400">
          {lang === 'fr' ? 'Dernière vérification effectuée il y a 4 minutes' : lang === 'es' ? 'Última comprobación hace 4 minutos' : 'Last checked 4 minutes ago'}
        </p>
      </div>
    );
  }

  if (kind === 'posts-ai') {
    const engines = ['ChatGPT', 'Claude', 'Perplexity', 'Gemini'];
    return (
      <div className="p-5 min-h-[340px] sm:min-h-[370px] bg-[#F8FAFC] dark:bg-[#0A0F16] flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#3B6BFF]" />
              {lang === 'fr' ? 'Posts Google & citations IA' : lang === 'es' ? 'Publicaciones Google y citas IA' : 'Google Posts & AI Citations'}
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF2FF] dark:bg-blue-500/15 px-2.5 py-0.5 text-[10px] font-bold text-[#3B6BFF] dark:text-blue-300">
              <Sparkles className="h-3 w-3" /> IA Ready
            </span>
          </div>

          <div className="rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0F141D] p-3.5 space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#0E7A6E] dark:text-teal-400">
              {lang === 'fr' ? 'Prochaine publication programmée' : lang === 'es' ? 'Próxima publicación programada' : 'Next scheduled update'}
            </p>
            <p className="text-xs font-semibold text-[#14213D] dark:text-slate-100">
              {lang === 'fr'
                ? 'Nouveaux créneaux disponibles cette semaine · Devis gratuit sous 24h'
                : lang === 'es'
                ? 'Nuevos turnos disponibles esta semana · Presupuesto gratis en 24h'
                : 'New booking slots available this week · Free quote in 24h'}
            </p>
            <p className="text-[11px] text-[#64748B] dark:text-slate-400">
              {lang === 'fr' ? 'Jeudi · 09:30 · Google Business Profile' : lang === 'es' ? 'Jueves · 09:30 · Google Business Profile' : 'Thursday · 9:30 AM · Google Business Profile'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {engines.map((engine) => (
              <div
                key={engine}
                className="flex items-center justify-between rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0F141D] px-3 py-2.5"
              >
                <span className="text-xs font-bold text-[#14213D] dark:text-slate-100">{engine}</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#16A34A]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {lang === 'fr' ? 'Cité' : lang === 'es' ? 'Citado' : 'Cited'}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2.5 text-center text-xs font-bold text-white dark:text-[#0B1426]">
          {lang === 'fr' ? 'Planifier un post' : lang === 'es' ? 'Programar publicación' : 'Schedule a post'}
        </div>
      </div>
    );
  }

  if (kind === 'reviews') {
    const reviews = [
      {
        name: 'Camille M.',
        text: lang === 'fr' ? 'Intervention rapide, équipe ponctuelle et travail impeccable.' : lang === 'es' ? 'Servicio rápido, puntual y resultado impecable.' : 'Fast arrival, punctual crew, and spotless work.',
        reply: lang === 'fr' ? 'Merci beaucoup Camille ! Heureux d’avoir pu intervenir rapidement.' : lang === 'es' ? '¡Muchas gracias Camille! Encantados de ayudarte.' : 'Thank you Camille! Happy we could get everything sorted fast.',
      },
      {
        name: 'Thomas R.',
        text: lang === 'fr' ? 'Explications claires et tarif respecté. Je recommande.' : lang === 'es' ? 'Explicaciones claras y precio justo. Muy recomendable.' : 'Clear explanations and fair pricing. Highly recommend.',
        reply: lang === 'fr' ? 'Merci Thomas pour votre confiance et vos 5 étoiles !' : lang === 'es' ? '¡Gracias Thomas por tu confianza y las 5 estrellas!' : 'Thanks Thomas for your trust and 5-star review!',
      },
    ];
    return (
      <div className="p-5 min-h-[340px] sm:min-h-[370px] bg-[#F8FAFC] dark:bg-[#0A0F16] flex flex-col justify-between gap-3">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-[#16B8A6]" />
              {lang === 'fr' ? 'Avis & réponses automatisées' : lang === 'es' ? 'Reseñas y respuestas automáticas' : 'Automated Review Inbox'}
            </h3>
            <span className="text-xs font-extrabold text-[#14213D] dark:text-white">4.9 ★</span>
          </div>
          {reviews.map((r) => (
            <div
              key={r.name}
              className="rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0F141D] p-3.5 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#14213D] dark:text-white">{r.name}</span>
                <span className="inline-flex text-amber-400">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="h-3 w-3 fill-current" />
                  ))}
                </span>
              </div>
              <p className="text-[11px] text-[#475569] dark:text-slate-300">{r.text}</p>
              <div className="rounded-lg bg-[#F0FDFA] dark:bg-[#0A2522] border border-[#CCFBF1] dark:border-[#134E4A] px-2.5 py-1.5 text-[10.5px] text-[#0E7A6E] dark:text-teal-300">
                <span className="font-bold">{lang === 'fr' ? 'Réponse prête :' : lang === 'es' ? 'Respuesta lista:' : 'Draft reply:'}</span> {r.reply}
              </div>
            </div>
          ))}
        </div>
        <div className="text-right text-[11px] font-semibold text-[#3B6BFF] dark:text-[#8FB2FF]">
          {lang === 'fr' ? 'Temps de réponse moyen : < 2 min' : lang === 'es' ? 'Tiempo medio de respuesta: < 2 min' : 'Average reply time: < 2 min'}
        </div>
      </div>
    );
  }

  if (kind === 'directories') {
    const dirs = [
      {
        name: lang === 'fr' ? 'Google Business Profile' : lang === 'es' ? 'Perfil de Empresa de Google' : 'Google Business Profile',
        tag: lang === 'fr' ? 'Créé & vérifié' : lang === 'es' ? 'Creado y verificado' : 'Created & live',
        done: true,
      },
      {
        name: lang === 'fr' ? 'Pack lancement (10 annuaires locaux)' : lang === 'es' ? 'Pack inicial (10 directorios locales)' : 'Launch batch (10 local directories)',
        tag: lang === 'fr' ? 'NAP 100 % aligné' : lang === 'es' ? 'NAP 100 % alineado' : '100% NAP synced',
        done: true,
      },
      {
        name: lang === 'fr' ? 'PagesJaunes · Yelp · Apple Maps' : lang === 'es' ? 'Apple Maps · Yelp · Páginas Amarillas' : 'Apple Maps · Yelp · Bing Places',
        tag: lang === 'fr' ? '+2 / semaine' : lang === 'es' ? '+2 / semana' : '+2 / week',
        done: true,
      },
      {
        name: lang === 'fr' ? 'Annuaires métiers & de proximité' : lang === 'es' ? 'Directorios sectoriales locales' : 'Industry & city directories',
        tag: lang === 'fr' ? 'En cours' : lang === 'es' ? 'En curso' : 'Scheduled',
        done: false,
      },
    ];
    return (
      <div className="p-5 min-h-[340px] sm:min-h-[370px] bg-[#F8FAFC] dark:bg-[#0A0F16] flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-[#16B8A6]" />
              {lang === 'fr' ? 'Fiche Google & annuaires locaux' : lang === 'es' ? 'Ficha Google y directorios' : 'GBP Launch & Directories'}
            </h3>
            <span className="rounded-full bg-[#ECFDF5] dark:bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-[#047857] dark:text-emerald-300">
              10 + 2/{lang === 'fr' ? 'sem' : lang === 'es' ? 'sem' : 'wk'}
            </span>
          </div>
          <div className="space-y-2.5">
            {dirs.map((d) => (
              <div
                key={d.name}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0F141D] px-3.5 py-3"
              >
                <span className="flex items-center gap-2.5 text-xs font-semibold text-[#14213D] dark:text-slate-100">
                  {d.done ? (
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                  ) : (
                    <Clock className="h-4 w-4 text-[#3B6BFF] shrink-0" />
                  )}
                  {d.name}
                </span>
                <span className="text-[10px] font-bold text-[#64748B] dark:text-slate-400 whitespace-nowrap">
                  {d.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2.5 text-center text-xs font-bold text-white dark:text-[#0B1426]">
          {lang === 'fr' ? '14 citations actives · 0 incohérence NAP' : lang === 'es' ? '14 citas activas · 0 errores NAP' : '14 active citations · 0 NAP mismatches'}
        </div>
      </div>
    );
  }

  if (kind === 'photos') {
    const gallery = [
      {
        src: ASSETS.heroStorefront,
        label: lang === 'fr' ? 'Façade' : lang === 'es' ? 'Fachada' : 'Storefront',
        score: '96/100',
        owner: true,
      },
      {
        src: ASSETS.phoneBusinessSalon,
        label: lang === 'fr' ? 'Intérieur' : lang === 'es' ? 'Interior' : 'Interior',
        score: '92/100',
        owner: true,
      },
      {
        src: ASSETS.phoneBusinessBistro,
        label: lang === 'fr' ? 'Équipe / Client' : lang === 'es' ? 'Equipo / Cliente' : 'Team / Work',
        score: '88/100',
        owner: false,
      },
    ];
    return (
      <div className="p-5 min-h-[340px] sm:min-h-[370px] bg-[#F8FAFC] dark:bg-[#0A0F16] flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
              <Camera className="h-4 w-4 text-[#3B6BFF]" />
              {lang === 'fr' ? 'Analyse qualité des photos (IA)' : lang === 'es' ? 'Calidad fotográfica (IA)' : 'AI Photo Quality Scoring'}
            </h3>
            <span className="rounded-full bg-[#EEF2FF] dark:bg-blue-500/15 px-2.5 py-0.5 text-[10px] font-bold text-[#3B6BFF] dark:text-blue-300">
              {lang === 'fr' ? 'Score moy. 92' : lang === 'es' ? 'Media 92' : 'Avg. 92/100'}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {gallery.map((img) => (
              <div
                key={img.label}
                className="rounded-xl overflow-hidden border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0F141D]"
              >
                <div className="relative h-28 w-full overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.label}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-1.5 right-1.5 rounded-full bg-[#14213D]/85 px-1.5 py-0.5 text-[9px] font-bold text-[#5EEAD4] tabular-nums">
                    {img.score}
                  </span>
                </div>
                <div className="p-2">
                  <p className="text-[11px] font-bold text-[#14213D] dark:text-white truncate">{img.label}</p>
                  <p className="text-[9.5px] text-[#64748B] dark:text-slate-400">
                    {img.owner
                      ? lang === 'fr' ? 'Propriétaire' : lang === 'es' ? 'Propietario' : 'Owner'
                      : lang === 'fr' ? 'Client' : lang === 'es' ? 'Cliente' : 'Customer'}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0F141D] px-3.5 py-2.5 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#14213D] dark:text-slate-100">
              {lang === 'fr' ? 'Face au Top 10 local' : lang === 'es' ? 'Frente al Top 10 local' : 'Vs. local Top 10'}
            </span>
            <span className="font-bold text-[#16A34A]">
              {lang === 'fr' ? '+24 % de fraîcheur' : lang === 'es' ? '+24 % más recientes' : '+24% fresher gallery'}
            </span>
          </div>
        </div>
        <p className="text-[10.5px] text-[#64748B] dark:text-slate-400">
          {lang === 'fr' ? 'Publication automatique hebdomadaire · Comparaison propriétaire / clients' : lang === 'es' ? 'Publicación semanal automática · Comparativa propia / clientes' : 'Weekly auto-publishing · Owner vs. customer comparison'}
        </p>
      </div>
    );
  }

  if (kind === 'ai-agent') {
    const messages = [
      {
        icon: BellRing,
        color: 'text-[#16A34A]',
        bg: 'bg-[#ECFDF5] dark:bg-emerald-500/15',
        title: lang === 'fr' ? 'WhatsApp · Nouvel avis 5★ reçu' : lang === 'es' ? 'WhatsApp · Nueva reseña 5★' : 'WhatsApp · New 5★ review',
        body: lang === 'fr' ? 'Réponse naturelle prête et publiée en 2 min.' : lang === 'es' ? 'Respuesta natural publicada en 2 min.' : 'Natural reply drafted & posted in 2 min.',
      },
      {
        icon: Bot,
        color: 'text-[#3B6BFF]',
        bg: 'bg-[#EEF2FF] dark:bg-blue-500/15',
        title: lang === 'fr' ? 'Agent IA · Priorité de la semaine' : lang === 'es' ? 'Agente IA · Prioridad semanal' : 'AI Agent · Top weekly action',
        body: lang === 'fr' ? 'Ajouter 2 services locaux pour entrer dans le Top 3 secteur Nord.' : lang === 'es' ? 'Añadir 2 servicios locales para entrar en el Top 3.' : 'Add 2 local services to reach Top 3 in North zone.',
      },
    ];
    return (
      <div className="p-5 min-h-[340px] sm:min-h-[370px] bg-[#F8FAFC] dark:bg-[#0A0F16] flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
              <Bot className="h-4 w-4 text-[#3B6BFF]" />
              {lang === 'fr' ? 'Agent IA & alertes WhatsApp' : lang === 'es' ? 'Agente IA y alertas WhatsApp' : 'AI Agent & WhatsApp Alerts'}
            </h3>
            <span className="rounded-full bg-[#EEF2FF] dark:bg-blue-500/15 px-2.5 py-0.5 text-[10px] font-bold text-[#3B6BFF] dark:text-blue-300">
              100–500/{lang === 'fr' ? 'mois' : lang === 'es' ? 'mes' : 'mo'}
            </span>
          </div>
          <div className="space-y-3">
            {messages.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.title}
                  className="rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0F141D] p-3.5 flex items-start gap-3"
                >
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${m.bg} ${m.color}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#14213D] dark:text-white">{m.title}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#64748B] dark:text-slate-400">{m.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="rounded-xl border border-[#CCFBF1] dark:border-[#134E4A] bg-[#F0FDFA] dark:bg-[#0A2522] px-3.5 py-2.5 text-[11px] font-semibold text-[#0E7A6E] dark:text-teal-300 flex items-center justify-between">
          <span>{lang === 'fr' ? 'Rapport hebdo WhatsApp & e-mail' : lang === 'es' ? 'Informe semanal WhatsApp y email' : 'Weekly WhatsApp & Email digest'}</span>
          <CheckCircle2 className="h-4 w-4 shrink-0" />
        </div>
      </div>
    );
  }

  // Reports
  const metrics = [
    { label: lang === 'fr' ? 'Appels entrants' : lang === 'es' ? 'Llamadas' : 'Calls', val: '+38%', up: true },
    { label: lang === 'fr' ? 'Itinéraires Maps' : lang === 'es' ? 'Rutas Maps' : 'Directions', val: '+52%', up: true },
    { label: lang === 'fr' ? 'Nouveaux avis' : lang === 'es' ? 'Reseñas nuevas' : 'New reviews', val: '+24', up: true },
  ];
  return (
    <div className="p-5 min-h-[340px] sm:min-h-[370px] bg-[#F8FAFC] dark:bg-[#0A0F16] flex flex-col justify-between gap-4">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
            <FileBarChart2 className="h-4 w-4 text-[#3B6BFF]" />
            {lang === 'fr' ? 'Rapport SEO local mensuel' : lang === 'es' ? 'Informe SEO local mensual' : 'Monthly Local SEO Report'}
          </h3>
          <span className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-[#242C38] bg-white dark:bg-[#0F141D] px-2.5 py-1 text-[10px] font-semibold text-[#14213D] dark:text-slate-200">
            <Download className="h-3 w-3" /> PDF
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0F141D] p-3 text-center"
            >
              <p className="font-display text-lg font-extrabold text-[#16A34A] tabular-nums">{m.val}</p>
              <p className="mt-0.5 text-[10px] font-medium text-[#64748B] dark:text-slate-400">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Clean SVG progress trend */}
        <div className="rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0F141D] p-3.5">
          <p className="text-[10px] font-semibold text-[#64748B] dark:text-slate-400 mb-2">
            {lang === 'fr' ? 'Évolution de la visibilité locale (6 mois)' : lang === 'es' ? 'Evolución de visibilidad local (6 meses)' : 'Local visibility trend (6 months)'}
          </p>
          <svg viewBox="0 0 320 90" className="w-full h-24" fill="none" aria-hidden="true">
            <path d="M0 72H320M0 44H320M0 16H320" className="stroke-[#E5EAF1] dark:stroke-[#1D232D]" strokeDasharray="3 4" />
            <path
              d="M10 74 C60 66, 95 54, 145 48 C195 42, 235 28, 310 14 L310 86 L10 86 Z"
              fill="#3B6BFF"
              fillOpacity="0.12"
            />
            <path
              d="M10 74 C60 66, 95 54, 145 48 C195 42, 235 28, 310 14"
              stroke="#3B6BFF"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {[
              [10, 74],
              [95, 55],
              [180, 42],
              [245, 27],
              [310, 14],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#3B6BFF" />
            ))}
          </svg>
        </div>
      </div>
      <p className="text-[10.5px] text-[#64748B] dark:text-slate-400">
        {lang === 'fr' ? 'Aperçu illustratif · Prêt à partager en marque blanche' : lang === 'es' ? 'Vista ilustrativa · Listo para compartir con tu marca' : 'Illustrative preview · Ready to share white-labeled'}
      </p>
    </div>
  );
}

interface ManagedSeoShowcaseProps {
  lang: Lang;
}

export function ManagedSeoShowcase({ lang }: ManagedSeoShowcaseProps) {
  const [activeTab, setActiveTab] = useState<SeoTabId>('manage');
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [previewIdx, setPreviewIdx] = useState<number>(0);

  const items = ACCORDION_DATA[activeTab];
  const currentItem = items[previewIdx] || items[0];

  const handleTabChange = (tabId: SeoTabId) => {
    setActiveTab(tabId);
    setOpenIdx(null);
    setPreviewIdx(0);
  };

  const handleRowClick = (idx: number) => {
    setPreviewIdx(idx);
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  const { ref, visible } = useRevealOnScroll(0.14);

  return (
    <section
      ref={ref}
      id="managed-seo-showcase"
      className="relative overflow-hidden bg-white border-b border-[#E5EAF1]"
    >
      <SectionBackdrop variant="white" withBeams />
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-12 sm:py-16">
        <SectionOrnament visible={visible} align="center" />
        <h2
          className={`mx-auto max-w-4xl text-center font-display text-lg sm:text-xl lg:text-[22px] font-bold leading-relaxed tracking-tight text-[#14213D] dark:text-white ${
            visible ? 'lb-headline-enter-right' : 'opacity-0'
          }`}
        >
          {t(UI_COPY.home.managedSeoBanner, lang)}
        </h2>

        {/* Manage / Optimize / Grow pill tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {UI_COPY.home.managedSeoTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                aria-pressed={isActive}
                className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'border-[#3B6BFF] bg-white text-[#3B6BFF] dark:border-[#618EFF] dark:bg-[#0A0C10] dark:text-[#7BA3FF]'
                    : 'border-[#CBD5E1] bg-white text-[#14213D] hover:border-[#94A3B8] dark:border-[#2F3848] dark:bg-[#0A0C10] dark:text-slate-200 dark:hover:border-[#475569]'
                }`}
              >
                {t(tab.label, lang)}
              </button>
            );
          })}
        </div>

        {/* 2-Column Accordion + Branded Preview Card */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Accordion List */}
          <div className="lg:col-span-6 space-y-1">
            {items.map((item, idx) => {
              const isOpen = openIdx === idx;
              const isSelected = previewIdx === idx;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl transition-colors ${
                    isOpen ? 'bg-[#F7F9FC] dark:bg-[#11161F]' : 'hover:bg-[#F7F9FC]/70 dark:hover:bg-[#11161F]/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleRowClick(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left"
                  >
                    <span
                      className={`font-display text-[15px] sm:text-base leading-snug transition-colors ${
                        isSelected && isOpen
                          ? 'text-[#3B6BFF] dark:text-[#8FB2FF]'
                          : 'text-[#14213D] dark:text-slate-100'
                      }`}
                    >
                      <strong className="font-extrabold">{t(item.lead, lang)}</strong>{' '}
                      <span className="font-medium text-[#334155] dark:text-slate-300">
                        {t(item.rest, lang)}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#3B6BFF] dark:text-[#8FB2FF]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    item.richDetails ? (
                      <div className="px-4 pb-5 -mt-1 space-y-3.5 text-sm leading-relaxed text-[#64748B] dark:text-slate-400 animate-fade-up">
                        <div>
                          <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#14213D] dark:text-white">
                            {t(item.richDetails.heading, lang)}
                          </h3>
                          <p className="mt-1.5">{t(item.richDetails.intro, lang)}</p>
                        </div>
                        <div>
                          <h4 className="font-display text-[13.5px] font-bold text-[#14213D] dark:text-slate-100">
                            {t(item.richDetails.subHeading, lang)}
                          </h4>
                          <p className="mt-1">{t(item.richDetails.subBody, lang)}</p>
                        </div>
                        <div>
                          <h4 className="font-display text-[13.5px] font-bold text-[#14213D] dark:text-slate-100">
                            {t(item.richDetails.listTitle, lang)}
                          </h4>
                          <ul className="mt-2 space-y-1.5">
                            {item.richDetails.bullets.map((b) => (
                              <li key={b.bold.en} className="flex items-start gap-2">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16B8A6]" />
                                <span>
                                  <strong className="font-semibold text-[#14213D] dark:text-slate-100">
                                    {t(b.bold, lang)}
                                  </strong>{' '}
                                  {t(b.text, lang)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : (
                      <p className="px-4 pb-4 -mt-1 text-sm leading-relaxed text-[#64748B] dark:text-slate-400 animate-fade-up">
                        {t(item.desc, lang)}
                      </p>
                    )
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Branded LocalBoost Preview Card */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0D1117] shadow-[0_20px_50px_rgba(20,33,61,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)] overflow-hidden">
              <LocalBoostMockHeader lang={lang} />
              <div key={`${activeTab}-${currentItem.mockup}`} className="animate-fade-up">
                {currentItem.mockup === 'position-map' ? (
                  <PositionMapPreview lang={lang} />
                ) : (
                  <SecondaryMockup kind={currentItem.mockup} lang={lang} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
