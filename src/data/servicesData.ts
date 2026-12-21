import type { ServiceData } from '../types/site';
import { ASSETS } from './assets';

export const SERVICES_DATA: ServiceData[] = [
  {
    id: 'local-seo-gmb',
    order: '01',
    navLabel: {
      en: 'Local SEO & Reviews',
      fr: 'SEO Local & Avis',
      es: 'SEO Local y Reseñas',
    },
    shortTitle: {
      en: 'Local SEO, GMB Visibility & Review Management',
      fr: 'SEO Local, Visibilité GMB & Gestion des avis',
      es: 'SEO Local, Perfil Google y Gestión de Reseñas',
    },
    kicker: {
      en: 'Service 01 · Local Search & Reputation',
      fr: 'Service 01 · Visibilité locale & réputation',
      es: 'Servicio 01 · Visibilidad local y reputación',
    },
    headline: {
      en: 'Get found first on Google Maps and AI answers — backed by 5-star reviews.',
      fr: 'Soyez trouvé en premier sur Google Maps et les IA — soutenu par des avis 5 étoiles.',
      es: 'Aparece primero en Google Maps y en respuestas de IA — con reseñas de 5 estrellas.',
    },
    subheadline: {
      en: 'Combine active Google Business Profile management, 116-factor local audits, geo-grid rank tracking, AI engine visibility, competitor monitoring, and automated review workflows for home services and local businesses.',
      fr: 'Réunissez la gestion active de votre fiche Google, l’audit SEO local 116 facteurs, la carte de classement, la visibilité IA, la veille concurrentielle et l’automatisation des avis — pour entreprises de services à domicile et commerces locaux.',
      es: 'Combina la gestión semanal de tu perfil de Google, auditoría de 116 factores, mapa de posiciones, visibilidad IA y reseñas automatizadas para servicios a domicilio y negocios locales.',
    },
    image: ASSETS.blogStreetfront,
    imageAlt: {
      en: 'Local business storefront corner at golden hour symbolizing neighborhood search visibility',
      fr: 'Façade de commerce local à l’heure dorée symbolisant la visibilité de proximité',
      es: 'Fachada de negocio local al atardecer simbolizando visibilidad en el barrio',
    },
    metrics: [
      { value: '116', label: { en: 'Audit factors across 9 categories', fr: 'Facteurs d’audit (9 catégories)', es: 'Factores en 9 categorías' } },
      { value: '49 pts', label: { en: 'Geo-grid map scanning', fr: 'Grille de classement locale', es: 'Cuadrícula geográfica' } },
      { value: '4 AI', label: { en: 'Engines monitored (demo)', fr: 'Moteurs IA suivis (démo)', es: 'Motores IA (demo)' } },
      { value: '50', label: { en: 'Scheduled Google Posts ahead', fr: 'Posts Google planifiables', es: 'Posts programables' } },
    ],
    benefits: [
      { en: '116-factor prioritized audit across GBP, reviews, photos, posts, SERP, site, crawl, backlinks & citations', fr: 'Audit priorisé sur 116 facteurs : fiche, avis, photos, posts, SERP, site, crawl, backlinks et citations', es: 'Auditoría priorizada de 116 factores en 9 categorías clave' },
      { en: 'One-time deep optimization of categories, services, products, attributes, hours, and Q&A', fr: 'Optimisation en profondeur ponctuelle : catégories, services, produits, attributs, horaires et Q&A', es: 'Optimización profunda inicial de categorías, servicios, productos y Q&A' },
      { en: 'AI-driven weekly Google Posts, photo quality scoring, review replies, and competitor alerts', fr: 'Posts Google hebdomadaires par IA, analyse photo, réponses avis et alertes concurrents', es: 'Posts semanales por IA, calidad de fotos, respuestas y alertas de competencia' },
    ],
    features: [
      {
        group: 'visibility',
        title: { en: 'Prospecting Tool', fr: 'Outil de prospection', es: 'Herramienta de prospección' },
        description: {
          en: 'Identify local businesses missing categories, fresh photos, or reviews and generate an instant diagnostic summary for outreach.',
          fr: 'Détectez les établissements locaux sous-optimisés et générez une synthèse claire de leurs leviers de progression pour votre prospection.',
          es: 'Detecta negocios locales con carencias en su perfil y genera resúmenes de diagnóstico listos para prospección.',
        },
        highlights: [
          { en: 'Opportunity score by city & trade', fr: 'Score d’opportunité par ville et métier', es: 'Puntuación por ciudad y sector' },
          { en: 'Shareable diagnostic briefs', fr: 'Synthèses prêtes à partager', es: 'Informes listos para compartir' },
        ],
      },
      {
        group: 'visibility',
        title: { en: 'Local SEO Audit — 116 Factors', fr: 'Audit SEO local — 116 facteurs', es: 'Auditoría SEO Local — 116 factores' },
        description: {
          en: '9 categories analyzed — GBP, reviews, photos, posts, SERP, website, technical crawl, backlinks, and local citations — benchmarked against your top local competitors.',
          fr: '9 catégories analysées — fiche, avis, photos, posts, SERP, site web, crawl, backlinks et citations locales — comparées aux leaders de votre zone.',
          es: '9 categorías analizadas y comparadas con los líderes locales, cada una con acción prioritaria paso a paso.',
        },
        highlights: [
          { en: '9 audited SEO categories', fr: '9 catégories analysées', es: '9 categorías evaluadas' },
          { en: 'Prioritized fix order & AI guidance', fr: 'Corrections priorisées guidées par IA', es: 'Prioridades guiadas por IA' },
        ],
      },
      {
        group: 'visibility',
        title: { en: 'Geo-Grid Rank Tracking Map', fr: 'Carte de classement Google Maps', es: 'Mapa de posiciones Google Maps' },
        description: {
          en: 'See your exact Google Maps ranking street by street around your shop, track position history, and inspect competitors at every single pin.',
          fr: 'Votre position Google Maps quartier par quartier, avec suivi quotidien automatique, historique et concurrents visibles à chaque point.',
          es: 'Tu posición barrio a barrio con seguimiento automático, historial y competidores en cada punto del mapa.',
        },
        highlights: [
          { en: 'Automated daily/weekly grid scans', fr: 'Suivi quotidien automatique', es: 'Escaneo diario automático' },
          { en: 'Competitor overlay on every pin', fr: 'Concurrents visibles à chaque point', es: 'Competencia visible por punto' },
        ],
      },
      {
        group: 'visibility',
        title: { en: 'One-Time Deep Profile Optimization', fr: 'Optimisation en profondeur ponctuelle', es: 'Optimización profunda inicial' },
        description: {
          en: 'Complete rebuild of your Google Business Profile aligned with what Google rewards: primary & secondary categories, services, products, attributes, hours, and Q&A.',
          fr: 'Reconstruction complète de votre fiche selon les critères valorisés par Google : services, produits, catégories, attributs, horaires et questions-réponses dès la première semaine.',
          es: 'Reconstrucción integral de tu perfil desde la primera semana: servicios, productos, categorías, atributos y Q&A.',
        },
        highlights: [
          { en: 'Full profile rebuild in week 1', fr: 'Optimisation livrée dès la semaine 1', es: 'Lista en la primera semana' },
          { en: 'Structured services & Q&A catalog', fr: 'Catalogue services et Q&A complet', es: 'Catálogo de servicios y Q&A' },
        ],
      },
      {
        group: 'visibility',
        title: { en: 'AI Visibility (ChatGPT, Claude, Perplexity, Gemini)', fr: 'Visibilité IA (4 moteurs)', es: 'Visibilidad en IA (4 motores)' },
        description: {
          en: 'Track whether customers asking AI assistants for your service hear your business name first — measure mention rate, position, and custom prompts.',
          fr: 'Vérifiez si votre établissement est recommandé par ChatGPT, Claude, Perplexity et Gemini sur vos requêtes locales et suivez votre taux de mention.',
          es: 'Comprueba si ChatGPT, Claude, Perplexity y Gemini recomiendan tu negocio en las consultas locales clave.',
        },
        highlights: [
          { en: '4 AI engines structured monitoring', fr: '4 moteurs IA testés', es: '4 motores IA evaluados' },
          { en: 'Custom industry prompts', fr: 'Prompts personnalisés', es: 'Prompts personalizados' },
        ],
      },
      {
        group: 'visibility',
        title: { en: 'Weekly Google Posts, Blog & Social Planner', fr: 'Google Posts, Blog & Planificateur social', es: 'Google Posts, Blog y Planificador' },
        description: {
          en: 'Learn your brand tone from your website, generate posts with text and visuals, schedule up to 50 Google Posts ahead, and publish fresh weekly blog updates.',
          fr: 'Générez textes et images adaptés à votre ton éditorial, planifiez jusqu’à 50 Google Posts à l’avance et maintenez un rythme actif sur blog et réseaux sociaux.',
          es: 'Genera texto e imágenes con tu tono editorial, programa hasta 50 Google Posts y mantén actividad constante.',
        },
        highlights: [
          { en: 'Up to 50 scheduled posts', fr: 'Jusqu’à 50 posts planifiés', es: 'Hasta 50 posts programados' },
          { en: 'Active weekly freshness signals', fr: 'Signaux d’activité hebdomadaires', es: 'Actividad semanal constante' },
        ],
      },
      {
        group: 'visibility',
        title: { en: 'Competitor Monitoring & Photo AI', fr: 'Veille concurrentielle & Photos IA', es: 'Vigilancia y Fotos IA' },
        description: {
          en: 'Detect competitor review spikes, new photos, category shifts, and rank changes. AI evaluates your photo quality and compares owner vs. customer uploads.',
          fr: 'Détectez automatiquement chaque mouvement des concurrents (avis, photos, catégories, positions) et optimisez la qualité visuelle de votre fiche.',
          es: 'Detecta cambios de tus competidores y mejora la calidad visual de tu perfil frente al top 10 local.',
        },
        highlights: [
          { en: 'Signal-by-signal comparison', fr: 'Comparaison fiche à fiche', es: 'Comparativa señal por señal' },
          { en: 'Photo quality scoring & alerts', fr: 'Analyse qualité photo par IA', es: 'Puntuación de calidad fotográfica' },
        ],
      },
      {
        group: 'visibility',
        title: { en: 'AI Assistant & Weekly/Monthly Reports', fr: 'Assistant IA & Rapports hebdo/mensuels', es: 'Asistente IA e Informes' },
        description: {
          en: 'Your AI co-pilot cross-references ranking, audit, reviews, and competitor data to recommend exact next steps — accompanied by clear weekly logs and monthly reports.',
          fr: 'Votre assistant IA croise toutes vos données pour dicter les priorités action par action, avec rapports hebdomadaires et mensuels lisibles.',
          es: 'Un copiloto IA cruza rankings, auditoría y reseñas para guiar cada acción junto a informes semanales y mensuales.',
        },
        highlights: [
          { en: 'Action plans based on real gaps', fr: 'Plan d’action basé sur vos données', es: 'Planes basados en brechas reales' },
          { en: 'Transparent weekly activity log', fr: 'Journal hebdomadaire et mensuel', es: 'Registro semanal y mensual' },
        ],
      },
      {
        group: 'reviews',
        title: { en: 'Automated AI Review Replies', fr: 'Réponses IA automatisées aux avis', es: 'Respuestas automáticas con IA' },
        description: {
          en: 'Every positive review receives a natural, personalized reply in your brand voice, saving hours while signaling active care to Google and prospective clients.',
          fr: 'Nous répondons à vos avis positifs grâce à une IA au ton naturel et humain qui renforce votre réputation et montre à Google un profil actif.',
          es: 'Cada reseña positiva recibe una respuesta natural y personalizada que ahorra tiempo y refuerza tu reputación.',
        },
        highlights: [
          { en: 'Tone matched to your business', fr: 'Ton éditorial naturel et personnalisé', es: 'Tono natural adaptado a tu marca' },
          { en: 'Always-on response consistency', fr: 'Réactivité constante sur chaque avis', es: 'Constancia en cada respuesta' },
        ],
      },
      {
        group: 'reviews',
        title: { en: 'Review Reactivation & Smart Messaging', fr: 'Réactivation d’avis & Messagerie intelligente', es: 'Reactivación y Mensajería inteligente' },
        description: {
          en: 'Turn past happy customers into fresh 5-star reviews through friendly, proven outreach sequences and dynamic follow-ups tailored to clicks and replies.',
          fr: 'Envoyez des messages amicaux à vos anciens clients satisfaits (~10 % de conversion constatée sur ce modèle) avec relances dynamiques selon l’ouverture ou le clic.',
          es: 'Convierte clientes pasados en nuevas reseñas de 5 estrellas con secuencias probadas y seguimientos dinámicos.',
        },
        highlights: [
          { en: 'Custom image requests with client name', fr: 'Images personnalisées avec prénom client', es: 'Imágenes personalizadas con nombre' },
          { en: 'Dynamic click/reply follow-ups', fr: 'Suivis dynamiques intelligents', es: 'Seguimientos según interacción' },
        ],
      },
      {
        group: 'reviews',
        title: { en: 'Negative Review Handling & Disputes', fr: 'Gestion des avis négatifs & contestations', es: 'Gestión de reseñas negativas y disputas' },
        description: {
          en: 'Draft measured, professional responses to difficult feedback and formally flag and dispute reviews that violate Google policy guidelines.',
          fr: 'Rédaction soignée de vos réponses sensibles, accompagnement de la situation, signalement et contestation des avis contraires aux règles de Google.',
          es: 'Redacción profesional ante críticas y reporte/disputa de reseñas que incumplen políticas de Google.',
        },
        highlights: [
          { en: 'Policy-violation dispute workflow', fr: 'Procédure de contestation Google', es: 'Flujo de disputa de políticas' },
          { en: 'De-escalation response templates', fr: 'Réponses calmes et protectrices', es: 'Plantillas de respuesta serena' },
        ],
      },
      {
        group: 'reviews',
        title: { en: 'Review-to-Social Posts & Website Widgets', fr: 'Avis sur réseaux sociaux & Widgets site web', es: 'Reseñas en redes y Widgets web' },
        description: {
          en: 'Automatically turn your best 5-star reviews into branded social feed and story visuals, and embed lightweight live review widgets directly on your website.',
          fr: 'Transformez chaque avis 5 étoiles en visuel impactant pour vos feeds et stories, et intégrez des widgets d’avis modernes sur votre site.',
          es: 'Convierte tus mejores reseñas en publicaciones visuales y muéstralas con widgets ligeros en tu web.',
        },
        highlights: [
          { en: 'Feed & vertical story layouts', fr: 'Formats feed et stories verticales', es: 'Formatos feed y stories' },
          { en: 'Copy-ready embeddable widgets', fr: 'Widgets faciles à intégrer', es: 'Widgets fáciles de insertar' },
        ],
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Launch Week', fr: 'Semaine de lancement', es: 'Semana de lanzamiento' }, desc: { en: 'Deep profile rebuild, initial 116-factor audit, and review reactivation kickoff.', fr: 'Audit 116 facteurs, reconstruction complète de la fiche et lancement de la réactivation.', es: 'Auditoría inicial, optimización profunda y reactivación de reseñas.' } },
      { step: '02', title: { en: 'Automation On', fr: 'Mise en route auto', es: 'Automatización activa' }, desc: { en: 'Weekly Google Posts, dynamic review follow-ups, and AI response rules activated.', fr: 'Activation des Google Posts hebdo, relances dynamiques et réponses IA.', es: 'Activación de posts semanales, seguimientos y respuestas IA.' } },
      { step: '03', title: { en: 'Every Week', fr: 'Chaque semaine', es: 'Cada semana' }, desc: { en: 'Fresh posts, photos, answered reviews, negative review watch, and concise activity log.', fr: 'Nouveaux posts, photos, avis traités, veille négative et rapport d’activité.', es: 'Nuevos posts, fotos, reseñas respondidas y registro semanal.' } },
      { step: '04', title: { en: 'Every Month', fr: 'Chaque mois', es: 'Cada mes' }, desc: { en: 'Geo-grid movement report, AI mention benchmark, and updated action plan.', fr: 'Rapport mensuel de positions, visibilité IA et plan d’action ajusté.', es: 'Informe de rankings, menciones IA y plan mensual optimizado.' } },
    ],
    faqs: [
      {
        q: { en: 'How many factors does the Local SEO audit evaluate?', fr: 'Combien de facteurs l’audit SEO local analyse-t-il ?', es: '¿Cuántos factores evalúa la auditoría local?' },
        a: { en: '116 factors across 9 categories: Google Business Profile, reviews, photos, posts, local SERP, website on-page, technical crawl, backlinks, and local citations.', fr: '116 facteurs répartis sur 9 catégories : fiche Google, avis, photos, posts, SERP, site web, crawl, backlinks et citations locales.', es: '116 factores divididos en 9 categorías clave.' },
      },
      {
        q: { en: 'Do I need API credentials to track live rankings and AI engines?', fr: 'Faut-il des accès API pour activer le suivi en temps réel ?', es: '¿Se requieren credenciales API para seguimiento en vivo?' },
        a: { en: 'Yes. In production, Google Business Profile API, Maps Platform, and AI search providers require authorized server-side keys. This showcase shows clearly labeled demonstration interfaces.', fr: 'Oui. En production, les connecteurs Google Maps, GBP et moteurs IA s’activent via des clés sécurisées côté serveur. Cet aperçu utilise des données de démonstration.', es: 'Sí. En producción las conexiones externas usan claves seguras en servidor. Esta vista muestra datos demo.' },
      },
    ],
  },
  {
    id: 'websites',
    order: '02',
    navLabel: {
      en: 'PRO & 3D Websites',
      fr: 'Sites Web PRO & 3D',
      es: 'Webs PRO y 3D',
    },
    shortTitle: {
      en: 'PRO & 3D Conversion Websites',
      fr: 'Sites Web PRO & 3D orientés réservation',
      es: 'Sitios Web PRO y 3D para Reservas',
    },
    kicker: {
      en: 'Service 02 · High-Converting Web Design',
      fr: 'Service 02 · Conception web orientée clients',
      es: 'Servicio 02 · Diseño web orientado a conversión',
    },
    headline: {
      en: 'Your website should book jobs — not just sit online.',
      fr: 'Votre site web doit réserver des clients — pas juste exister.',
      es: 'Tu sitio web debe conseguir clientes — no solo estar en línea.',
    },
    subheadline: {
      en: 'Custom PRO & 3D websites engineered for local service pros: instant quote triggers, click-to-call, day-1 SEO architecture, CRM lead sync, and unlimited revisions in 48 business hours.',
      fr: 'Des sites PRO & 3D sur mesure pour les professionnels locaux : devis instantané, clic-pour-appeler, SEO dès le premier jour, liaison CRM et révisions illimitées sous 48h ouvrables.',
      es: 'Webs PRO y 3D a medida: presupuesto instantáneo, clic para llamar, SEO desde el día 1, integración CRM y revisiones ilimitadas en 48h laborables.',
    },
    image: ASSETS.websitesStudio,
    imageAlt: {
      en: 'Minimalist modern studio desk featuring an architectural computer workstation',
      fr: 'Bureau de studio moderne minimaliste avec poste de travail élégant',
      es: 'Escritorio de estudio minimalista con estación de trabajo moderna',
    },
    metrics: [
      { value: '48h', label: { en: 'Unlimited revisions SLA', fr: 'Révisions illimitées en 48h', es: 'Revisiones ilimitadas en 48h' } },
      { value: '15–40', label: { en: 'SEO-structured pages', fr: 'Pages structurées SEO', es: 'Páginas SEO incluidas' } },
      { value: 'Day 1', label: { en: 'Local SEO foundations', fr: 'Socle SEO dès le jour 1', es: 'SEO desde el día 1' } },
      { value: 'Locked', label: { en: 'Monthly rate guarantee', fr: 'Tarif mensuel garanti', es: 'Precio mensual garantizado' } },
    ],
    benefits: [
      { en: 'Built to convert: quote buttons, click-to-call, and lead forms above the fold on every page', fr: 'Conçu pour réserver : devis instantané, clic-pour-appeler et formulaire en haut de page', es: 'Botón de presupuesto, clic para llamar y formulario visible en cada página' },
      { en: 'Direct CRM synchronization so no web inquiry ever sits forgotten in an inbox', fr: 'Compatible CRM : vos formulaires envoient automatiquement chaque prospect dans votre CRM', es: 'Integración directa con CRM para capturar cada lead' },
      { en: 'No long-term lock-in, cancel anytime, and your locked monthly rate never creeps up', fr: 'Annulation à tout moment, sans contrat bloquant et tarif garanti sans augmentation', es: 'Cancela cuando quieras y mantén tu tarifa mensual fija' },
    ],
    features: [
      {
        group: 'core',
        title: { en: 'PRO & Optional 3D Visual Experience', fr: 'Design PRO & option 3D immersive', es: 'Diseño PRO y experiencia 3D' },
        description: {
          en: 'Stand out as the obvious choice in town with bespoke layouts, fast mobile performance, and subtle interactive 3D showcase sections where relevant.',
          fr: 'Un design haut de gamme et personnalisé qui fait de vous le choix évident sur votre ville, avec des modules visuels 3D optionnels ultra-fluides.',
          es: 'Un diseño premium que te convierte en la opción evidente en tu ciudad, con secciones 3D opcionales optimizadas.',
        },
        highlights: [
          { en: 'Bespoke visual identity', fr: 'Identité visuelle sur mesure', es: 'Identidad visual a medida' },
          { en: 'Fast Core Web Vitals targets', fr: 'Performance mobile optimisée', es: 'Rendimiento móvil óptimo' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Built to Book Jobs', fr: 'Conçu pour réserver des prestations', es: 'Diseñado para reservar trabajos' },
        description: {
          en: 'Every landing page keeps an instant quote button, click-to-call trigger, or appointment form immediately visible without hunting.',
          fr: 'Bouton de devis instantané, fonction « cliquer pour appeler » ou formulaire de contact placés au-dessus de la ligne de flottaison sur chaque page.',
          es: 'Botones de reserva, llamada directa y formularios visibles sin desplazarse en cada página.',
        },
        highlights: [
          { en: 'Above-the-fold conversion layout', fr: 'Conversion visible dès l’arrivée', es: 'Conversión en primer pantallazo' },
          { en: 'SMS instant lead alerts', fr: 'Alertes SMS nouveaux prospects', es: 'Alertas SMS por nuevo lead' },
        ],
      },
      {
        group: 'core',
        title: { en: 'SEO Foundations From Day 1', fr: 'Les bases du SEO dès le premier jour', es: 'Fundamentos SEO desde el día 1' },
        description: {
          en: 'Dedicated service and city pages, clean heading hierarchies, LocalBusiness JSON-LD schema, and Search Console readiness.',
          fr: 'Chaque page est structurée pour optimiser le référencement de vos services et de vos villes avec balisage sémantique et schéma local.',
          es: 'Páginas por servicio y ciudad con estructura semántica limpia y datos estructurados locales.',
        },
        highlights: [
          { en: 'Service + city landing architecture', fr: 'Pages services et villes dédiées', es: 'Arquitectura servicio + ciudad' },
          { en: 'Schema & technical indexing setup', fr: 'Schéma local et indexation propre', es: 'Esquema y preparación de indexación' },
        ],
      },
      {
        group: 'core',
        title: { en: 'CRM Compatible & Live Review Widgets', fr: 'Compatible CRM & Widgets d’avis', es: 'Compatible CRM y Widgets de reseñas' },
        description: {
          en: 'Embed your existing booking/quote form or push leads automatically into LocalBoost CRM while displaying fresh 5-star reviews.',
          fr: 'Intégrez vos formulaires existants ou envoyez automatiquement les prospects vers votre CRM tout en affichant vos derniers avis 5 étoiles.',
          es: 'Conecta formularios directamente a tu CRM y muestra tus mejores reseñas en tiempo real.',
        },
        highlights: [
          { en: 'Direct lead routing', fr: 'Envoi automatique des leads', es: 'Envío automático de leads' },
          { en: 'Built-in review showcase blocks', fr: 'Blocs d’avis intégrés', es: 'Bloques de reseñas integrados' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Unlimited Revisions in 48 Business Hours', fr: 'Révisions illimitées en 48h ouvrables', es: 'Revisiones ilimitadas en 48h' },
        description: {
          en: 'Request photo swaps, price updates, copy adjustments, or color refinements anytime and see them live within two business days.',
          fr: 'Modifications de photos, textes, offres et couleurs : demandez-les, elles sont mises en ligne sous deux jours ouvrables.',
          es: 'Solicita cambios de fotos, textos o colores y los verás publicados en 48 horas laborables.',
        },
        highlights: [
          { en: 'No per-edit hourly bills', fr: 'Aucune facturation à la retouche', es: 'Sin costes extra por cambios' },
          { en: 'Dedicated update workflow', fr: 'Suivi clair de vos demandes', es: 'Seguimiento ágil de solicitudes' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Cancel Anytime · Price Locked Forever', fr: 'Sans engagement · Prix garanti', es: 'Cancela cuando quieras · Precio fijo' },
        description: {
          en: 'Start monthly with no upfront build shock, or buy outright and own your website immediately. Your monthly subscription rate stays locked.',
          fr: 'Sans contrat bloquant, résiliation possible à tout moment et votre tarif mensuel ne subit aucune augmentation cachée.',
          es: 'Sin permanencia y con tu tarifa mensual protegida contra subidas, o compra directa de la web.',
        },
        highlights: [
          { en: 'Monthly or outright ownership', fr: 'Mensuel ou achat complet', es: 'Pago mensual o compra directa' },
          { en: 'Optional Site Booster (+2 SEO pages/mo)', fr: 'Option Site Booster (+2 pages SEO/mois)', es: 'Opción Site Booster (+2 páginas/mes)' },
        ],
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Brief & Brand', fr: 'Brief & identité', es: 'Brief y marca' }, desc: { en: 'Services, cities, colors, photos, and CRM form connection gathered once.', fr: 'Collecte unique de vos services, villes, photos et préférences.', es: 'Recopilamos tus servicios, ciudades, fotos y marca.' } },
      { step: '02', title: { en: 'First Draft (7 Days)', fr: 'Version V1 (7 jours)', es: 'Borrador V1 (7 días)' }, desc: { en: 'We design the complete preview before asking for long-term commitment.', fr: 'Première version complète présentée sous 7 jours.', es: 'Presentamos una primera versión completa en 7 días.' } },
      { step: '03', title: { en: 'Go Live & Connect', fr: 'Mise en ligne & CRM', es: 'Publicación y CRM' }, desc: { en: 'Domain, SSL, Search Console indexing, and CRM lead hooks activated.', fr: 'Nom de domaine, SSL, indexation SEO et connexion CRM activés.', es: 'Dominio, SSL, indexación y conexión CRM.' } },
      { step: '04', title: { en: 'Ongoing Growth', fr: 'Évolution continue', es: 'Crecimiento continuo' }, desc: { en: 'Unlimited 48h edits plus optional Site Booster adding 2 fresh SEO pages/month.', fr: 'Retouches sous 48h et option Site Booster (+2 pages SEO/mois).', es: 'Cambios en 48h y opción Site Booster (+2 páginas SEO/mes).' } },
    ],
    faqs: [
      {
        q: { en: 'Can I pay monthly or buy the website outright?', fr: 'Puis-je payer au mois ou acheter le site directement ?', es: '¿Puedo pagar mensualmente o comprar la web?' },
        a: { en: 'Both options are supported on Starter (15 pages), Standard (20 pages), and Scale (40 pages). Monthly plans include hosting, security, and 48h revisions.', fr: 'Les deux options sont disponibles sur Starter (15 pages), Standard (20 pages) et Scale (40 pages), avec hébergement, sécurité et révisions 48h inclus.', es: 'Ambas opciones están disponibles en Starter, Standard y Scale.' },
      },
      {
        q: { en: 'What is the Site Booster add-on?', fr: 'Qu’est-ce que l’option Site Booster ?', es: '¿Qué incluye el complemento Site Booster?' },
        a: { en: 'Two new SEO-optimized service or city landing pages written and published every month to steadily widen your local organic footprint.', fr: '2 nouvelles pages optimisées SEO rédigées et publiées chaque mois pour couvrir davantage de services et de quartiers.', es: '2 nuevas páginas SEO mensuales para ampliar tu cobertura local.' },
      },
    ],
  },
  {
    id: 'ai-communication',
    order: '03',
    navLabel: {
      en: 'AI Communication',
      fr: 'IA Vocale & Appels',
      es: 'Comunicación IA',
    },
    shortTitle: {
      en: 'AI Communication & Call Management',
      fr: 'Communication IA & Gestion des appels',
      es: 'Comunicación IA y Gestión de Llamadas',
    },
    kicker: {
      en: 'Service 03 · 24/7 Local Reception',
      fr: 'Service 03 · Accueil client 24h/24',
      es: 'Servicio 03 · Recepción 24/7',
    },
    headline: {
      en: 'Never lose a booking to a missed call or late DM again.',
      fr: 'Ne perdez plus aucun rendez-vous à cause d’un appel manqué.',
      es: 'No pierdas más reservas por llamadas perdidas o mensajes tardíos.',
    },
    subheadline: {
      en: 'Four synchronized communication channels engineered for home service crews (HVAC, plumbing, electrical, roofing, cleaning), salons, barbers, and clinics whose hands are full when customers call.',
      fr: 'Quatre canaux synchronisés pensés pour les équipes de services à domicile (plomberie, clim, électricité, toiture, ménage), salons, barbiers et praticiens occupés lorsque les clients appellent.',
      es: 'Cuatro canales sincronizados para profesionales de servicios a domicilio (fontanería, HVAC, electricidad, limpieza), salones y clínicas cuando entran llamadas.',
    },
    image: ASSETS.aiVoiceDesk,
    imageAlt: {
      en: 'Smartphone and earbuds resting on a dark walnut salon reception counter under warm amber light',
      fr: 'Smartphone sur un comptoir de salon en noyer foncé sous un éclairage ambré chaleureux',
      es: 'Smartphone sobre mostrador de recepción en nogal con luz cálida',
    },
    metrics: [
      { value: '24/7', label: { en: 'Voice AI reception coverage', fr: 'Disponibilité IA vocale', es: 'Cobertura IA de voz' } },
      { value: '<15s', label: { en: 'Missed-call SMS trigger target', fr: 'Délai cible rappel SMS', es: 'Disparo SMS llamada perdida' } },
      { value: '4 in 1', label: { en: 'Unified inbox channels', fr: 'Canaux dans une seule boîte', es: 'Canales unificados' } },
      { value: '100%', label: { en: 'Call attribution log ready', fr: 'Journal d’attribution appels', es: 'Registro de atribución' } },
    ],
    benefits: [
      { en: 'Answer common questions and qualify bookings automatically with Voice AI', fr: 'Répondez aux questions fréquentes et qualifiez les demandes grâce à l’IA vocale', es: 'Responde preguntas y cualifica reservas con IA de voz' },
      { en: 'Instant SMS callback text whenever a caller hangs up unanswered', fr: 'Rappel instantané par SMS dès qu’un appel reste sans réponse', es: 'SMS automático inmediato cuando una llamada queda sin contestar' },
      { en: 'Centralize inbound SMS, Instagram DMs, Facebook Messenger, and WhatsApp', fr: 'Regroupez SMS entrants, DM Instagram, Messenger et WhatsApp en un seul flux', es: 'Centraliza SMS entrantes y mensajes directos de redes sociales' },
    ],
    features: [
      {
        group: 'core',
        title: { en: '3.1 — Voice AI Receptionist', fr: '3.1 — IA Vocale', es: '3.1 — IA de Voz' },
        description: {
          en: 'A natural-sounding AI voice assistant handles after-hours or overflow calls, answers pricing/hours FAQs, captures caller intent, and routes appointment requests directly into your CRM.',
          fr: 'Un assistant vocal naturel décroche en débordement ou hors horaires, répond aux questions courantes (tarifs, horaires, adresse) et enregistre la demande dans votre CRM.',
          es: 'Asistente vocal natural que atiende llamadas fuera de horario, responde dudas frecuentes y envía solicitudes al CRM.',
        },
        highlights: [
          { en: 'Multilingual scripts (EN / FR / ES)', fr: 'Scénarios multilingues (FR / EN / ES)', es: 'Guiones multilingües' },
          { en: 'Automatic transcript & CRM note', fr: 'Transcription et résumé dans le CRM', es: 'Transcripción y nota en CRM' },
        ],
      },
      {
        group: 'core',
        title: { en: '3.2 — Call Tracking & Attribution', fr: '3.2 — Suivi des appels', es: '3.2 — Seguimiento de llamadas' },
        description: {
          en: 'Dedicated local tracking numbers show whether calls come from your Google Business Profile, website, QR stand, or ad campaigns — with clean duration and missed-call logs.',
          fr: 'Des numéros de suivi dédiés identifient exactement l’origine de chaque appel (fiche Google, site web, code QR, campagne) avec historique détaillé.',
          es: 'Números dedicados para saber qué canal genera cada llamada: Google Maps, web, QR o anuncios.',
        },
        highlights: [
          { en: 'Source-by-source attribution', fr: 'Attribution par canal d’acquisition', es: 'Atribución por fuente' },
          { en: 'Missed vs. answered KPIs', fr: 'Taux d’appels répondus et manqués', es: 'Métricas de atención' },
        ],
      },
      {
        group: 'core',
        title: { en: '3.3 — Missed-Call Text Back', fr: '3.3 — Rappel par SMS d’appel manqué', es: '3.3 — SMS tras llamada perdida' },
        description: {
          en: 'Within seconds of a missed call, send a polite personalized SMS ("Sorry we missed you — how can we help or book your slot?") so callers stop dialing your competitor next.',
          fr: 'Quelques secondes après un appel manqué, un SMS courtois et personnalisé est envoyé automatiquement pour capter la demande avant que le prospect n’appelle un concurrent.',
          es: 'Envía un SMS amable segundos después de perder una llamada para evitar que el cliente llame a la competencia.',
        },
        highlights: [
          { en: 'Stops competitor bounce', fr: 'Évite la perte vers la concurrence', es: 'Evita pérdida de clientes' },
          { en: 'Editable business hours rules', fr: 'Règles horaires personnalisables', es: 'Horarios personalizables' },
        ],
      },
      {
        group: 'core',
        title: { en: '3.4 — Inbound SMS & Social Direct Messages', fr: '3.4 — SMS entrants & DM réseaux sociaux', es: '3.4 — SMS entrantes y DMs sociales' },
        description: {
          en: 'Stop switching between four apps between clients. Read and reply to SMS, Instagram DMs, Facebook Messenger, and webchat inside one clean chronological thread per contact.',
          fr: 'Fini de jongler entre quatre applications. Lisez et répondez aux SMS entrants, messages Instagram, Messenger et chat web depuis une seule messagerie unifiée.',
          es: 'Responde SMS, Instagram DM y Messenger desde un único hilo unificado por contacto.',
        },
        highlights: [
          { en: 'One thread per customer', fr: 'Un seul fil par client', es: 'Un solo hilo por cliente' },
          { en: 'Quick-reply templates & assignment', fr: 'Réponses rapides et attribution équipe', es: 'Respuestas rápidas' },
        ],
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Connect Numbers & Socials', fr: 'Connexion lignes & réseaux', es: 'Conectar líneas y redes' }, desc: { en: 'Configure tracking number forwarding and social page authorization.', fr: 'Paramétrage des numéros de suivi et pages sociales.', es: 'Configuración de números y perfiles sociales.' } },
      { step: '02', title: { en: 'Write Voice & SMS Rules', fr: 'Scénarios IA & SMS', es: 'Guiones IA y SMS' }, desc: { en: 'Tailor greeting tone, opening hours, FAQs, and missed-call message text.', fr: 'Personnalisation du message vocal, horaires et SMS automatique.', es: 'Personaliza saludos, horarios y respuestas automáticas.' } },
      { step: '03', title: { en: 'Sync With CRM', fr: 'Synchronisation CRM', es: 'Sincronización CRM' }, desc: { en: 'Every caller and DM sender automatically creates or updates a contact timeline.', fr: 'Chaque appelant ou message enrichit la fiche contact CRM.', es: 'Cada contacto actualiza su historial en CRM.' } },
    ],
    faqs: [
      {
        q: { en: 'Does Voice AI require external telephony API setup?', fr: 'L’IA vocale nécessite-t-elle un connecteur téléphonie ?', es: '¿Requiere la IA de voz configuración telefónica?' },
        a: { en: 'Yes. Production call forwarding, SMS delivery, and social DM webhooks connect through authorized telecom and Meta APIs on the server side.', fr: 'Oui. En production, les appels, SMS et DM sociaux passent par des API télécom et Meta sécurisées côté serveur.', es: 'Sí. En producción funciona con APIs autorizadas de telefonía y mensajería.' },
      },
    ],
  },
  {
    id: 'crm',
    order: '04',
    navLabel: {
      en: 'CRM',
      fr: 'CRM',
      es: 'CRM',
    },
    shortTitle: {
      en: 'All-in-One Field Service CRM',
      fr: 'CRM Terrain Tout-en-Un',
      es: 'CRM Todo en Uno para Servicios',
    },
    kicker: {
      en: 'Service 04 · US Field Service & Operations CRM',
      fr: 'Service 04 · CRM Services à Domicile & Terrain',
      es: 'Servicio 04 · CRM de Servicios de Campo',
    },
    headline: {
      en: 'Run customers, leads, jobs, crews, estimates, and invoices in one calm workspace.',
      fr: 'Gérez clients, prospects, interventions, équipes, devis et factures au même endroit.',
      es: 'Gestiona clientes, leads, trabajos, equipos, presupuestos y facturas en un solo lugar.',
    },
    subheadline: {
      en: 'Built for US home & field service businesses (HVAC, plumbing, electrical, roofing, cleaning, landscaping). Syncs live across phone and desktop, launches with core modules active by default, captures callers mid-phone-call, and pins every customer on Google Maps.',
      fr: 'Conçu pour les entreprises américaines de services à domicile (climatisation, plomberie, électricité, toiture, nettoyage, aménagement). Synchronisé entre mobile et ordinateur, modules essentiels actifs par défaut, saisie rapide pendant un appel et localisation Google Maps.',
      es: 'Creado para negocios de servicios a domicilio en EE. UU. (HVAC, fontanería, electricidad, limpieza). Sincronizado entre móvil y escritorio, captura durante llamadas y ubicación en Google Maps.',
    },
    metrics: [
      { value: '18', label: { en: 'Live CRM modules', fr: 'Modules CRM actifs', es: 'Módulos CRM activos' } },
      { value: '6 Roles', label: { en: 'Built-in RBAC permissions', fr: 'Rôles & accès RBAC intégrés', es: 'Roles y permisos RBAC' } },
      { value: 'Sync', label: { en: 'Phone & desktop Firestore sync', fr: 'Synchro mobile & ordinateur', es: 'Sincronización multi-dispositivo' } },
      { value: 'USD', label: { en: 'US phones, ZIPs & MM/DD dates', fr: 'Standards US (USD, ZIP, tél.)', es: 'Estándares de EE. UU.' } },
    ],
    imageAlt: {
      en: 'LocalBoost All-in-One Field Service CRM dashboard and pipeline',
      fr: 'Tableau de bord et pipeline du CRM Terrain Tout-en-Un LocalBoost',
      es: 'Panel y pipeline del CRM Todo en Uno LocalBoost',
    },
    benefits: [
      { en: 'Multi-device sync with tenant-isolated cloud storage (Firestore) plus instant Demo Mode', fr: 'Synchronisation multi-appareils sécurisée (Firestore) avec mode Démo immédiat', es: 'Sincronización en la nube multi-dispositivo (Firestore) con modo Demo' },
      { en: 'Core services enabled by default — customize active modules anytime in Settings', fr: 'Services essentiels activés par défaut — personnalisables dans les Réglages', es: 'Módulos clave activos por defecto y personalizables en Ajustes' },
      { en: 'Quick Call Intake captures a caller’s name, US phone, address, and job while still on the line', fr: 'Saisie rapide d’appel : créez client + prospect ou intervention en 1 clic pendant l’appel', es: 'Captura rápida durante la llamada para crear cliente y cita en un clic' },
      { en: 'Google Maps deep links, one-tap GPS coordinates, and client-side ID/business card photo capture', fr: 'Liens Google Maps, coordonnées GPS et capture photo de carte d’identité / carte de visite', es: 'Enlaces de Google Maps, GPS y captura fotográfica de tarjeta o identificación' },
    ],
    features: [
      {
        group: 'core',
        title: { en: 'Dashboard, Customers & 7-Stage Leads', fr: 'Tableau de bord, Clients & Prospects (7 étapes)', es: 'Panel, Clientes y Leads (7 etapas)' },
        description: {
          en: 'Track 8 live KPIs, monthly revenue trend, team workload, and a searchable US customer directory with Google Maps pins, GPS capture, CSV export, and 1-click lead conversion.',
          fr: 'Suivez 8 indicateurs clés, les revenus mensuels, la charge d’équipe, les fiches clients avec liens Google Maps/GPS, export CSV et conversion prospect en 1 clic.',
          es: 'Controla 8 KPI, ingresos mensuales, directorio de clientes con Google Maps y conversión de leads en un clic.',
        },
        highlights: [
          { en: 'ID & business card photo preview in Add Customer', fr: 'Aperçu photo carte d’identité / visite à l’ajout', es: 'Vista previa de foto de tarjeta/ID' },
          { en: 'Board (Kanban) + List views with conversion rate', fr: 'Vues Kanban + Liste avec taux de conversion', es: 'Vistas Kanban y lista con conversión' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Calendar, Job Dispatch & Team RBAC', fr: 'Agenda, Interventions & Équipe (RBAC)', es: 'Agenda, Trabajos y Equipo (RBAC)' },
        description: {
          en: 'Schedule appointments across Day, Week, and Month views, assign field technicians, track labor + materials costs, capture customer sign-off names, and manage 6 team roles.',
          fr: 'Planifiez en vue Jour/Semaine/Mois, affectez les techniciens, suivez main-d’œuvre et matériaux, signature client et matrice de 6 rôles RBAC.',
          es: 'Agenda Día/Semana/Mes, asignación de técnicos, costes de mano de obra/materiales y 6 roles RBAC.',
        },
        highlights: [
          { en: 'Technician filtering & quick-book date slots', fr: 'Filtre technicien & réservation rapide par jour', es: 'Filtro por técnico y reserva rápida' },
          { en: 'Owner, Admin, Manager, Dispatcher, Tech & Sales roles', fr: 'Rôles Propriétaire, Admin, Manager, Dispatcher, Tech, Ventes', es: 'Roles de equipo configurados' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Estimates, Invoices & Live Reports', fr: 'Devis, Factures & Rapports en direct', es: 'Presupuestos, Facturas e Informes' },
        description: {
          en: 'Build itemized USD quotes with live discount & tax math, convert approved estimates directly into scheduled jobs or invoices, mark invoices paid, print/save PDF, and export CSV reports.',
          fr: 'Créez des devis USD avec remises et taxes en direct, convertissez-les en intervention ou facture en 1 clic, marquez les paiements, imprimez/PDF et exportez en CSV.',
          es: 'Crea presupuestos con descuentos e impuestos, conviértelos en trabajo o factura, imprime PDF y exporta CSV.',
        },
        highlights: [
          { en: '1-click Estimate → Invoice & Estimate → Job', fr: 'Conversion Devis → Facture & Devis → Intervention', es: 'Conversión en 1 clic a factura o trabajo' },
          { en: 'Includes Free QR Codes & vCard Creator links', fr: 'Relié aux Codes QR et vCard 100 % gratuits', es: 'Conectado con QR y vCard gratis' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Quick Call Intake & Transparent Rollout', fr: 'Saisie rapide d’appel & Feuille de route transparente', es: 'Captura rápida y hoja de ruta clara' },
        description: {
          en: 'Never lose a phone inquiry. Save caller details while talking, and view exact live vs. planned API status (Google Business Profile, Twilio SMS/Voice, Stripe, and server OCR).',
          fr: 'Ne perdez plus un appel. Enregistrez les coordonnées en direct et consultez le statut transparent des intégrations API externes à connecter.',
          es: 'Registra llamadas al instante y revisa el estado real de las integraciones API externas.',
        },
        highlights: [
          { en: 'Phase 1 live: CRM, Sync, Maps, QR & vCard', fr: 'Phase 1 active : CRM, Synchro, Maps, QR & vCard', es: 'Fase 1 activa hoy' },
          { en: 'Phases 2–4: Twilio SMS/AI Voice, Stripe, Reviews, OCR', fr: 'Phases 2–4 : Twilio, Stripe, Avis Google, OCR serveur', es: 'Fases 2–4 planificadas' },
        ],
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Phase 1 · Live Today', fr: 'Phase 1 · Active aujourd’hui', es: 'Fase 1 · Activa hoy' }, desc: { en: 'Dashboard, Customers, Google Maps/GPS, ID photo preview, Quick Call Intake, 7-stage Leads, Calendar, Jobs, Team RBAC, Estimates, Invoices, Reports & Settings with Firestore sync.', fr: 'Tableau de bord, Clients, Google Maps/GPS, photo ID, Saisie d’appel, Prospects, Agenda, Interventions, Équipe RBAC, Devis, Factures, Rapports et Réglages synchronisés Firestore.', es: 'Módulos principales activos con sincronización Firestore.' } },
      { step: '02', title: { en: 'Phase 2 · Comms & Billing', fr: 'Phase 2 · Communications & Paiements', es: 'Fase 2 · Comunicación y pagos' }, desc: { en: 'Requires external API setup: Twilio SMS & call logging, missed-call text-back, and Stripe online invoice payments.', fr: 'Nécessite configuration API : Twilio SMS/appels, rappel SMS d’appel manqué et paiements Stripe en ligne.', es: 'Integración API con Twilio y Stripe.' } },
      { step: '03', title: { en: 'Phase 3 · AI Voice & Reviews', fr: 'Phase 3 · IA Vocale & Avis Google', es: 'Fase 3 · Voz IA y reseñas' }, desc: { en: '24/7 AI phone receptionist, live Google Business Profile review sync, automated review requests, and route optimization.', fr: 'Réceptionniste IA 24/7, synchronisation avis Google Business Profile, relances automatiques et optimisation de tournées.', es: 'Recepcionista IA y reseñas de Google.' } },
      { step: '04', title: { en: 'Phase 4 · Server OCR & Automation', fr: 'Phase 4 · OCR Serveur & Automatisation', es: 'Fase 4 · OCR y automatización' }, desc: { en: 'Automated ID/business-card OCR field extraction, customer portal links, and AI business assistant workflows.', fr: 'Extraction OCR automatique des cartes/pièces d’identité, portail client et automatisations IA avancées.', es: 'OCR automático y portal de cliente.' } },
    ],
    faqs: [
      {
        q: { en: 'Are QR Codes and vCard tools included free with the CRM?', fr: 'Les outils QR Code et vCard sont-ils gratuits avec le CRM ?', es: '¿QR y vCard son gratis con el CRM?' },
        a: { en: 'Yes. Both the Dynamic QR Code Studio and the vCard Creator are 100% free and connect directly to your lead generation workflow.', fr: 'Oui. Le studio QR Code dynamique et le créateur vCard sont 100 % gratuits et intégrés à votre acquisition de prospects.', es: 'Sí, ambos servicios son 100 % gratuitos.' },
      },
      {
        q: { en: 'Do I need external API keys to use Phase 1 CRM?', fr: 'Faut-il des clés API externes pour utiliser la Phase 1 du CRM ?', es: '¿Se necesitan claves API para la Fase 1?' },
        a: { en: 'No. Customers, leads, calendar, jobs, team roles, estimates, invoices, reports, Google Maps deep links, and multi-device sync work immediately. Only Twilio SMS/Voice, Stripe payments, Google Business Profile API sync, and server-side OCR require later API configuration.', fr: 'Non. Toute la Phase 1 (clients, prospects, agenda, interventions, équipe, devis, factures, rapports, liens Maps et synchro) fonctionne immédiatement. Seuls Twilio, Stripe, Google Business Profile API et l’OCR serveur nécessitent une configuration API ultérieure.', es: 'No, la Fase 1 funciona de inmediato; solo las integraciones externas de Fases 2–4 requieren configuración.' },
      },
      {
        q: { en: 'Can technicians and dispatchers use it on both phone and computer?', fr: 'Les techniciens et dispatchers peuvent-ils l’utiliser sur mobile et ordinateur ?', es: '¿Funciona en móvil y ordenador?' },
        a: { en: 'Yes. The interface is responsive across desktop, tablet, and mobile and syncs automatically through Firestore when signed in.', fr: 'Oui. L’interface s’adapte au mobile, à la tablette et à l’ordinateur avec synchronisation Firestore automatique une fois connecté.', es: 'Sí, totalmente adaptable y sincronizado con Firestore.' },
      },
    ],
  },
  {
    id: 'card-scanner',
    order: '05',
    navLabel: {
      en: 'AI Card Scanner',
      fr: 'Scanner de cartes IA',
      es: 'Escáner IA',
    },
    shortTitle: {
      en: 'AI Business Card Scanner',
      fr: 'Scanner de cartes de visite IA',
      es: 'Escáner de Tarjetas con IA',
    },
    kicker: {
      en: 'Service 05 · Zero Manual Entry',
      fr: 'Service 05 · Zéro saisie manuelle',
      es: 'Servicio 05 · Sin entrada manual',
    },
    headline: {
      en: 'Snap a business card. Turn it into a tagged CRM contact in seconds.',
      fr: 'Photographiez une carte de visite. Créez le contact CRM en quelques secondes.',
      es: 'Escanea una tarjeta de visita. Conviértela en contacto CRM en segundos.',
    },
    subheadline: {
      en: 'Capture partners, suppliers, event leads, and walk-in referrals straight from your phone camera using AI field extraction, automatic deduplication, and instant welcome follow-up.',
      fr: 'Capturez partenaires, fournisseurs et prospects terrain depuis votre smartphone grâce à l’extraction IA multilingue, la détection de doublons et l’envoi de message de suivi.',
      es: 'Captura contactos desde la cámara con extracción IA multilingüe, detección de duplicados y seguimiento inmediato.',
    },
    image: ASSETS.cardScanner,
    imageAlt: {
      en: 'Overhead flatlay of minimalist matte navy and ivory business cards beside a smartphone on stone',
      fr: 'Vue zénithale de cartes de visite minimalistes bleu marine et ivoire à côté d’un smartphone',
      es: 'Vista cenital de tarjetas de visita minimalistas junto a un smartphone',
    },
    metrics: [
      { value: '<3s', label: { en: 'Field extraction workflow', fr: 'Extraction des champs', es: 'Extracción rápida' } },
      { value: 'EN/FR/ES', label: { en: 'Multilingual parsing', fr: 'Lecture multilingue', es: 'Lectura multilingüe' } },
      { value: '1 click', label: { en: 'Direct push to CRM', fr: 'Ajout direct au CRM', es: 'Envío directo al CRM' } },
      { value: 'Auto', label: { en: 'Duplicate check & tags', fr: 'Anti-doublon et tags', es: 'Detección de duplicados' } },
    ],
    benefits: [
      { en: 'Extracts full name, role, company, mobile, email, website, and city cleanly', fr: 'Extrait nom, fonction, entreprise, téléphone, e-mail, site et ville automatiquement', es: 'Extrae nombre, cargo, empresa, teléfono, email, web y ciudad' },
      { en: 'Tags contacts by event, neighborhood, or referral source automatically', fr: 'Classe les contacts par événement, quartier ou partenaire prescripteur', es: 'Etiqueta automáticamente por evento o referencia' },
      { en: 'Optional instant follow-up SMS or email with your digital card or booking link', fr: 'Option de message de bienvenue immédiat avec votre carte digitale ou lien de réservation', es: 'Seguimiento opcional inmediato con tu enlace de reserva' },
    ],
    features: [
      {
        group: 'core',
        title: { en: 'Multilingual AI OCR Extraction', fr: 'Extraction OCR IA multilingue', es: 'Extracción OCR IA multilingüe' },
        description: {
          en: 'Accurately structures noisy layouts, vertical typography, international phone formats, and French/Spanish accented names.',
          fr: 'Reconnaît les mises en page variées, numéros internationaux, accents français/espagnols et titres professionnels.',
          es: 'Reconoce diseños complejos, teléfonos internacionales y nombres con acentos.',
        },
        highlights: [
          { en: 'Handles accented characters', fr: 'Support complet accents EN/FR/ES', es: 'Soporta acentos EN/FR/ES' },
          { en: 'Editable review before saving', fr: 'Validation rapide avant enregistrement', es: 'Revisión antes de guardar' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Instant CRM Sync & Deduplication', fr: 'Synchro CRM & Anti-doublon', es: 'Sincronización CRM y duplicados' },
        description: {
          en: 'Matches incoming phone or email addresses against existing CRM records so you update profiles rather than creating messy duplicates.',
          fr: 'Vérifie l’existence du téléphone ou de l’e-mail dans votre CRM pour enrichir la fiche existante sans créer de doublons.',
          es: 'Compara teléfono y correo para actualizar fichas sin duplicar contactos.',
        },
        highlights: [
          { en: 'Event & source tagging', fr: 'Tag événement ou salon automatique', es: 'Etiquetado por origen' },
          { en: 'Instant vCard export', fr: 'Export fiche contact vCard', es: 'Exportación vCard' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Follow-Up Sequence Trigger', fr: 'Message de suivi automatique', es: 'Secuencia de seguimiento' },
        description: {
          en: 'Never let a stack of paper cards go cold. Send a short personalized intro SMS or email right after scanning (with explicit user confirmation).',
          fr: 'Fini la pile de cartes oubliées dans une poche. Envoyez un message personnalisé courtois juste après le scan (après validation).',
          es: 'Envía un saludo breve y personalizado justo después de escanear la tarjeta.',
        },
        highlights: [
          { en: 'Pre-approved polite templates', fr: 'Modèles prêts à envoyer', es: 'Plantillas listas' },
          { en: 'Include your QR/booking URL', fr: 'Lien de réservation intégré', es: 'Incluye enlace de reserva' },
        ],
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Snap Photo', fr: 'Prenez la photo', es: 'Haz la foto' }, desc: { en: 'Capture any paper card from desktop upload or mobile camera.', fr: 'Importez une carte depuis le mobile ou l’ordinateur.', es: 'Captura desde cámara o archivo.' } },
      { step: '02', title: { en: 'Review Parsed Fields', fr: 'Vérifiez les champs', es: 'Revisa los campos' }, desc: { en: 'AI structures name, role, phone, email, and company in seconds.', fr: 'L’IA structure automatiquement les coordonnées.', es: 'La IA estructura cada dato.' } },
      { step: '03', title: { en: 'Save & Follow Up', fr: 'Enregistrez & relancez', es: 'Guarda y contacta' }, desc: { en: 'Push to CRM pipeline with tags and trigger your optional greeting.', fr: 'Ajout au CRM avec tags et suivi optionnel.', es: 'Envío al CRM y saludo opcional.' } },
    ],
    faqs: [
      {
        q: { en: 'Can we try the parser right now?', fr: 'Puis-je tester l’extraction dès maintenant ?', es: '¿Puedo probar el escáner ahora?' },
        a: { en: 'Yes! On this page you can test the interactive card-to-CRM extraction simulator with sample business cards. Production camera OCR connects to a secure server-side vision API.', fr: 'Oui ! Testez ci-dessous le simulateur d’extraction vers CRM sur des cartes d’exemple. L’OCR photo en production s’appuie sur une API vision côté serveur.', es: 'Sí, prueba el simulador interactivo de esta página.' },
      },
    ],
  },
  {
    id: 'qr-codes',
    order: '06',
    navLabel: {
      en: 'QR Codes',
      fr: 'Codes QR',
      es: 'Códigos QR',
    },
    shortTitle: {
      en: 'Dynamic QR Codes & Smart Counter Stands',
      fr: 'Codes QR dynamiques & supports comptoir',
      es: 'Códigos QR Dinámicos y Soportes',
    },
    kicker: {
      en: 'Service 06 · 100% Free Offline-to-Online Studio',
      fr: 'Service 06 · 100 % gratuit · Lien physique-digital',
      es: 'Servicio 06 · 100 % gratis · Puente físico-digital',
    },
    headline: {
      en: 'Turn every counter, mirror, receipt, and window into a review or booking.',
      fr: 'Transformez chaque comptoir, miroir, ticket ou vitrine en avis ou réservation.',
      es: 'Convierte cada mostrador, espejo, ticket o escaparate en una reseña o reserva.',
    },
    subheadline: {
      en: 'Generate branded, editable dynamic QR codes for Google Reviews, digital business cards, online booking, menus, Wi-Fi, and seasonal offers — without ever reprinting.',
      fr: 'Créez des codes QR dynamiques modifiables à votre image pour les avis Google, cartes de visite digitales, réservations, menus, Wi-Fi et promos — sans jamais réimprimer.',
      es: 'Crea códigos QR dinámicos editables para reseñas de Google, tarjetas digitales, reservas, menús y ofertas sin reimprimir.',
    },
    image: ASSETS.qrStand,
    imageAlt: {
      en: 'Minimalist matte navy tabletop display stand with brass base next to an espresso cup in a salon',
      fr: 'Support de comptoir minimaliste bleu marine et laiton posé près d’une tasse dans un salon',
      es: 'Soporte minimalista azul marino con base de latón en mostrador de salón',
    },
    metrics: [
      {
        value: 'Dynamic',
        label: { en: 'Edit link without reprinting', fr: 'Lien modifiable sans réimprimer', es: 'Editable sin reimprimir' },
        detail: {
          en: 'Change the destination URL anytime from your dashboard — printed stands, menus, social links, WhatsApp chats, and GPS pins automatically redirect to the new target.',
          fr: 'Changez la destination à tout moment depuis votre tableau de bord : vos supports imprimés, menus, liens sociaux, WhatsApp et itinéraires GPS redirigent automatiquement vers la nouvelle cible.',
          es: 'Cambia el destino cuando quieras desde tu panel: tus soportes impresos, menús, redes, WhatsApp y pines GPS redirigen automáticamente al nuevo enlace.',
        },
      },
      {
        value: '17 types',
        label: { en: 'Smart forms & guide pop-ups', fr: 'Formulaires & fiches interactives', es: 'Formularios y guías interactivas' },
        detail: {
          en: 'Review, Booking, Menu, vCard, WhatsApp, Email, GPS Location, Link, Facebook, Instagram, YouTube, TikTok, X, Pinterest, SMS, Text, and Wi-Fi — each with tailored inputs and an instant LocalBoost preview pop-up.',
          fr: 'Avis Google, Réservation, Menu, vCard, WhatsApp, Email, Localisation GPS, Lien libre, Facebook, Instagram, YouTube, TikTok, X, Pinterest, SMS, Texte et Wi-Fi — chacun avec son formulaire dédié et sa pop-up explicative LocalBoost.',
          es: 'Reseña, Reserva, Menú, vCard, WhatsApp, Email, Ubicación GPS, Enlace, Facebook, Instagram, YouTube, TikTok, X, Pinterest, SMS, Texto y Wi-Fi — cada uno con formulario propio y ventana informativa.',
        },
      },
      {
        value: 'SVG / PNG',
        label: { en: 'Print-ready high resolution', fr: 'Exports haute résolution', es: 'Descarga lista para imprimir' },
        detail: {
          en: 'Download crisp 1024 px PNG files for flyers and social posts, or scalable vector SVG files for tabletop stands, signs, and shop windows. Direct vCard export (.vcf) included.',
          fr: 'Téléchargez un PNG net en 1024 px pour vos flyers et réseaux, ou un fichier vectoriel SVG redimensionnable à l’infini pour vos supports comptoir et vitrines. Export contact .vcf inclus.',
          es: 'Descarga PNG nítido en 1024 px para folletos y redes, o SVG vectorial escalable para soportes y escaparates. Incluye exportación directa .vcf.',
        },
      },
      {
        value: 'Logo',
        label: { en: 'Center logo, HEX & vCard studio', fr: 'Logo central, HEX & studio vCard', es: 'Logo central, HEX y vCard' },
        detail: {
          en: 'Upload your own logo (PNG, JPG, WebP, or SVG) centered automatically with high error correction and custom HEX color — connected directly to the 5-template portrait vCard Creator (07. vCard).',
          fr: 'Importez votre propre logo (PNG, JPG, WebP ou SVG) affiché au centre avec correction d’erreur renforcée et couleur HEX — relié directement au Créateur vCard à 5 modèles portrait (07. vCard).',
          es: 'Sube tu propio logo (PNG, JPG, WebP o SVG) centrado con corrección de errores reforzada y color HEX — conectado directamente al Creador vCard con 5 plantillas (07. vCard).',
        },
      },
      {
        value: 'Live',
        label: { en: 'Scan analytics & active control', fr: 'Suivi des scans & contrôle actif', es: 'Conteo de escaneos y control activo' },
        detail: {
          en: 'Track real scan counts in real time for every dynamic QR stand, update destinations live without reprinting, and pause or reactivate any printed code in one click.',
          fr: 'Suivez le nombre réel de scans en temps réel pour chaque support dynamique, modifiez vos liens en direct et mettez en pause ou réactivez n’importe quel QR imprimé en un clic.',
          es: 'Consulta el conteo real de escaneos en tiempo real, actualiza destinos sin reimprimir y pausa o reactiva cualquier QR impreso en un clic.',
        },
      },
    ],
    benefits: [
      { en: 'Update destination URLs anytime while keeping the exact same printed QR code', fr: 'Modifiez la destination à tout moment sans changer les supports déjà imprimés', es: 'Cambia el destino cuando quieras sin volver a imprimir' },
      { en: 'Track scan counts by location, station, flyer, or staff card', fr: 'Mesurez le nombre de scans par comptoir, miroir, flyer ou collaborateur', es: 'Mide escaneos por sucursal, mostrador o folleto' },
      { en: 'Clean brand styling in your logo colors with print-ready SVG output', fr: 'Habillage propre aux couleurs de votre enseigne avec export SVG net', es: 'Estética limpia con colores de tu marca y descarga SVG' },
    ],
    features: [
      {
        group: 'core',
        title: { en: 'Google Review QR Codes', fr: 'Codes QR Avis Google', es: 'QR para Reseñas de Google' },
        description: {
          en: 'Send satisfied clients straight to your 5-star review dialog right at checkout, beside the mirror, or on printed appointment cards.',
          fr: 'Envoyez vos clients directement sur le formulaire d’avis Google au moment du paiement, près du miroir ou sur vos cartes de rendez-vous.',
          es: 'Dirige clientes satisfechos directamente a tu formulario de reseñas de Google.',
        },
        highlights: [
          { en: 'Zero friction mobile flow', fr: 'Parcours mobile immédiat', es: 'Flujo móvil sin fricción' },
          { en: 'Paired with review tracking', fr: 'Couplé au suivi d’avis', es: 'Vinculado al seguimiento' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Digital Business Cards (vCard)', fr: 'Cartes de visite digitales (vCard)', es: 'Tarjetas digitales (vCard)' },
        description: {
          en: 'Share contact details, booking links, WhatsApp, Instagram, and Google Maps directions in one scan — with direct CRM capture.',
          fr: 'Partagez coordonnées, réservation, WhatsApp, Instagram et itinéraire Google Maps en un scan, avec sauvegarde directe.',
          es: 'Comparte contacto, reservas, WhatsApp y mapa en un solo escaneo.',
        },
        highlights: [
          { en: 'Always up to date', fr: 'Toujours à jour', es: 'Siempre actualizada' },
          { en: 'Works on iOS & Android natively', fr: 'Compatible iOS & Android sans app', es: 'Sin necesidad de app' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Booking, Menus, Wi-Fi & Promos', fr: 'Réservation, Tarifs, Wi-Fi & Offres', es: 'Reservas, Menús, Wi-Fi y Ofertas' },
        description: {
          en: 'Switch a window QR from summer promos to holiday bookings in two clicks, and compare scan activity across locations.',
          fr: 'Faites évoluer un même QR vitrine d’une promo d’été à une offre de fête en deux clics et comparez les performances par point de vente.',
          es: 'Actualiza campañas desde un único QR impreso y compara resultados por local.',
        },
        highlights: [
          { en: 'Campaign switching in seconds', fr: 'Changement de destination immédiat', es: 'Cambio de campaña en segundos' },
          { en: 'Print-safe SVG preview', fr: 'Aperçu haute définition imprimable', es: 'Vista imprimible nítida' },
        ],
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Choose QR Purpose', fr: 'Choisissez l’usage', es: 'Elige el tipo de QR' }, desc: { en: 'Google Review, Booking Link, vCard, Menu/Prices, Wi-Fi, or Campaign.', fr: 'Avis Google, réservation, vCard, grille tarifs, Wi-Fi ou promo.', es: 'Reseña, reserva, vCard, menú o promoción.' } },
      { step: '02', title: { en: 'Customize Brand Style', fr: 'Personnalisez le design', es: 'Personaliza el estilo' }, desc: { en: 'Set Navy, Teal, or your brand palette with clean corner framing.', fr: 'Couleurs de votre marque et cadre de comptoir épuré.', es: 'Colores de tu marca y marco elegante.' } },
      { step: '03', title: { en: 'Download & Track Scans', fr: 'Téléchargez & mesurez', es: 'Descarga y mide' }, desc: { en: 'Export crisp vector output and monitor scans across stands.', fr: 'Export net pour l’impression et suivi des scans.', es: 'Exporta en alta calidad y mide cada escaneo.' } },
    ],
    faqs: [
      {
        q: {
          en: 'What happens if my website URL changes later?',
          fr: 'Que se passe-t-il si mon lien change plus tard ?',
          es: '¿Qué pasa si cambio la URL después?',
        },
        a: {
          en: 'Dynamic QR codes point through a redirect rule you control in your dashboard, so printed counter stands and flyers keep working seamlessly without reprinting.',
          fr: 'Les codes QR dynamiques redirigent via une règle éditable dans votre tableau de bord : vos supports imprimés et flyers continuent de fonctionner sans réimpression.',
          es: 'Los QR dinámicos redirigen mediante una regla editable desde tu panel: tus soportes impresos siguen funcionando sin reimprimir.',
        },
      },
      {
        q: {
          en: 'What is a vCard QR code?',
          fr: 'Qu’est-ce qu’un code QR pour une vCard ?',
          es: '¿Qué es un código QR para una vCard?',
        },
        a: {
          en: 'A vCard QR code stores and shares all of your contact details in one scannable code so clients, partners, or guests can access and save your info instantly on their phone.',
          fr: 'Un code QR vCard regroupe toutes vos coordonnées de contact dans un code scannable pour un accès et un enregistrement instantanés sur mobile.',
          es: 'Un código QR vCard almacena todos tus datos de contacto en un código escaneable para acceso y guardado instantáneo en el móvil.',
        },
      },
      {
        q: {
          en: 'What is a vCard QR code generator?',
          fr: 'Qu’est-ce qu’un générateur de code QR vCard ?',
          es: '¿Qué es un generador de códigos QR vCard?',
        },
        a: {
          en: 'It is an online tool for digital business cards that turns your contact details, photo, logo, and links into a smartphone-ready QR code in just a few seconds.',
          fr: 'Il s’agit d’une plateforme dédiée aux cartes de visite numériques qui convertit vos coordonnées, votre photo, votre logo et vos liens en un code scannable par smartphone en quelques secondes.',
          es: 'Es una herramienta en línea que convierte tus datos de contacto, foto, logo y enlaces en un código QR escaneable en segundos.',
        },
      },
      {
        q: {
          en: 'Is there a free QR code and vCard generator?',
          fr: 'Y a-t-il un générateur gratuit de codes QR et vCard ?',
          es: '¿Existe un generador gratuito de códigos QR y vCard?',
        },
        a: {
          en: 'Yes. LocalBoost lets you build custom-colored QR codes with your own center logo and export print-ready PNG or SVG files right away for personal or business use.',
          fr: 'Oui. LocalBoost vous permet de créer des codes QR personnalisés avec vos couleurs et votre logo central, et de les télécharger en PNG ou SVG haute qualité pour un usage personnel ou professionnel.',
          es: 'Sí. LocalBoost te permite crear códigos QR personalizados con tu color y logo central, listos para descargar en PNG o SVG.',
        },
      },
      {
        q: {
          en: 'How do visitors scan my QR code?',
          fr: 'Comment scanner un code QR de carte de visite ou de lien ?',
          es: '¿Cómo se escanea un código QR?',
        },
        a: {
          en: 'Customers can scan any QR code using their built-in smartphone camera. As long as QR scanning is enabled, they simply point the camera at the code to open the link or save your contact immediately.',
          fr: 'N’importe quel visiteur peut scanner votre code QR avec l’appareil photo intégré de son smartphone. Dès que la détection de QR est active, il suffit de pointer la caméra vers le code pour ouvrir le lien ou enregistrer les coordonnées.',
          es: 'Cualquier persona puede escanear el código QR con la cámara de su móvil y acceder al enlace o guardar el contacto al instante.',
        },
      },
      {
        q: {
          en: 'Can I edit the information stored in my QR code?',
          fr: 'Puis-je modifier les informations stockées dans mon code QR ?',
          es: '¿Puedo modificar la información de mi código QR?',
        },
        a: {
          en: 'Yes. For dynamic QR codes and online vCards, open your LocalBoost dashboard, find the code you want to update, replace the old link or contact details, and save — no new code or reprint needed.',
          fr: 'Oui. Pour les codes QR dynamiques et les vCards en ligne, ouvrez votre tableau de bord LocalBoost, sélectionnez votre code QR, remplacez les anciennes données par les nouvelles et enregistrez — sans réimprimer vos supports.',
          es: 'Sí. En los QR dinámicos y vCards en línea, entra a tu panel LocalBoost, reemplaza los datos antiguos por los nuevos y guarda sin reimprimir.',
        },
      },
    ],
  },
  {
    id: 'vcard',
    order: '07',
    navLabel: {
      en: 'vCard',
      fr: 'vCard',
      es: 'vCard',
    },
    shortTitle: {
      en: 'Digital Business Cards (vCard + QR)',
      fr: 'Cartes de visite numériques (vCard + QR)',
      es: 'Tarjetas de visita digitales (vCard + QR)',
    },
    kicker: {
      en: 'Service 07 · 100% Free Digital Identity',
      fr: 'Service 07 · 100 % gratuit · Carte de visite digitale',
      es: 'Servicio 07 · 100 % gratis · Identidad digital',
    },
    headline: {
      en: 'Create a branded digital business card clients save in one tap.',
      fr: 'Créez une carte de visite numérique élégante enregistrée en un geste.',
      es: 'Crea una tarjeta digital que tus clientes guardan en un toque.',
    },
    subheadline: {
      en: 'Choose from 5 portrait templates, add your photo, company logo, socials, and contact details — then pair it directly with a dynamic LocalBoost QR code.',
      fr: 'Choisissez parmi 5 modèles avec portrait et logo, ajoutez vos coordonnées et réseaux sociaux — puis générez instantanément son code QR dynamique.',
      es: 'Elige entre 5 plantillas con retrato y logo, agrega tus datos y redes sociales y enlázala con un código QR dinámico.',
    },
    image: ASSETS.vcardHero,
    imageAlt: {
      en: 'Matte navy business card and modern smartphone on a warm oak desk with brass holder',
      fr: 'Carte de visite bleu marine et smartphone posés sur un bureau en chêne avec porte-carte en laiton',
      es: 'Tarjeta azul marino y smartphone sobre escritorio de roble con soporte de latón',
    },
    metrics: [
      {
        value: '5 styles',
        label: { en: 'Portrait & logo templates', fr: 'Modèles portrait & logo', es: 'Plantillas con retrato' },
        detail: {
          en: 'Pick from Classic, Arch, Wave, Duo Split, or the curved Editorial portrait layout — ready to personalize in seconds.',
          fr: 'Choisissez entre Classique, Arche, Vague, Duo compact ou le modèle Portrait incurvé — prêts à personnaliser immédiatement.',
          es: 'Elige entre Clásico, Arco, Onda, Dúo o Editorial curvo y personaliza en segundos.',
        },
      },
      {
        value: 'Logo',
        label: { en: 'Your photo & brand badge', fr: 'Photo & logo de marque', es: 'Foto y logo de marca' },
        detail: {
          en: 'Upload your portrait and custom company logo directly in the live smartphone preview with HEX solid or gradient colors.',
          fr: 'Ajoutez votre portrait et le logo de votre entreprise en direct sur l’aperçu smartphone avec couleurs unies ou dégradées.',
          es: 'Sube tu foto y logo de empresa en vivo con colores sólidos o degradados.',
        },
      },
      {
        value: '1 tap',
        label: { en: 'Instant .vcf contact save', fr: 'Export contact .vcf', es: 'Guardar contacto .vcf' },
        detail: {
          en: 'Visitors save your phone numbers, email, website, and street address straight into iOS or Android Contacts with zero app needed.',
          fr: 'Vos clients enregistrent numéros, email, site et adresse directement dans les contacts iPhone ou Android sans application.',
          es: 'Tus clientes guardan todos tus datos directamente en iPhone o Android sin app.',
        },
      },
      {
        value: 'Dynamic',
        label: { en: 'Linked to Step 3 QR Studio', fr: 'Reliée au QR Code dynamique', es: 'Enlazada a QR dinámico' },
        detail: {
          en: 'Publish your online card (?vcard=...) and bridge straight into the dynamic QR studio so updates never require reprinting.',
          fr: 'Publiez votre carte en ligne (?vcard=...) et passez en un clic à l’étape Code QR pour ne jamais réimprimer.',
          es: 'Publica tu tarjeta online y genera su QR dinámico sin reimprimir.',
        },
      },
    ],
    benefits: [
      { en: 'Five studio-grade mobile card templates with instant live preview', fr: 'Cinq modèles mobiles prêts à l’emploi avec aperçu en direct', es: 'Cinco plantillas profesionales con vista previa en vivo' },
      { en: 'Custom brand logo badge, solid/gradient HEX themes, and 8 social networks', fr: 'Badge logo personnalisé, thèmes HEX unis ou dégradés et 8 réseaux sociaux', es: 'Logo de marca, colores HEX y 8 redes sociales' },
      { en: 'Works both online (?vcard=...) with analytics and offline as a .vcf file', fr: 'Fonctionne en ligne (?vcard=...) et hors ligne au format .vcf', es: 'Funciona online u offline en formato .vcf' },
    ],
    features: [
      {
        group: 'core',
        title: { en: 'Step 1: Studio Portrait Templates', fr: 'Étape 1 : Modèles portrait & logo', es: 'Paso 1: Plantillas de retrato' },
        description: {
          en: 'Start immediately with curated mobile templates featuring high-resolution portraits, curved frames, and crisp brand badges.',
          fr: 'Démarrez avec 5 modèles élégants incluant portraits haute résolution, cadres incurvés et badge logo LocalBoost ou personnalisé.',
          es: 'Comienza con 5 plantillas elegantes con retratos nítidos y badge de marca.',
        },
        highlights: [
          { en: 'Editorial curved portrait active at launch', fr: 'Modèle Portrait incurvé affiché au lancement', es: 'Plantilla Editorial activa al inicio' },
          { en: 'Instant switching across 5 layouts', fr: 'Changement instantané entre 5 mises en page', es: 'Cambio inmediato entre 5 diseños' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Step 2: Complete Contact Profile', fr: 'Étape 2 : Coordonnées complètes', es: 'Paso 2: Perfil completo' },
        description: {
          en: 'Capture work/mobile phones, email, website, full address, bio, fonts, colors, logo, and up to 8 social links in one clean editor.',
          fr: 'Renseignez téléphones, email, site web, adresse complète, biographie, police, couleurs, logo et jusqu’à 8 réseaux sociaux.',
          es: 'Agrega teléfonos, correo, web, dirección, bio, colores, logo y redes sociales.',
        },
        highlights: [
          { en: 'Live iPhone-style preview', fr: 'Aperçu smartphone en temps réel', es: 'Vista previa móvil en vivo' },
          { en: 'Instant .vcf export', fr: 'Téléchargement .vcf immédiat', es: 'Exportación .vcf inmediata' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Step 3: Branded Dynamic QR Code', fr: 'Étape 3 : Code QR dynamique', es: 'Paso 3: Código QR dinámico' },
        description: {
          en: 'Send your finished card directly into the LocalBoost QR Studio with HEX coloring, center logo upload, and PNG/SVG export.',
          fr: 'Envoyez votre carte directement vers le studio QR avec couleur HEX, logo central et export PNG / SVG haute résolution.',
          es: 'Envía tu tarjeta al estudio QR con color HEX, logo central y PNG/SVG.',
        },
        highlights: [
          { en: 'Zero reprinting when details change', fr: 'Aucune réimpression lors des modifications', es: 'Sin reimprimir al editar datos' },
          { en: 'Print-ready PNG & SVG downloads', fr: 'Exports PNG & SVG prêts à imprimer', es: 'Descargas PNG y SVG' },
        ],
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Pick a Template', fr: 'Choisissez un modèle', es: 'Elige una plantilla' }, desc: { en: 'Select from 5 mobile portrait layouts tailored to your brand.', fr: 'Sélectionnez l’un des 5 modèles portrait avec logo.', es: 'Selecciona una de las 5 plantillas.' } },
      { step: '02', title: { en: 'Add Details & Logo', fr: 'Saisissez infos & logo', es: 'Agrega datos y logo' }, desc: { en: 'Enter contacts, upload your portrait/logo, and tune brand colors.', fr: 'Renseignez vos coordonnées, portrait, logo et couleurs.', es: 'Completa datos, foto, logo y colores.' } },
      { step: '03', title: { en: 'Generate Your QR', fr: 'Créez votre QR Code', es: 'Genera tu QR' }, desc: { en: 'Download high-res PNG/SVG or print on cards & counter stands.', fr: 'Téléchargez en PNG/SVG pour cartes papier ou comptoir.', es: 'Descarga en PNG/SVG para imprimir.' } },
    ],
    faqs: [
      {
        q: {
          en: 'What is a digital business card (vCard)?',
          fr: 'Qu’est-ce qu’une carte de visite électronique (vCard) ?',
          es: '¿Qué es una tarjeta de visita electrónica (vCard)?',
        },
        a: {
          en: 'A vCard, or virtual business card, is a digital card that lets you share your contact details electronically — including your name, phone numbers, email, website, social links, and more — with maximum convenience.',
          fr: 'Une vCard, ou carte de visite virtuelle, est une carte électronique qui vous permet de partager facilement vos coordonnées de façon numérique : nom, numéro de téléphone, adresse e-mail, site web, réseaux sociaux et bien plus encore.',
          es: 'Una vCard o tarjeta virtual te permite compartir tus datos de contacto de forma digital — nombre, teléfono, correo, web, redes sociales y más — con total comodidad.',
        },
      },
      {
        q: {
          en: 'What is a vCard QR code?',
          fr: 'Qu’est-ce qu’un code QR pour une vCard ?',
          es: '¿Qué es un código QR para una vCard?',
        },
        a: {
          en: 'A vCard QR code turns your digital business card into one scannable code so anyone can view your profile and save your details directly into their smartphone contacts in one tap.',
          fr: 'Un code QR vCard convertit votre carte de visite numérique en un code unique et scannable pour permettre à vos interlocuteurs d’afficher votre profil et d’enregistrer vos coordonnées sur leur smartphone en un seul geste.',
          es: 'Un código QR vCard convierte tu tarjeta digital en un código escaneable para que cualquiera guarde tus datos en su móvil al instante.',
        },
      },
      {
        q: {
          en: 'Why do I need a digital business card QR code?',
          fr: 'Pourquoi ai-je besoin d’un code QR de carte de visite numérique ?',
          es: '¿Por qué necesito un código QR para mi tarjeta digital?',
        },
        a: {
          en: 'It saves time, money, and paper while helping you connect with valuable contacts in seconds at meetings, trade shows, conferences, or your front desk — and you never have to reprint when your details change.',
          fr: 'Il vous fait gagner du temps, de l’argent et du papier tout en vous connectant à de nouveaux contacts en quelques secondes lors de conférences, rendez-vous, déplacements ou au comptoir — sans avoir à réimprimer vos cartes lors d’une mise à jour.',
          es: 'Ahorra tiempo, dinero y papel al compartir tus datos en segundos en reuniones, eventos o en tu mostrador, sin reimprimir al cambiar tus datos.',
        },
      },
      {
        q: {
          en: 'How do I create a QR code for my digital business card?',
          fr: 'Comment créer un code QR pour une carte de visite numérique ?',
          es: '¿Cómo creo un código QR para mi tarjeta digital?',
        },
        a: {
          en: 'Right here on LocalBoost: Step 1, choose one of the 5 portrait templates. Step 2, enter your contact details, bio, social links, photo, and company logo. Step 3, generate your custom QR code with your brand color and center logo, then download it as PNG or SVG.',
          fr: 'Directement sur LocalBoost : Étape 1, choisissez l’un des 5 modèles portrait. Étape 2, renseignez vos coordonnées, votre bio, vos réseaux, votre photo et votre logo. Étape 3, générez votre code QR personnalisé avec vos couleurs et votre logo central, puis téléchargez-le en PNG ou SVG.',
          es: 'En LocalBoost: Paso 1, elige una plantilla. Paso 2, añade tus datos, foto, logo y redes. Paso 3, genera tu QR personalizado con logo y descárgalo en PNG o SVG.',
        },
      },
      {
        q: {
          en: 'What information can a single vCard QR code store?',
          fr: 'Quelles informations un seul code QR vCard peut-il contenir ?',
          es: '¿Qué información puede almacenar un código QR vCard?',
        },
        a: {
          en: 'A single vCard QR code can hold your full name, job title, company name, street address, mobile and work phone numbers, email, website, social media profiles, a personal bio, your headshot, and your company logo.',
          fr: 'Un seul code QR vCard peut regrouper votre nom complet, votre poste, votre entreprise, votre adresse, vos numéros de téléphone, votre e-mail, votre site web, vos réseaux sociaux, une description personnelle, votre photo de profil et votre logo.',
          es: 'Un solo QR vCard puede incluir nombre, cargo, empresa, dirección, teléfonos, correo, web, redes sociales, biografía, foto de perfil y logo.',
        },
      },
      {
        q: {
          en: 'Can I update my phone number, title, or info later?',
          fr: 'Puis-je modifier les informations stockées dans mon code QR vCard ?',
          es: '¿Puedo modificar la información de mi vCard más tarde?',
        },
        a: {
          en: 'Yes. Open your LocalBoost dashboard, find your published vCard QR code, replace the outdated details with the new ones, and save — every printed QR code updates immediately without reprinting.',
          fr: 'Oui. Dans votre tableau de bord LocalBoost, retrouvez votre code QR vCard publié, remplacez les anciennes informations par les nouvelles et enregistrez : votre carte (?vcard=...) se met à jour instantanément sans changer le code imprimé.',
          es: 'Sí. En tu panel LocalBoost edita tu vCard publicada, guarda los cambios y tu QR impreso mostrará los nuevos datos al instante.',
        },
      },
      {
        q: {
          en: 'Is there a free vCard QR code generator?',
          fr: 'Y a-t-il un générateur gratuit de codes QR vCard ?',
          es: '¿Existe un generador gratuito de códigos QR vCard?',
        },
        a: {
          en: 'Yes. LocalBoost gives you a free online vCard and QR code creator with customizable templates, colors, and logo support for both personal and business use.',
          fr: 'Oui. LocalBoost met à disposition un générateur gratuit de cartes vCard et de codes QR avec modèles, couleurs et logo personnalisables pour un usage personnel ou professionnel.',
          es: 'Sí. LocalBoost ofrece un creador gratuito de vCard y códigos QR en línea con plantillas, colores y logo personalizables.',
        },
      },
    ],
  },
];

export const getServiceById = (id: string): ServiceData =>
  SERVICES_DATA.find((s) => s.id === id) ?? SERVICES_DATA[0];
