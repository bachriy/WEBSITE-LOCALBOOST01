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
      en: 'Combine active Google Business Profile management, 116-factor local audits, geo-grid rank tracking, AI engine visibility, competitor monitoring, and fully automated review workflows.',
      fr: 'Réunissez la gestion active de votre fiche Google, l’audit SEO local 116 facteurs, la carte de classement, la visibilité IA, la veille concurrentielle et l’automatisation complète de vos avis.',
      es: 'Combina la gestión semanal de tu perfil de Google, auditoría de 116 factores, mapa de posiciones, visibilidad IA, vigilancia de competencia y reseñas automatizadas.',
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
      en: 'Four synchronized communication channels engineered for busy salons, barbers, clinics, and field pros whose hands are full when customers call.',
      fr: 'Quatre canaux synchronisés pensés pour les coiffeurs, barbiers, artisans et praticiens occupés lorsque les clients appellent.',
      es: 'Cuatro canales sincronizados para profesionales ocupados cuando entran llamadas o mensajes.',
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
      en: 'Simple Local Business CRM',
      fr: 'CRM simple pour professionnels locaux',
      es: 'CRM simple para negocios locales',
    },
    kicker: {
      en: 'Service 04 · Pipeline & Retention',
      fr: 'Service 04 · Clients & suivi commercial',
      es: 'Servicio 04 · Pipeline y fidelización',
    },
    headline: {
      en: 'Every lead, booking, review, and follow-up in one calm board.',
      fr: 'Chaque prospect, rendez-vous, avis et relance au même endroit.',
      es: 'Cada cliente potencial, reserva y seguimiento en un solo tablero.',
    },
    subheadline: {
      en: 'No bloated enterprise menus. Built specifically for local service businesses to capture website forms, missed calls, scanned cards, and QR scans into repeatable revenue.',
      fr: 'Sans la lourdeur des CRM complexes. Conçu pour transformer automatiquement vos formulaires web, appels manqués, cartes scannées et scans QR en clients fidèles.',
      es: 'Sin menús complejos. Pensado para convertir formularios, llamadas, tarjetas escaneadas y códigos QR en clientes recurrentes.',
    },
    metrics: [
      { value: '5', label: { en: 'Clear pipeline stages', fr: 'Étapes de pipeline claires', es: 'Etapas claras de pipeline' } },
      { value: '360°', label: { en: 'Unified contact timeline', fr: 'Historique contact unifié', es: 'Historial 360°' } },
      { value: 'Auto', label: { en: 'Post-visit review triggers', fr: 'Relances avis post-visite', es: 'Disparadores de reseñas' } },
      { value: 'Team', label: { en: 'Role-ready access control', fr: 'Prêt pour rôles équipe/admin', es: 'Listo para equipos' } },
    ],
    imageAlt: {
      en: 'LocalBoost visual CRM pipeline preview',
      fr: 'Aperçu du pipeline CRM LocalBoost',
      es: 'Vista previa del CRM LocalBoost',
    },
    benefits: [
      { en: 'Automatic capture from Website forms, Voice AI, Missed Calls, Card Scanner & QR codes', fr: 'Capture automatique depuis site web, IA vocale, appels manqués, scanner de cartes et QR codes', es: 'Captura automática desde web, voz IA, escáner y códigos QR' },
      { en: 'Simple visual drag-ready stages from New Lead → Contacted → Booked → Completed → Review Requested', fr: 'Étapes visuelles limpides : Nouveau → Contacté → Réservé → Terminé → Avis demandé', es: 'Etapas claras desde Nuevo lead hasta Reseña solicitada' },
      { en: 'Reminders, quotes, tags, and repeat-visit reactivation campaigns', fr: 'Rappels, devis, étiquettes et campagnes de réactivation anciens clients', es: 'Recordatorios, etiquetas y campañas de reactivación' },
    ],
    features: [
      {
        group: 'core',
        title: { en: 'Visual Opportunity Pipeline', fr: 'Pipeline d’opportunités visuel', es: 'Pipeline visual de oportunidades' },
        description: {
          en: 'See at a glance which inquiries need a quote, which appointments are confirmed, and which completed jobs should trigger a Google review request.',
          fr: 'Visualisez d’un coup d’œil les demandes en attente, les rendez-vous confirmés et les prestations prêtes à recevoir une demande d’avis.',
          es: 'Ve de un vistazo qué clientes esperan respuesta, reserva confirmada o solicitud de reseña.',
        },
        highlights: [
          { en: 'Zero spreadsheet clutter', fr: 'Fini les fichiers dispersés', es: 'Adiós a hojas dispersas' },
          { en: 'Deal value & source tracking', fr: 'Suivi valeur et canal d’origine', es: 'Valor y canal de origen' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Unified Contact Profiles', fr: 'Fiches clients unifiées', es: 'Perfiles unificados' },
        description: {
          en: 'Every call log, SMS reply, email, scanned business card, review, and tag lives inside a single clean timeline.',
          fr: 'Appels, SMS, e-mails, cartes scannées, avis Google et notes internes regroupés sur une chronologie claire.',
          es: 'Llamadas, SMS, correos, tarjetas escaneadas y reseñas en una sola cronología.',
        },
        highlights: [
          { en: 'Smart tags & segmentation', fr: 'Tags intelligents et segments', es: 'Etiquetas y segmentos' },
          { en: 'Instant GDPR consent flags', fr: 'Suivi du consentement RGPD', es: 'Control de consentimiento' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Automated Follow-Up Sequences', fr: 'Séquences de suivi automatisées', es: 'Seguimientos automáticos' },
        description: {
          en: 'Trigger polite reminders before appointments, follow up on open quotes, and automatically request reviews when a stage flips to Completed.',
          fr: 'Rappels avant rendez-vous, relances de devis ouverts et envoi automatique de demande d’avis dès qu’une prestation passe en « Terminée ».',
          es: 'Recordatorios automáticos de citas, presupuestos y reseñas tras completar el servicio.',
        },
        highlights: [
          { en: 'Event-based stage triggers', fr: 'Déclencheurs liés aux étapes', es: 'Disparadores por etapa' },
          { en: 'Pause anytime manually', fr: 'Pause manuelle immédiate', es: 'Pausa manual al instante' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Calendar & Booking Ready', fr: 'Agenda & réservations intégrables', es: 'Agenda y reservas' },
        description: {
          en: 'Sync appointment slots from your website and reduce no-shows with automated confirmation and reminder SMS workflows.',
          fr: 'Centralisez les demandes de créneaux issues du site et limitez les rendez-vous oubliés grâce aux confirmations automatiques.',
          es: 'Sincroniza reservas web y reduce ausencias con recordatorios automáticos.',
        },
        highlights: [
          { en: 'No-show reduction reminders', fr: 'Réduction des absences', es: 'Menos ausencias' },
          { en: 'Multi-staff ready structure', fr: 'Structure prête multi-collaborateurs', es: 'Listo para equipos' },
        ],
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'Import Contacts', fr: 'Import contacts', es: 'Importar contactos' }, desc: { en: 'Bring existing CSV customers or start fresh from live forms and scans.', fr: 'Import CSV simple ou alimentation directe par formulaires et scans.', es: 'Importa CSV o capta desde formularios.' } },
      { step: '02', title: { en: 'Tailor Stages & Tags', fr: 'Adapter étapes & tags', es: 'Ajustar etapas' }, desc: { en: 'Match the pipeline to your salon, trade, clinic, or agency workflow.', fr: 'Adaptez le pipeline à votre métier en quelques clics.', es: 'Adapta el tablero a tu negocio.' } },
      { step: '03', title: { en: 'Turn On Automations', fr: 'Activer les relances', es: 'Activar automatizaciones' }, desc: { en: 'Connect missed-call texts, review invitations, and repeat-visit nudges.', fr: 'Reliez les SMS, rappels et demandes d’avis automatiques.', es: 'Conecta recordatorios y reseñas.' } },
    ],
    faqs: [
      {
        q: { en: 'Can the CRM work alongside our existing booking software?', fr: 'Le CRM fonctionne-t-il avec notre logiciel actuel ?', es: '¿Funciona junto a nuestro software actual?' },
        a: { en: 'Yes. Leads can be exported, mirrored via webhooks, or routed directly into LocalBoost CRM for unified messaging and review automation.', fr: 'Oui. Les contacts peuvent être exportés ou synchronisés par webhook avec vos outils existants.', es: 'Sí, mediante exportación o webhooks.' },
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
      en: 'Service 06 · Offline-to-Online Bridge',
      fr: 'Service 06 · Lien physique-digital',
      es: 'Servicio 06 · Puente físico-digital',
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
      { value: 'Dynamic', label: { en: 'Edit link without reprinting', fr: 'Lien modifiable sans réimprimer', es: 'Editable sin reimprimir' } },
      { value: '6 types', label: { en: 'Review, vCard, Booking, Wi-Fi...', fr: 'Avis, vCard, RDV, Wi-Fi...', es: 'Reseñas, vCard, Citas...' } },
      { value: 'SVG/PNG', label: { en: 'Print-ready high resolution', fr: 'Exports haute résolution', es: 'Descarga lista para imprimir' } },
      { value: 'Live', label: { en: 'Scan analytics per stand', fr: 'Statistiques par support', es: 'Analítica por soporte' } },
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
        q: { en: 'What happens if my website URL changes later?', fr: 'Que se passe-t-il si mon lien change plus tard ?', es: '¿Qué pasa si cambio la URL después?' },
        a: { en: 'Dynamic QR codes point through a redirect rule you control in your dashboard, so printed counter stands and flyers keep working seamlessly.', fr: 'Les codes QR dynamiques redirigent via une règle éditable : vos supports imprimés continuent de fonctionner sans réimpression.', es: 'Los QR dinámicos permiten editar el enlace sin reimprimir tus soportes.' },
      },
    ],
  },
];

export const getServiceById = (id: string): ServiceData =>
  SERVICES_DATA.find((s) => s.id === id) ?? SERVICES_DATA[0];
