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
        q: { en: 'What does the initial Google Business Profile optimization include?', fr: 'Que comprend l’optimisation initiale de ma fiche Google ?', es: '¿Qué incluye la optimización inicial de mi perfil de Google?' },
        a: { en: 'Our team reviews and refreshes your main and secondary categories, services list, business description, opening hours, practical attributes, photos, and questions-and-answers so local customers clearly understand what you offer.', fr: 'Notre équipe revoit et enrichit vos catégories principale et secondaires, la liste de vos services, votre description, vos horaires, vos attributs pratiques, vos photos et la rubrique questions-réponses afin que les clients locaux comprennent immédiatement votre offre.', es: 'Nuestro equipo revisa y mejora tus categorías, lista de servicios, descripción, horarios, atributos útiles, fotos y preguntas frecuentes para que los vecinos entiendan claramente qué ofreces.' },
      },
      {
        q: { en: 'How quickly can I notice better local visibility on Google Maps?', fr: 'En combien de temps peut-on voir des progrès sur Google Maps ?', es: '¿En cuánto tiempo se notan mejoras en Google Maps?' },
        a: { en: 'Every neighborhood and level of competition is different, yet many businesses notice clearer profile activity, stronger impressions, and more regular calls within the first few weeks as fresh posts, photos, and reviews build steadily.', fr: 'Chaque quartier et chaque métier évoluent à leur rythme, mais de nombreuses entreprises constatent une fiche plus active, davantage de vues et des appels plus réguliers dès les premières semaines grâce aux nouveaux posts, photos et avis.', es: 'Cada zona y sector es distinto, pero muchos negocios ven mayor movimiento en su perfil, más visitas y más llamadas en las primeras semanas gracias a las publicaciones, fotos y reseñas constantes.' },
      },
      {
        q: { en: 'Do I have to log in and write Google Posts or reply to reviews myself?', fr: 'Dois-je rédiger moi-même les posts Google et répondre aux avis ?', es: '¿Tengo que escribir yo mismo los posts y responder reseñas?' },
        a: { en: 'No. Our team takes care of preparing weekly posts, replying warmly to positive reviews in your tone, and keeping your profile active — while you simply follow your progress and results in your client view.', fr: 'Non. Notre équipe s’occupe de préparer les publications hebdomadaires, de répondre avec chaleur à vos avis positifs dans votre ton et d’animer votre fiche — vous suivez simplement vos résultats dans votre espace client.', es: 'No. Nuestro equipo prepara las publicaciones semanales, responde con cercanía a tus reseñas positivas y mantiene vivo tu perfil mientras tú sigues el progreso desde tu vista de cliente.' },
      },
      {
        q: { en: 'How do you help turn past satisfied customers into new 5-star reviews?', fr: 'Comment transformez-vous mes anciens clients satisfaits en avis 5 étoiles ?', es: '¿Cómo ayudáis a conseguir reseñas de clientes satisfechos anteriores?' },
        a: { en: 'We reach out gently in small weekly groups with a short, polite thank-you message and a direct review link — stopping automatically as soon as someone responds so no customer ever feels bothered.', fr: 'Nous invitons avec douceur vos clients satisfaits par petits groupes chaque semaine via un court message poli et un lien direct vers Google — en arrêtant toute relance dès qu’ils répondent pour ne jamais les déranger.', es: 'Invitamos con suavidad a tus clientes satisfechos en pequeños grupos semanales mediante un mensaje amable con enlace directo, deteniendo cualquier recordatorio en cuanto responden.' },
      },
      {
        q: { en: 'What happens when my business receives a negative or unfair review?', fr: 'Que se passe-t-il si je reçois un avis négatif ou injuste ?', es: '¿Qué ocurre si recibo una reseña negativa o injusta?' },
        a: { en: 'We help craft a calm, respectful public reply that protects your reputation in front of future customers — and when a comment breaks Google’s guidelines, we guide the review request to ask for its removal.', fr: 'Nous préparons une réponse calme et respectueuse qui protège votre image auprès des futurs lecteurs — et lorsqu’un avis ne respecte pas les règles de Google, nous accompagnons la demande de signalement et de retrait.', es: 'Redactamos una respuesta serena y respetuosa que cuida tu reputación ante futuros clientes, y cuando un comentario incumple las normas de Google, gestionamos la solicitud de revisión.' },
      },
      {
        q: { en: 'Why does ranking vary from one neighborhood street to another?', fr: 'Pourquoi ma position change-t-elle d’une rue ou d’un quartier à l’autre ?', es: '¿Por qué mi posición varía de un barrio a otro?' },
        a: { en: 'Google Maps heavily weighs distance from the person searching. Checking how you show up across surrounding streets reveals exactly where your visibility is already strong and where extra care will bring new inquiries.', fr: 'Google Maps tient fortement compte de la distance entre votre adresse et l’internaute. Observer votre présence sur les quartiers voisins montre précisément où vous êtes déjà fort et où quelques améliorations attireront de nouveaux appels.', es: 'Google Maps tiene muy en cuenta la cercanía al usuario. Ver cómo apareces en distintos barrios muestra dónde ya destacas y dónde conviene reforzar tu presencia para ganar llamadas.' },
      },
      {
        q: { en: 'Can this help modern AI assistants recommend my business too?', fr: 'Est-ce que cela aide aussi les assistants IA à recommander mon entreprise ?', es: '¿Esto también ayuda a que los asistentes de IA recomienden mi negocio?' },
        a: { en: 'Yes. Clear service descriptions, accurate opening hours, consistent contact details across the web, and real customer reviews make it much easier for conversational assistants to recommend your business with confidence.', fr: 'Oui. Des services clairement décrits, des horaires fiables, des coordonnées identiques partout et des avis clients détaillés permettent aux assistants modernes de recommander votre entreprise beaucoup plus facilement.', es: 'Sí. Servicios bien explicados, horarios exactos, datos coherentes en internet y reseñas detalladas facilitan que los asistentes modernos recomienden tu negocio.' },
      },
      {
        q: { en: 'Do I keep full ownership of my Google Business Profile?', fr: 'Est-ce que je reste toujours propriétaire de ma fiche Google ?', es: '¿Sigo siendo siempre el propietario de mi perfil de Google?' },
        a: { en: 'Always. Your business profile, photos, and customer reviews remain 100% yours at every moment. Our team simply helps manage and improve it on your behalf.', fr: 'Toujours. Votre fiche Google, vos photos et vos avis clients vous appartiennent intégralement à chaque instant. Notre équipe agit uniquement pour vous aider à la développer.', es: 'Siempre. Tu ficha, fotos y reseñas te pertenecen al 100 % en todo momento; nuestro equipo solo te ayuda a cuidarla y hacerla crecer.' },
      },
      {
        q: { en: 'Does this service work for home-service trades without a public storefront?', fr: 'Ce service fonctionne-t-il pour les artisans sans boutique ouverte au public ?', es: '¿Sirve para profesionales a domicilio sin local abierto al público?' },
        a: { en: 'Yes. Plumbers, electricians, roofers, cleaners, and mobile pros benefit enormously from clear service-area optimization covering every nearby town they drive to.', fr: 'Oui. Les plombiers, électriciens, couvreurs, chauffagistes et professionnels mobiles profitent pleinement d’une fiche pensée pour couvrir toutes les villes où ils interviennent.', es: 'Sí. Fontaneros, electricistas, limpiadores y técnicos móviles aprovechan muchísimo la optimización por zonas reales de servicio.' },
      },
      {
        q: { en: 'What kind of progress updates will I receive?', fr: 'Quel type de suivi vais-je recevoir sur mes résultats ?', es: '¿Qué tipo de seguimiento recibiré sobre mis resultados?' },
        a: { en: 'You receive clear, easy-to-read summaries showing profile views, calls, reviews gained, posts published, and your next planned steps — without overwhelming jargon or cluttered charts.', fr: 'Vous retrouvez des bilans simples et lisibles présentant vos vues, vos appels, vos nouveaux avis, vos publications et les prochaines actions prévues — sans jargon ni graphiques compliqués.', es: 'Recibes resúmenes sencillos y claros con visitas, llamadas, nuevas reseñas, publicaciones y próximos pasos, sin tecnicismos ni gráficos confusos.' },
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
      en: 'Service 02 · PRO & 3D Websites for Local Pros',
      fr: 'Service 02 · Sites Web PRO & 3D pour entreprises locales',
      es: 'Servicio 02 · Webs PRO y 3D para negocios locales',
    },
    headline: {
      en: 'Your website should book jobs — not just sit there.',
      fr: 'Votre site web doit réserver des clients — pas juste rester en ligne.',
      es: 'Tu sitio web debe conseguir trabajos — no solo estar en línea.',
    },
    subheadline: {
      en: 'Custom $3,500+ conversion websites built for home services and local businesses by the same team managing your reviews. Pay monthly with zero setup fee, SEO / GEO / AEO structure from day one, CRM & quotation integration, chatbot and AI Voice to answer calls and book appointments, and unlimited revisions in 2 business days.',
      fr: 'Des sites d’une valeur de plus de 3 500 $ conçus pour les entreprises de services à domicile et commerces locaux. Payez au mois sans frais de mise en place : optimisation SEO, GEO et AEO dès le départ, connexion CRM & devis, chatbot et IA vocale (AI Voice) pour répondre aux appels et prendre des rendez-vous, option 3D performante et révisions illimitées sous 2 jours ouvrables.',
      es: 'Webs de más de $3,500 diseñadas para servicios a domicilio y negocios locales. Paga al mes sin coste inicial: estructura SEO, GEO y AEO desde el día 1, conexión con CRM y presupuestos, chatbot e IA de voz (AI Voice) para responder llamadas y reservar citas, opción 3D y revisiones ilimitadas en 2 días laborables.',
    },
    bannerHeadline: {
      en: 'No setup fees. No contract. 30-day money-back guarantee. Your monthly rate stays locked.',
      fr: 'Aucuns frais d’installation. Aucun contrat. Garantie satisfait ou remboursé de 30 jours. Tarif verrouillé.',
      es: 'Sin costes de inicio. Sin permanencia. Garantía de 30 días. Tu tarifa mensual queda fija.',
    },
    bannerSubline: {
      en: 'We build the complete website first so you can validate every page, quote form, and local SEO structure before committing long term.',
      fr: 'Nous concevons d’abord l’intégralité de votre site afin que vous validiez chaque page, vos formulaires de devis et votre structure locale avant tout engagement long terme.',
      es: 'Primero creamos tu web completa para que valides cada página, formulario de presupuesto y estructura local sin riesgos.',
    },
    image: ASSETS.websitesStudio,
    imageAlt: {
      en: 'Minimalist modern studio desk featuring an architectural computer workstation',
      fr: 'Bureau de studio moderne minimaliste avec poste de travail élégant',
      es: 'Escritorio de estudio minimalista con estación de trabajo moderna',
    },
    metrics: [
      { value: '2 days', label: { en: 'Unlimited revisions SLA', fr: 'Révisions illimitées (2 j)', es: 'Revisiones ilimitadas (2 d)' } },
      { value: '20–40', label: { en: 'SEO / GEO / AEO pages', fr: 'Pages SEO, GEO & AEO', es: 'Páginas SEO, GEO y AEO' } },
      { value: '30 days', label: { en: 'Money-back guarantee', fr: 'Garantie remboursement', es: 'Garantía de reembolso' } },
      { value: 'Locked', label: { en: 'Monthly rate forever', fr: 'Prix verrouillé garanti', es: 'Precio mensual fijo' } },
    ],
    benefits: [
      { en: 'Built to book jobs: instant quote button, click-to-call, and contact form above the fold on every page', fr: 'Conçu pour réserver des clients : devis instantané, clic-pour-appeler et formulaire en haut de chaque page', es: 'Diseñada para reservar trabajos: presupuesto instantáneo, llamada directa y formulario en cada página' },
      { en: 'Structured for SEO, GEO & AEO — ready for Google Maps, ChatGPT, and AI search recommendations', fr: 'Optimisé SEO, GEO et AEO — structuré pour Google, ChatGPT et les moteurs de réponse IA', es: 'Optimizada para SEO, GEO y AEO — lista para Google, ChatGPT y respuestas de IA' },
      { en: 'Connects directly to your quotation software, CRM forms, WhatsApp, and optional 3D experiences', fr: 'Compatible avec votre logiciel de devis, votre CRM, WhatsApp et des modules 3D optionnels fluides', es: 'Conectada a tu software de presupuestos, CRM, WhatsApp y experiencias 3D opcionales' },
    ],
    features: [
      {
        group: 'core',
        title: { en: 'Built to Book Jobs', fr: 'Conçu pour réserver des emplois', es: 'Diseñado para reservar trabajos' },
        description: {
          en: 'Instant quote button, click-to-call action, and contact form positioned at the top of every page.',
          fr: 'Bouton de devis instantané, fonction « cliquer pour appeler » et formulaire de contact en haut de chaque page.',
          es: 'Botón de presupuesto instantáneo, llamada directa y formulario visible en la parte superior de cada página.',
        },
        highlights: [
          { en: 'Above-the-fold conversion layout', fr: 'Conversion visible dès l’arrivée', es: 'Conversión en primer pantallazo' },
          { en: 'Automated SMS new-lead alerts', fr: 'Alertes SMS nouveaux prospects', es: 'Alertas SMS por nuevo lead' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Built for SEO, GEO & AEO', fr: 'Conçu pour le SEO, le GEO et l’AEO', es: 'Diseñado para SEO, GEO y AEO' },
        description: {
          en: 'Dedicated service and city pages structured with Schema.org so Google and AI assistants like ChatGPT can understand and cite your business.',
          fr: 'Chaque page est structurée pour cibler vos services et vos villes, et être comprise par Google, ChatGPT et les autres outils d’IA.',
          es: 'Páginas por servicio y ciudad con datos estructurados para Google, ChatGPT y motores de respuesta IA.',
        },
        highlights: [
          { en: 'LocalBusiness & FAQPage schema', fr: 'Données structurées LocalBusiness & FAQ', es: 'Schema LocalBusiness y FAQ' },
          { en: 'XML sitemap, robots.txt & indexing', fr: 'Sitemap XML, robots.txt & Search Console', es: 'Sitemap XML, robots.txt e indexación' },
        ],
      },
      {
        group: 'core',
        title: { en: 'CRM & Quotation Software Compatible', fr: 'Compatible CRM & logiciel de devis', es: 'Compatible con CRM y presupuestos' },
        description: {
          en: 'Embed your existing quotation forms or route every new lead automatically into your CRM via webhook or API.',
          fr: 'Intégrez les formulaires de devis de votre CRM ou envoyez automatiquement les prospects vers votre espace client.',
          es: 'Integra los formularios de presupuesto de tu CRM o envía automáticamente los leads por webhook o API.',
        },
        highlights: [
          { en: 'Embedded forms or webhook routing', fr: 'Formulaires intégrés ou webhooks', es: 'Formularios integrados o webhooks' },
          { en: 'Instant lead & estimate capture', fr: 'Capture instantanée des demandes', es: 'Captura inmediata de solicitudes' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Unlimited Revisions in 2 Business Days', fr: 'Révisions illimitées en 2 jours ouvrables', es: 'Revisiones ilimitadas en 2 días' },
        description: {
          en: 'Photo swaps, copy edits, pricing updates, or color adjustments — send a request and see changes live in 2 business days.',
          fr: 'Modifications de photos, textes et couleurs : demandez-les, elles sont effectives sous deux jours ouvrables.',
          es: 'Cambios de fotos, textos o colores: pídelos y estarán publicados en 2 días laborables.',
        },
        highlights: [
          { en: 'No hourly edit surprises', fr: 'Aucune facturation à la retouche', es: 'Sin costes extra por edición' },
          { en: 'Dedicated project manager', fr: 'Chef de projet dédié', es: 'Gestor de proyecto dedicado' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Cancel Anytime · Price Locked Forever', fr: 'Annulation libre · Prix garanti', es: 'Cancela cuando quieras · Precio fijo' },
        description: {
          en: 'No long-term lock-in, no cancellation fees, and your monthly price never increases — or buy outright upfront and save.',
          fr: 'Sans contrat bloquant, résiliation à tout moment et tarif mensuel garanti sans augmentation. Achat direct également possible.',
          es: 'Sin contrato, sin penalizaciones y con tu tarifa mensual fija para siempre, o compra directa con ahorro.',
        },
        highlights: [
          { en: 'Own it after 24 months or day 1', fr: 'Propriété dès 24 mois ou à l’achat', es: 'Propiedad en 24 meses o compra directa' },
          { en: '30-day money-back guarantee', fr: 'Garantie satisfait ou remboursé 30 j', es: 'Garantía de reembolso 30 días' },
        ],
      },
      {
        group: 'core',
        title: { en: 'Established Local Brand & Optional 3D', fr: 'Image de leader local & option 3D', es: 'Imagen de líder local y opción 3D' },
        description: {
          en: 'Premium, custom visual identity with optional interactive 3D hero elements designed to preserve fast mobile speed.',
          fr: 'Un design haut de gamme et personnalisé qui fait de vous le choix évident sur votre marché, avec option 3D ultra-fluide.',
          es: 'Diseño premium a medida que te convierte en la opción evidente de tu ciudad, con opción 3D ligera.',
        },
        highlights: [
          { en: 'Custom brand palette & typography', fr: 'Identité visuelle sur mesure', es: 'Paleta y tipografía personalizadas' },
          { en: 'WordPress, Elementor & ZIP export ready', fr: 'Compatible hébergement, WordPress & Elementor', es: 'Compatible con hosting, WordPress y Elementor' },
        ],
      },
    ],
    roadmap: [
      { step: '01', title: { en: 'We Gather Your Brand', fr: 'Collecte de vos éléments', es: 'Recogemos tu marca' }, desc: { en: 'Services, target cities, photos, design inspirations, and CRM/quote links collected once.', fr: 'Services, villes cibles, photos, inspirations visuelles et liens CRM/devis réunis en une fois.', es: 'Servicios, ciudades, fotos, referencias y conexión CRM en un solo paso.' } },
      { step: '02', title: { en: 'We Build First (7 Days)', fr: 'Nous construisons d’abord', es: 'Construimos primero' }, desc: { en: 'Complete live preview built within ~7 business days — your initial risk is just one month.', fr: 'Site complet présenté en aperçu sous ~7 jours ouvrables avant tout engagement durable.', es: 'Vista previa completa en ~7 días laborables antes de comprometerte a largo plazo.' } },
      { step: '03', title: { en: 'Connect & Index', fr: 'Connexion & indexation', es: 'Conexión e indexación' }, desc: { en: 'Domain, SSL, Google Search Console indexing, CRM webhooks, WhatsApp, and analytics live.', fr: 'Domaine, SSL, soumission Google Search Console, webhooks CRM, WhatsApp et analytique activés.', es: 'Dominio, SSL, Search Console, webhooks CRM, WhatsApp y analítica listos.' } },
      { step: '04', title: { en: 'Unlimited Updates & Growth', fr: 'Révisions & croissance', es: 'Cambios y crecimiento' }, desc: { en: 'Unlimited revisions completed within 2 business days, plus ongoing hosting, security, and support.', fr: 'Révisions illimitées effectuées sous 2 jours ouvrables, avec hébergement, sécurité et suivi inclus.', es: 'Revisiones ilimitadas en 2 días laborables, con alojamiento, seguridad y soporte incluidos.' } },
    ],
    faqs: [
      {
        q: { en: 'How does pricing work?', fr: 'Comment fonctionne la tarification ?', es: '¿Cómo funciona la tarifa?' },
        a: { en: 'You pay a fixed monthly rate for 24 months with zero setup fees — hosting, security, and unlimited 2-business-day revisions are all included. After 24 months, the site is paid off and belongs to you, and your plan transitions to the optional “Hosting Only” plan at $95/mo.', fr: 'Vous payez un tarif mensuel fixe pendant 24 mois, sans frais d’installation. L’hébergement, la sécurité et les révisions illimitées sous 2 jours ouvrables sont inclus. Après 24 mois, le site est intégralement payé et devient votre propriété ; le forfait passe alors à l’option « Hébergement seul » à 95 $ par mois (optionnel).', es: 'Pagas una cuota mensual fija durante 24 meses sin coste inicial, con alojamiento, seguridad y cambios ilimitados incluidos. Tras 24 meses la web es tuya y pasa a la opción «Solo alojamiento» por $95/mes (opcional).' },
      },
      {
        q: { en: 'Can I just buy the website outright?', fr: 'Puis-je simplement acheter le site directement ?', es: '¿Puedo comprar la web directamente en un solo pago?' },
        a: { en: 'Yes. Every tier offers a one-time buyout option that saves you up to $1,557 compared to 24 monthly payments (Starter $2,665, Standard $3,000, Scale / 3D $4,659). You get full ownership from day one.', fr: 'Oui. Chaque forfait propose un achat unique permettant d’économiser jusqu’à 1 557 $ par rapport au paiement mensuel sur 24 mois (Starter 2 665 $, Standard 3 000 $, Scale / 3D 4 659 $). Vous êtes propriétaire dès le premier jour.', es: 'Sí. Cada plan ofrece compra única con un ahorro de hasta $1,557 frente a 24 mensualidades (Starter $2,665, Standard $3,000, Scale / 3D $4,659).' },
      },
      {
        q: { en: 'Do I own the website?', fr: 'Le site web m’appartient-il ?', es: '¿Soy propietario del sitio web?' },
        a: { en: 'Yes. With a buyout you own the site immediately; on a monthly plan you own it in full after 24 payments. Your domain name, logo, photos, and business content always remain 100% yours.', fr: 'Oui. En achat direct, le site vous appartient immédiatement ; en mensuel, vous en devenez pleinement propriétaire après 24 mensualités. Votre nom de domaine, votre logo, vos photos et vos contenus restent toujours 100 % à vous.', es: 'Sí. Con compra única eres dueño desde el día 1; con pago mensual, al completar las 24 cuotas. Tu dominio, marca, fotos y contenidos siempre son tuyos.' },
      },
      {
        q: { en: 'Is there a contract?', fr: 'Existe-t-il un contrat ?', es: '¿Existe algún contrato de permanencia?' },
        a: { en: 'No. There are no long-term contracts and no cancellation fees on monthly plans. If it is not working for your business, you can cancel anytime.', fr: 'Non. Il n’y a aucun contrat bloquant ni aucuns frais de résiliation sur les forfaits mensuels. Si cela ne vous convient plus, vous pouvez arrêter à tout moment.', es: 'No. No hay contratos largos ni penalizaciones por cancelar. Si no te convence, puedes cancelar cuando quieras.' },
      },
      {
        q: { en: 'Will my monthly price ever go up?', fr: 'Mon prix va-t-il augmenter ?', es: '¿Subirá mi precio mensual con el tiempo?' },
        a: { en: 'Never. Your monthly rate is locked in from day one — no surprise increase at month 12, month 24, or renewal.', fr: 'Jamais. Votre tarif mensuel est verrouillé dès le premier jour : aucune hausse cachée ni au 12e mois, ni au 24e mois.', es: 'Nunca. Tu tarifa mensual queda bloqueada desde el primer día, sin subidas sorpresa en el mes 12 ni en el 24.' },
      },
      {
        q: { en: 'How fast will my website be built?', fr: 'À quelle vitesse mon site sera-t-il construit ?', es: '¿Qué tan rápido estará construida mi web?' },
        a: { en: 'Once we receive your business info, services, and photos, your first complete live preview is typically ready in around 7 business days — including mobile layout, quote forms, and SEO structure.', fr: 'Dès réception de vos informations, services et photos, votre première version complète est généralement prête sous environ 7 jours ouvrables (version mobile, formulaires de devis et structure SEO inclus).', es: 'Una vez recibimos tu información, servicios y fotos, tu primera versión completa suele estar lista en unos 7 días laborables.' },
      },
      {
        q: { en: 'Will it work with my quotation software and CRM?', fr: 'Est-ce que cela fonctionnera avec mon logiciel de devis ?', es: '¿Funcionará con mi software de presupuestos y CRM?' },
        a: { en: 'Yes. We embed your existing booking or estimate forms directly onto the site, link to external quote software, or route every new lead automatically into your CRM via webhook/API (including LocalBoost CRM).', fr: 'Oui. Nous pouvons intégrer vos formulaires de devis existants directement dans les pages, relier votre logiciel externe, ou envoyer chaque prospect automatiquement dans votre CRM via webhook/API (dont le CRM LocalBoost).', es: 'Sí. Integramos tus formularios de presupuesto actuales, enlazamos tu software externo o enviamos cada lead automáticamente a tu CRM mediante webhook o API.' },
      },
      {
        q: { en: 'What happens if I need changes on my website?', fr: 'Que se passe-t-il si j’ai besoin de modifications sur mon site ?', es: '¿Qué pasa si necesito cambios en mi web?' },
        a: { en: 'Unlimited revisions are included with every plan and delivered within 2 business days. Simply request text changes, new photos, seasonal promos, or color tweaks — zero hourly bills.', fr: 'Des révisions illimitées sont incluses dans chaque forfait et livrées sous deux jours ouvrables. Demandez une modification de texte, photo, offre ou couleur : aucune facturation horaire supplémentaire.', es: 'Tienes revisiones ilimitadas incluidas y entregadas en 2 días laborables. Pide cambios de texto, fotos, promociones o colores sin costes extra.' },
      },
      {
        q: { en: 'What if I don’t like it?', fr: 'Et si ça ne me plaît pas ?', es: '¿Y si no me gusta el resultado?' },
        a: { en: 'We build the full site first and back every plan with a 30-day money-back guarantee. If you are not satisfied during your first 30 days, you receive a full refund — no friction, no hard feelings.', fr: 'Nous créons d’abord le site complet et offrons une garantie satisfait ou remboursé de 30 jours. Si le résultat ne vous convient pas durant les 30 premiers jours, vous êtes intégralement remboursé sans justification compliquée.', es: 'Construimos la web primero y te cubrimos con una garantía de reembolso de 30 días. Si no quedas satisfecho, te devolvemos el importe íntegro.' },
      },
      {
        q: { en: 'How are SEO, GEO, and AEO built into every page?', fr: 'Comment le SEO, le GEO et l’AEO sont-ils intégrés ?', es: '¿Cómo se integran SEO, GEO y AEO en cada página?' },
        a: { en: 'Every page ships with clean HTML5 semantics, unique meta titles/descriptions, Open Graph tags, LocalBusiness and FAQPage Schema.org markup, XML sitemap, robots.txt, and clear question-based answers designed for Google and AI platforms like ChatGPT. No agency can guarantee rankings, so we implement proven technical best practices.', fr: 'Chaque page intègre une structure HTML5 sémantique, des balises méta uniques, le balisage Open Graph, les schémas LocalBusiness et FAQPage, un sitemap XML, robots.txt et des réponses structurées lisibles par Google et ChatGPT. Nous ne garantissons jamais un classement exact, mais appliquons les meilleures pratiques pour maximiser votre découvrabilité.', es: 'Cada página incluye HTML5 semántico, metaetiquetas únicas, Open Graph, Schema LocalBusiness y FAQPage, sitemap XML, robots.txt y respuestas claras pensadas para Google y ChatGPT.' },
      },
      {
        q: { en: 'Will optional 3D effects slow down my website on phones?', fr: 'Les effets 3D optionnels ralentissent-ils le site sur mobile ?', es: '¿Los efectos 3D opcionales ralentizan la web en móvil?' },
        a: { en: 'No. 3D elements are strictly optional, lightweight, and respect reduced-motion settings so mobile visitors always get a crisp, fast-loading experience.', fr: 'Non. Les éléments 3D restent entièrement optionnels, très légers et respectent les préférences de mouvement réduit afin de préserver une excellente rapidité sur smartphone.', es: 'No. Los elementos 3D son opcionales, ligeros y respetan el ahorro de movimiento para mantener una carga rápida en móvil.' },
      },
      {
        q: { en: 'Can my site display Google 5-star reviews and multiple languages?', fr: 'Mon site peut-il afficher mes avis Google et plusieurs langues ?', es: '¿Puede mostrar mis reseñas de Google y varios idiomas?' },
        a: { en: 'Yes. We embed clean review showcase sections next to your service offers and support multilingual structures (English, French, Spanish) as well as WordPress/Elementor and standard hosting exports.', fr: 'Oui. Vos avis clients 5 étoiles sont mis en avant juste à côté de vos prestations, et votre site peut être structuré en plusieurs langues (français, anglais, espagnol) avec compatibilité hébergement standard, WordPress et Elementor.', es: 'Sí. Mostramos tus reseñas de 5 estrellas junto a tus servicios y soportamos varios idiomas además de exportación compatible con hosting estándar, WordPress y Elementor.' },
      },
    ],
  },
  {
    id: 'ai-communication',
    order: '03',
    navLabel: {
      en: 'AI Voice & Calls',
      fr: 'IA Vocale & Appels',
      es: 'IA de Voz y Llamadas',
    },
    shortTitle: {
      en: 'AI Voice Receptionist & Call Management',
      fr: 'Réceptionniste Vocal IA & Gestion des appels',
      es: 'Recepcionista de Voz IA y Llamadas',
    },
    kicker: {
      en: 'Effortless Caller Reception',
      fr: 'Accueil client sans effort',
      es: 'Atención cercana sin esfuerzo',
    },
    headline: {
      en: 'Never lose a customer just because you are busy and cannot answer the phone.',
      fr: 'Ne perdez plus jamais un client parce que vous êtes occupé et ne pouvez pas décrocher.',
      es: 'No pierdas más clientes solo por estar ocupado y no poder contestar el teléfono.',
    },
    subheadline: {
      en: 'Keep your hands free and your focus on your work. A warm, natural-sounding voice welcomes your callers day and night, saves you hours of phone tag every week, gathers what they need, and sends you every ready-to-book inquiry — for plumbers, roofers, HVAC pros, clinics, salons, and local businesses.',
      fr: 'Gardez l’esprit libre et restez concentré sur votre métier. Une voix chaleureuse et naturelle accueille vos clients jour et nuit, vous fait gagner des heures chaque semaine, note l’essentiel de leur demande et vous transmet chaque rendez-vous prêt à confirmer.',
      es: 'Concéntrate en tu trabajo con total tranquilidad. Una voz cálida y natural saluda a tus clientes día y noche, te ahorra horas cada semana, recoge lo importante y te envía cada solicitud lista para confirmar.',
    },
    bannerHeadline: {
      en: 'A warm, natural voice that welcomes every caller — so your business stays open even when your hands are full.',
      fr: 'Une voix chaleureuse qui accueille chaque client — pour rester disponible même quand vous êtes occupé.',
      es: 'Una voz cercana que atiende cada llamada — para estar disponible incluso cuando estás ocupado.',
    },
    bannerSubline: {
      en: 'Our team sets everything up for your business and keeps it running smoothly. You simply enjoy saved time, happier callers, and more confirmed bookings.',
      fr: 'Notre équipe s’occupe de toute la mise en place et du suivi. Vous profitez simplement du temps gagné, de clients mieux accueillis et de plus de demandes confirmées.',
      es: 'Nuestro equipo se encarga de toda la configuración y el seguimiento. Tú disfrutas de más tiempo libre, clientes bien atendidos y más solicitudes confirmadas.',
    },
    image: ASSETS.artisanPlumberBusy,
    imageAlt: {
      en: 'Plumber kneeling under a kitchen sink with both hands tightening brass pipes while a phone rings out of reach on the counter',
      fr: 'Plombier agenouillé sous un évier les deux mains occupées par des clés pendant que son téléphone sonne hors de portée',
      es: 'Fontanero bajo un fregadero con ambas manos ocupadas mientras su teléfono suena fuera de alcance',
    },
    metrics: [],
    benefits: [
      { en: 'A natural, welcoming voice that greets every caller warmly — even evenings, weekends, and peak hours', fr: 'Une voix naturelle et chaleureuse qui accueille chaque appelant avec soin — soirs, week-ends et heures de pointe', es: 'Una voz natural y cercana que recibe a cada cliente con calidez, incluso noches y fines de semana' },
      { en: 'Save hours every week: no more endless voicemails, repeating business hours, or chasing cold callbacks', fr: 'Gagnez des heures chaque semaine : fini les messages vocaux interminables, les horaires répétés et les rappels tardifs', es: 'Ahorra horas semanales: sin buzones largos ni repetir horarios y precios una y otra vez' },
      { en: 'Stay focused on your clients or job site while every new request is neatly summarized and ready for you', fr: 'Restez concentré sur vos clients ou chantiers pendant que chaque demande est résumée et classée pour vous', es: 'Atiende a tus clientes con calma mientras cada nueva solicitud queda resumida y lista para ti' },
      { en: 'Let website visitors reach you effortlessly with a friendly call button that fits right onto your site', fr: 'Permettez aux visiteurs de votre site de vous joindre facilement grâce à un simple bouton d’appel intégré', es: 'Facilita que los visitantes de tu web te contacten con un botón de llamada directo y amigable' },
    ],
    features: [
      {
        group: 'core',
        image: ASSETS.artisanBarberBusy,
        imageAlt: {
          en: 'Barber carefully cutting hair with scissors and comb in both hands while a phone rests glowing on the walnut counter',
          fr: 'Coiffeur barbier concentré avec ciseaux et peigne dans les mains pendant que son téléphone reste posé sur le comptoir',
          es: 'Barbero cortando el cabello con ambas manos ocupadas mientras el teléfono brilla sobre la mesa',
        },
        title: { en: 'Natural AI Voice Receptionist', fr: 'Accueil vocal naturel & chaleureux', es: 'Recepcionista de voz natural' },
        description: {
          en: 'When you are with a customer, driving, or closed for the day, a calm, natural voice picks up warmly, answers everyday questions (hours, location, pricing), and notes who called and why.',
          fr: 'Lorsque vous êtes en rendez-vous, sur la route ou fermé, une voix calme et naturelle décroche avec courtoisie, répond aux questions courantes (horaires, zone, tarifs) et note qui vous appelle et pourquoi.',
          es: 'Cuando estás con un cliente, conduciendo o cerrado, una voz natural contesta amablemente, resuelve dudas frecuentes y toma nota del motivo de la llamada.',
        },
        highlights: [
          { en: 'Speaks naturally in English, French & Spanish', fr: 'Parle naturellement en français, anglais et espagnol', es: 'Habla con naturalidad en español, inglés y francés' },
          { en: 'Friendly tone matched to your business', fr: 'Ton chaleureux adapté à votre entreprise', es: 'Tono amable adaptado a tu negocio' },
        ],
      },
      {
        group: 'core',
        image: ASSETS.artisanElectricianBusy,
        imageAlt: {
          en: 'Electrician wearing safety gloves wiring a breaker panel with both hands while a phone rings on the ladder behind',
          fr: 'Électricienne gantée câblant un tableau électrique les deux mains prises pendant que son téléphone sonne sur l’escabeau',
          es: 'Electricista con ambas manos ocupadas en el cuadro eléctrico mientras el teléfono suena en la escalera',
        },
        title: { en: 'Less Time on the Phone, More Bookings', fr: 'Moins de téléphone, plus de rendez-vous', es: 'Menos teléfono, más reservas' },
        description: {
          en: 'Stop interrupting your work to answer the same three questions. Your receptionist gathers the caller’s name, address, and request automatically so you call back prepared — or book straight in.',
          fr: 'Ne coupez plus votre travail pour répondre toujours aux mêmes questions. L’assistant recueille nom, adresse et besoin pour que vous rappeliez sereinement avec toutes les informations en main.',
          es: 'No interrumpas tu trabajo para responder lo mismo. El asistente recoge nombre, dirección y necesidad para que devuelvas la llamada con todo listo.',
        },
        highlights: [
          { en: 'Tailored to your daily business workflow', fr: 'Adapté naturellement à votre métier', es: 'Adaptado a tu día a día profesional' },
          { en: 'Works after hours or as backup anytime', fr: 'Actif hors horaires ou en secours continu', es: 'Disponible fuera de horario o como respaldo' },
        ],
      },
      {
        group: 'core',
        image: ASSETS.artisanMechanicBusy,
        imageAlt: {
          en: 'Auto mechanic with greasy hands using a socket wrench under a car hood while a phone glows on the rolling tool cart',
          fr: 'Mécanicien les mains prises sous le capot d’une voiture pendant que son téléphone reste sur la servante à outils',
          es: 'Mecánico con las manos manchadas bajo el capó mientras su teléfono permanece en el carrito de herramientas',
        },
        title: { en: 'Effortless Follow-Up & Instant Summaries', fr: 'Suivi automatique & résumés clairs', es: 'Seguimiento ágil y resúmenes claros' },
        description: {
          en: 'Every conversation turns into a short, readable summary sent to your team and saved to the customer profile. Transfer urgent calls, confirm appointments, or send quick updates without lifting a finger.',
          fr: 'Chaque échange devient un résumé court et clair envoyé à votre équipe et enregistré sur la fiche client. Transférez les urgences, confirmez un rendez-vous ou envoyez un SMS de suivi sans effort.',
          es: 'Cada llamada genera un resumen claro enviado a tu equipo y guardado en la ficha del cliente, listo para transferir urgencias o confirmar citas.',
        },
        highlights: [
          { en: 'Clear summary right after every call', fr: 'Compte rendu immédiat après chaque appel', es: 'Resumen claro al terminar la llamada' },
          { en: 'Keep your whole day organized effortlessly', fr: 'Une organisation fluide tout au long de la journée', es: 'Organización sencilla durante todo el día' },
        ],
      },
      {
        group: 'core',
        image: ASSETS.artisanCarpenterBusy,
        imageAlt: {
          en: 'Carpenter planing walnut wood with both hands while a phone rings untouched on the sawdust-covered workbench',
          fr: 'Menuisier tenant son rabot à deux mains pendant que son téléphone sonne sur l’établi couvert de copeaux',
          es: 'Carpintero cepillando madera con ambas manos mientras el teléfono suena sobre el banco de trabajo',
        },
        title: { en: 'Friendly Website Call Button', fr: 'Bouton d’appel intégré à votre site web', es: 'Botón de llamada para tu sitio web' },
        description: {
          en: 'Many visitors hesitate to fill out a long form. Give them a simple, reassuring button on your website so they can ask a question by voice or message and become a confirmed lead immediately.',
          fr: 'Beaucoup de visiteurs hésitent devant un long formulaire. Offrez-leur une bulle d’appel simple et rassurante sur votre site pour poser leur question à l’oral ou par écrit immédiatement.',
          es: 'Muchos visitantes prefieren no rellenar formularios largos. Ofréceles un botón cercano en tu web para preguntar por voz o mensaje al instante.',
        },
        highlights: [
          { en: 'Matches your brand colors & welcome message', fr: 'Personnalisé à vos couleurs et votre accueil', es: 'Adaptado a tus colores y mensaje de bienvenida' },
          { en: 'Installed and maintained by our team', fr: 'Installé et entretenu par notre équipe', es: 'Instalado y cuidado por nuestro equipo' },
        ],
      },
      {
        group: 'core',
        image: ASSETS.artisanHvacBusy,
        imageAlt: {
          en: 'HVAC technician calibrating pressure gauges with both hands while a phone rests inside the open tool bag',
          fr: 'Technicien climatisation réglant ses manomètres à deux mains pendant que son téléphone reste dans son sac à outils',
          es: 'Técnico HVAC conectando manómetros con ambas manos mientras el teléfono descansa en la bolsa de herramientas',
        },
        title: { en: 'Know Which Calls Bring Clients', fr: 'Suivi clair de l’origine des appels', es: 'Origen claro de cada llamada' },
        description: {
          en: 'See at a glance whether new customers found you through Google Maps, your website, a flyer, or a QR stand — so you always know what works best for your business.',
          fr: 'Voyez en un coup d’œil si vos clients vous appellent grâce à Google Maps, votre site web, un flyer ou un QR code — pour savoir exactement ce qui vous rapporte le plus.',
          es: 'Comprueba de un vistazo si los clientes llegan desde Google Maps, tu web o tus códigos QR.',
        },
        highlights: [
          { en: 'Simple source-by-source overview', fr: 'Vue claire par source de contact', es: 'Resumen claro por canal' },
          { en: 'Track answered & missed calls easily', fr: 'Suivi simple des appels répondus et manqués', es: 'Control de llamadas atendidas y perdidas' },
        ],
      },
      {
        group: 'core',
        image: ASSETS.artisanPainterBusy,
        imageAlt: {
          en: 'House painter rolling a tall wall with both hands from a stepladder while a phone sits untouched on a drop-cloth stool',
          fr: 'Peintre en bâtiment tenant son rouleau à deux mains sur son escabeau pendant que son téléphone reste posé sur un tabouret',
          es: 'Pintora trabajando con el rodillo a dos manos mientras su teléfono descansa sobre un taburete',
        },
        title: { en: 'Missed-Call Text Back & Unified Messages', fr: 'SMS appel manqué & messages réunis', es: 'SMS inmediato y mensajes juntos' },
        description: {
          en: 'If a caller hangs up unanswered, a polite text message goes out within seconds so they stay with you instead of calling a competitor. Manage SMS, Instagram, and Messenger in one calm place.',
          fr: 'Si un appel reste sans réponse, un SMS poli part en quelques secondes pour retenir le client avant qu’il n’appelle un concurrent. Répondez aussi à vos SMS, messages Instagram et Messenger au même endroit.',
          es: 'Si pierdes una llamada, un SMS amable sale en segundos para evitar que llamen a la competencia. Gestiona SMS y redes en un solo lugar.',
        },
        highlights: [
          { en: 'Keeps callers from moving to competitors', fr: 'Évite de perdre des demandes au profit des concurrents', es: 'Evita perder clientes frente a la competencia' },
          { en: 'One calm inbox for your whole team', fr: 'Une seule boîte simple pour toute votre équipe', es: 'Una sola bandeja para todo el equipo' },
        ],
      },
    ],
    roadmap: [
      { step: 'check', title: { en: 'We Listen to Your Needs', fr: 'Écoute de vos besoins', es: 'Escuchamos tus necesidades' }, desc: { en: 'Tell us your hours, common customer questions, and the warm tone you want callers to hear.', fr: 'Vous nous partagez vos horaires, les questions fréquentes et le ton que vous souhaitez.', es: 'Compártenos tus horarios, dudas frecuentes y el tono que prefieres.' } },
      { step: 'check', title: { en: 'We Set Everything Up', fr: 'Mise en place complète', es: 'Configuración completa' }, desc: { en: 'Our team configures your voice greeting, summaries, and website button — nothing technical for you.', fr: 'Notre équipe configure votre accueil vocal, vos résumés et votre bouton web — sans rien à régler.', es: 'Nuestro equipo configura tu saludo vocal, resúmenes y botón web.' } },
      { step: 'check', title: { en: 'You Approve the Voice', fr: 'Validation à l’écoute', es: 'Validación escuchándolo' }, desc: { en: 'Listen to your future receptionist speak naturally and request any wording tweaks anytime.', fr: 'Écoutez le rendu naturel avec le nom de votre entreprise et demandez tout ajustement.', es: 'Escucha cómo suena de natural y pide cualquier ajuste cuando quieras.' } },
      { step: 'check', title: { en: 'Relax & Save Hours', fr: 'Gagnez du temps chaque jour', es: 'Ahorra tiempo cada día' }, desc: { en: 'Your clients are welcomed warmly day and night while we keep improving results behind the scenes.', fr: 'Vos clients sont accueillis avec soin jour et nuit pendant que nous veillons au suivi.', es: 'Tus clientes reciben atención día y noche mientras seguimos mejorando tus resultados.' } },
    ],
    faqs: [
      {
        q: { en: 'Will my customers hear a robotic voice?', fr: 'Mes clients entendront-ils une voix robotique ?', es: '¿Mis clientes escucharán una voz robótica?' },
        a: { en: 'No. Your callers are greeted by a warm, natural, reassuring voice with human pacing — and you can listen to samples with your own business name before activating it.', fr: 'Non. Vos appelants sont accueillis par une voix chaleureuse, naturelle et posée — et vous pouvez écouter plusieurs exemples avec le nom de votre entreprise avant de choisir.', es: 'No. Tus clientes escuchan una voz cálida, natural y cercana, y puedes probarla con el nombre de tu negocio antes de activarla.' },
      },
      {
        q: { en: 'Can it step in only when I am busy or closed?', fr: 'Peut-il répondre uniquement quand je suis occupé ou fermé ?', es: '¿Puede responder solo cuando estoy ocupado o cerrado?' },
        a: { en: 'Yes. Use it 24/7 or strictly as backup when you cannot pick up, on weekends, or outside your opening hours. You stay completely in control.', fr: 'Oui. Utilisez-le 24h/24 ou uniquement en secours lorsque vous ne décrochez pas, le week-end ou hors de vos horaires d’ouverture. Vous gardez le contrôle total.', es: 'Sí. Úsalo 24/7 o solo como respaldo cuando no puedas contestar, en fines de semana o fuera de horario.' },
      },
      {
        q: { en: 'Can it match our own voice in the future?', fr: 'Pourra-t-il reprendre ma propre voix plus tard ?', es: '¿Podrá usar nuestra propia voz más adelante?' },
        a: { en: 'Yes — an optional personalized voice feature is built in and strictly protected so it is only ever used with your explicit written agreement.', fr: 'Oui — une option de voix personnalisée est prévue et strictement protégée pour n’être utilisée qu’avec votre accord écrit explicite.', es: 'Sí, hay una opción de voz personalizada protegida que solo se activa con tu consentimiento escrito.' },
      },
      {
        q: { en: 'What happens when a caller hangs up before leaving a message?', fr: 'Que se passe-t-il si un appelant raccroche avant de laisser un message ?', es: '¿Qué pasa si alguien cuelga sin dejar mensaje?' },
        a: { en: 'A polite missed-call text message goes out right away acknowledging them warmly and inviting a short reply — keeping them from calling the next competitor.', fr: 'Un SMS courtois part immédiatement pour s’excuser de l’absence et l’inviter à préciser son besoin par écrit — évitant qu’il n’appelle aussitôt un concurrent.', es: 'Se envía enseguida un SMS amable disculpándose por no contestar e invitando a escribir su consulta para no perder al cliente.' },
      },
      {
        q: { en: 'How will I know what every caller asked for?', fr: 'Comment saurai-je ce que chaque client a demandé ?', es: '¿Cómo sabré qué pidió cada cliente que llamó?' },
        a: { en: 'You receive a neat, short written summary showing the caller’s name, phone number, request, urgency, and preferred callback window — no messy voicemails to replay.', fr: 'Vous recevez un résumé écrit court et très clair précisant le nom, le téléphone, le besoin, le degré d’urgence et le créneau souhaité — fini les longs répondeurs à réécouter.', es: 'Recibes un resumen escrito breve y claro con nombre, teléfono, consulta, urgencia y horario preferido, sin escuchar buzones largos.' },
      },
      {
        q: { en: 'Can callers speak in English, French, or Spanish?', fr: 'Mes appelants peuvent-ils échanger en français, anglais ou espagnol ?', es: '¿Pueden hablar en español, inglés o francés?' },
        a: { en: 'Yes. Your greeting adapts naturally to the language of your community so every neighbor feels welcomed politely and understood clearly.', fr: 'Oui. Votre accueil s’adapte naturellement à la langue de votre clientèle afin que chacun soit reçu avec courtoisie et bien compris.', es: 'Sí. Tu recepción se adapta con naturalidad al idioma de tu comunidad para atender a cada vecino con cercanía.' },
      },
      {
        q: { en: 'Can I keep my existing business phone number?', fr: 'Puis-je conserver mon numéro de téléphone habituel ?', es: '¿Puedo conservar mi número de teléfono actual?' },
        a: { en: 'Yes. Customers keep dialing the exact same number they already know from your van, cards, and Google profile — nothing confusing changes for them.', fr: 'Oui. Vos clients continuent de composer exactement le numéro qu’ils connaissent déjà sur votre véhicule, vos cartes et votre fiche Google.', es: 'Sí. Tus clientes siguen llamando al mismo número de siempre sin ningún cambio molesto.' },
      },
      {
        q: { en: 'Do I need to configure greetings or settings myself?', fr: 'Dois-je configurer moi-même les messages ou les réglages ?', es: '¿Tengo que configurar yo los saludos o ajustes?' },
        a: { en: 'No. Our team handles all setup, wording, holiday updates, and ongoing adjustments for you. Simply tell us how you care for customers and we take care of the rest.', fr: 'Non. Notre équipe prend en charge l’ensemble de la mise en place, les textes, les horaires de congés et les ajustements. Expliquez-nous simplement vos habitudes et nous gérons tout.', es: 'No. Nuestro equipo se encarga de preparar los saludos, horarios festivos y cualquier ajuste por ti.' },
      },
      {
        q: { en: 'Can visitors talk to us directly from our website as well?', fr: 'Les visiteurs peuvent-ils aussi nous parler depuis notre site web ?', es: '¿Los visitantes también pueden hablarnos desde nuestra web?' },
        a: { en: 'Yes. A calm, discreet call button styled in your brand colors sits neatly on your website so evening browsers can ask a quick question effortlessly.', fr: 'Oui. Une bulle d’appel discrète aux couleurs de votre entreprise peut être placée sur votre site pour répondre aussi aux visiteurs du soir.', es: 'Sí. Se puede añadir un botón discreto con tus colores para atender fácilmente a quienes navegan por la noche.' },
      },
      {
        q: { en: 'What kinds of local businesses benefit most from this service?', fr: 'Quels types d’entreprises locales profitent le plus de ce service ?', es: '¿A qué negocios locales ayuda más este servicio?' },
        a: { en: 'Any business where hands are busy or phones ring during appointments — plumbers, electricians, roofers, HVAC teams, mechanics, carpenters, painters, barbers, salons, and clinics.', fr: 'Toutes les activités où les mains sont prises pendant le travail : plombiers, électriciens, menuisiers, peintres, garages, chauffagistes, barbiers, salons et cabinets.', es: 'Cualquier negocio con las manos ocupadas: fontaneros, electricistas, carpinteros, pintores, talleres, barberías, salones y clínicas.' },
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
      en: 'Simple Customer & Job Management',
      fr: 'Gestion Clients & Chantiers Simplifiée',
      es: 'Gestión Simple de Clientes y Trabajos',
    },
    kicker: {
      en: 'Customers, Schedules, Quotes & Follow-Up',
      fr: 'Clients, planning, devis & suivi',
      es: 'Clientes, agenda, presupuestos y seguimiento',
    },
    headline: {
      en: 'Keep every customer, schedule, quote, and invoice organized — without evening paperwork.',
      fr: 'Gardez tous vos clients, chantiers, devis et factures au clair — sans paperasse le soir.',
      es: 'Mantén clientes, agenda, presupuestos y facturas ordenados — sin papeleo por la tarde.',
    },
    subheadline: {
      en: 'Designed for busy tradespeople, home service teams, and local businesses. Stop juggling sticky notes, lost texts, and scattered spreadsheets. We set everything up for you so you can stay focused on your work and your customers.',
      fr: 'Pensé pour les artisans, équipes de terrain et commerces de proximité. Fini les post-it égarés, les SMS perdus et les tableaux éparpillés. Notre équipe s’occupe de tout préparer pour que vous restiez concentré sur votre métier et vos clients.',
      es: 'Pensado para profesionales, equipos de campo y negocios locales. Olvida las notas sueltas, los mensajes perdidos y las hojas desordenadas. Nuestro equipo lo deja listo para que te centres en tu oficio y tus clientes.',
    },
    image: ASSETS.crmHeroOrganizer,
    imageAlt: {
      en: 'Smiling local business owner calmly reviewing her organized daily schedule on a tablet with a clean service van parked outside',
      fr: 'Dirigeante d’entreprise locale souriante consultant calmement son planning organisé avec sa camionnette garée dehors',
      es: 'Propietaria de negocio local sonriendo mientras revisa su agenda organizada junto a su furgoneta en el exterior',
    },
    bannerHeadline: {
      en: 'Fewer forgotten callbacks. Calmer mornings. Faster payments.',
      fr: 'Moins d’oublis. Des matinées plus sereines. Des paiements plus rapides.',
      es: 'Menos olvidos. Mañanas más tranquilas. Cobros más rápidos.',
    },
    bannerSubline: {
      en: 'Your team works in the field with clarity, your customers always feel remembered, and you see every request, booked visit, and completed job in one simple view — while our team handles every adjustment behind the scenes.',
      fr: 'Votre équipe sait exactement quoi faire sur le terrain, vos clients se sentent suivis avec attention, et vous visualisez chaque demande, rendez-vous et chantier terminé en un coup d’œil — pendant que notre équipe gère tous les réglages.',
      es: 'Tu equipo trabaja con claridad en la calle, tus clientes se sienten bien atendidos y ves cada solicitud, cita y trabajo terminado en una sola vista, mientras nuestro equipo se encarga de todos los ajustes.',
    },
    metrics: [],
    benefits: [
      {
        en: 'Every customer history, phone number, address, and past job saved neatly in one place',
        fr: 'Chaque fiche client, numéro, adresse et intervention passée regroupés au même endroit',
        es: 'Cada cliente, teléfono, dirección e historial guardado con orden en un solo lugar',
      },
      {
        en: 'Turn inquiries into scheduled visits and clear written quotes without retyping a single detail',
        fr: 'Transformez chaque demande en rendez-vous et devis clair sans jamais tout ressaisir',
        es: 'Convierte cada consulta en cita y presupuesto claro sin volver a escribir los datos',
      },
      {
        en: 'Works effortlessly on your phone while out on jobs and on your desk when you return',
        fr: 'Aussi simple à consulter sur votre téléphone en déplacement qu’au bureau au retour',
        es: 'Igual de fácil de consultar desde el móvil en la calle que en tu escritorio',
      },
      {
        en: 'Fully prepared and maintained by our team — zero technical settings for you to worry about',
        fr: 'Entièrement préparé et suivi par notre équipe — aucun réglage technique à gérer pour vous',
        es: 'Totalmente preparado y cuidado por nuestro equipo, sin ajustes técnicos que gestionar',
      },
    ],
    features: [
      {
        group: 'core',
        image: ASSETS.crmCustomersPipeline,
        imageAlt: {
          en: 'Friendly local technician shaking hands with a smiling homeowner couple on a sunlit porch',
          fr: 'Technicien local souriant serrant la main d’un couple de clients satisfaits devant leur maison',
          es: 'Técnico local sonriendo y saludando a una pareja de clientes satisfechos en la entrada de su casa',
        },
        title: {
          en: 'Clear Customer & Lead Follow-Up',
          fr: 'Fichier clients & suivi des demandes',
          es: 'Clientes y seguimiento claro',
        },
        description: {
          en: 'Remember every homeowner, regular client, and new inquiry at a glance. See who just called, who is waiting for a quote, and who is ready to book next — so no promising opportunity ever slips through the cracks.',
          fr: 'Retrouvez instantanément chaque client habituel et chaque nouvelle demande. Voyez qui vient d’appeler, qui attend un devis et qui est prêt à réserver — aucune opportunité ne passe plus entre les mailles du filet.',
          es: 'Recuerda al instante a cada cliente habitual y cada nueva consulta. Ve quién llamó, quién espera presupuesto y quién quiere reservar, para que ninguna oportunidad se pierda.',
        },
        highlights: [
          { en: 'Full history of visits and notes', fr: 'Historique complet des échanges et visites', es: 'Historial completo de visitas y notas' },
          { en: 'Easy directions straight to the front door', fr: 'Accès rapide à l’adresse et à l’itinéraire', es: 'Acceso rápido a dirección e indicaciones' },
        ],
      },
      {
        group: 'core',
        image: ASSETS.crmTeamSchedule,
        imageAlt: {
          en: 'Two smiling technicians coordinating their morning route beside a clean organized service van',
          fr: 'Deux techniciens souriants préparant leur tournée du matin près de leur camionnette bien rangée',
          es: 'Dos técnicos sonriendo mientras coordinan su ruta matinal junto a su furgoneta ordenada',
        },
        title: {
          en: 'Calm Scheduling & Crew Coordination',
          fr: 'Planning clair & coordination d’équipe',
          es: 'Agenda tranquila y coordinación del equipo',
        },
        description: {
          en: 'Give everyone on your team a peaceful start to the day. Assign appointments by day or week, avoid double bookings, and keep every helper informed of where to go next without endless phone tag.',
          fr: 'Offrez à toute votre équipe un début de journée serein. Planifiez vos rendez-vous à la journée ou à la semaine, évitez les doublons et informez chacun de sa prochaine mission sans multiplier les appels.',
          es: 'Da a tu equipo un comienzo de día tranquilo. Organiza citas por día o semana, evita duplicados y mantén a cada compañero informado sin llamadas interminables.',
        },
        highlights: [
          { en: 'Clear daily, weekly, and monthly views', fr: 'Vues claires par jour, semaine ou mois', es: 'Vistas claras por día, semana o mes' },
          { en: 'Right access for owners, office, and crew', fr: 'Accès adapté pour chacun dans l’équipe', es: 'Acceso adecuado para cada miembro' },
        ],
      },
      {
        group: 'core',
        image: ASSETS.crmQuotesInvoices,
        imageAlt: {
          en: 'Polite estimator calmly reviewing a clean project folder with a smiling homeowner at a sunlit kitchen table',
          fr: 'Artisan expliquant calmement un devis clair à une cliente souriante autour d’une table lumineuse',
          es: 'Profesional revisando con calma un presupuesto claro junto a una clienta sonriente en casa',
        },
        title: {
          en: 'Clean Quotes & Effortless Invoices',
          fr: 'Devis soignés & factures simplifiées',
          es: 'Presupuestos claros y facturas rápidas',
        },
        description: {
          en: 'Present trustworthy, easy-to-read quotes that help families say yes with confidence. Once approved, turn the same quote into a scheduled job and a finished invoice in a single smooth step — saving hours every week.',
          fr: 'Présentez des devis limpides et professionnels qui rassurent vos clients. Une fois acceptés, transformez-les en chantier planifié puis en facture claire sans recopier une seule ligne — un vrai gain de temps chaque semaine.',
          es: 'Presenta presupuestos claros y profesionales que inspiran confianza. Al aprobarse, pásalos a trabajo agendado y factura final sin repetir datos, ahorrando horas cada semana.',
        },
        highlights: [
          { en: 'Send tidy quotes and follow up politely', fr: 'Devis clairs et relances courtoises', es: 'Presupuestos claros y seguimiento amable' },
          { en: 'Instant view of paid and pending bills', fr: 'Suivi simple des factures réglées ou en attente', es: 'Control simple de pagos y pendientes' },
        ],
      },
      {
        group: 'core',
        image: ASSETS.aiVoiceDesk,
        imageAlt: {
          en: 'Clean wooden reception counter with a quiet smartphone and wireless earbuds symbolizing organized call handling',
          fr: 'Comptoir en bois épuré avec téléphone et écouteurs symbolisant une gestion des appels sereine',
          es: 'Mostrador de madera ordenado con teléfono y auriculares simbolizando atención telefónica organizada',
        },
        title: {
          en: 'Fast Call Notes & Zero Lost Requests',
          fr: 'Prise d’appel rapide & zéro demande perdue',
          es: 'Notas rápidas de llamadas sin pérdidas',
        },
        description: {
          en: 'Stop scribbling numbers on scrap paper or trying to remember who asked for a callback at lunch. Every incoming call — whether answered by you or greeted warmly by your voice receptionist — lands cleanly in your follow-up list.',
          fr: 'Fini les numéros griffonnés sur un coin de carton ou les rappels oubliés après le déjeuner. Chaque appel entrant — pris par vous ou accueilli par votre voix naturelle — rejoint proprement votre suivi.',
          es: 'Olvida apuntar teléfonos en papeles sueltos o recordar quién pidió que le devolvieran la llamada. Cada llamada recibida queda guardada con orden en tu seguimiento diario.',
        },
        highlights: [
          { en: 'Ready-to-call summary for every inquiry', fr: 'Résumé clair prêt pour chaque rappel', es: 'Resumen claro listo para devolver llamadas' },
          { en: 'Works seamlessly with your AI Voice line', fr: 'Relié naturellement à l’IA Vocale & Appels', es: 'Conectado con IA de Voz y Llamadas' },
        ],
      },
      {
        group: 'core',
        image: ASSETS.crmJobComplete,
        imageAlt: {
          en: 'Happy homeowner thanking a polite tradesman holding a neatly closed toolbox after a finished job',
          fr: 'Propriétaire souriante remerciant un artisan après une intervention soignée',
          es: 'Propietaria contenta agradeciendo a un profesional tras terminar una reparación impecable',
        },
        title: {
          en: 'Simple Progress & Clear Results',
          fr: 'Suivi clair de vos résultats',
          es: 'Progreso claro y resultados visibles',
        },
        description: {
          en: 'See how your business is truly growing without drowning in charts. Check inquiries received, jobs finished, quotes accepted, and upcoming visits on one calm page — so you always know what is working best.',
          fr: 'Suivez la santé de votre activité sans vous noyer sous des tableaux complexes. Consultez demandes reçues, chantiers terminés, devis acceptés et prochains rendez-vous en une seule vue rassurante.',
          es: 'Comprueba cómo crece tu negocio sin perderte en gráficos complejos. Consulta solicitudes recibidas, trabajos completados, presupuestos aceptados y próximas visitas en una vista clara.',
        },
        highlights: [
          { en: 'Dedicated simple view for busy owners', fr: 'Vue épurée pensée pour les dirigeants pressés', es: 'Vista sencilla para propietarios ocupados' },
          { en: 'Clear monthly summaries of real results', fr: 'Bilans mensuels lisibles de vos résultats', es: 'Resúmenes mensuales claros y reales' },
        ],
      },
      {
        group: 'core',
        image: ASSETS.qrStand,
        imageAlt: {
          en: 'Clean countertop QR stand helping satisfied local customers save contact details and share 5-star reviews',
          fr: 'Support QR discret au comptoir permettant aux clients satisfaits de laisser un avis facilement',
          es: 'Soporte QR elegante en mostrador para que clientes satisfechos guarden el contacto y dejen reseñas',
        },
        title: {
          en: 'Repeat Clients & Easy Reviews',
          fr: 'Fidélisation & avis après chaque visite',
          es: 'Clientes fieles y reseñas fáciles',
        },
        description: {
          en: 'Turn every finished job into your next neighborhood recommendation. Remind regular customers kindly when annual upkeep is due, and make it effortless for smiling clients to share a five-star Google review.',
          fr: 'Transformez chaque intervention réussie en prochaine recommandation locale. Rappelez avec douceur les entretiens annuels à vos clients fidèles et invitez les plus satisfaits à laisser un avis 5 étoiles en quelques secondes.',
          es: 'Convierte cada trabajo bien hecho en tu próxima recomendación. Recuerda con amabilidad el mantenimiento anual a clientes habituales y facilita que compartan su reseña en segundos.',
        },
        highlights: [
          { en: 'Friendly post-visit thank-you follow-ups', fr: 'Suivis de remerciement chaleureux après visite', es: 'Mensajes amables tras cada servicio' },
          { en: 'Connected with your free QR & digital cards', fr: 'Relié à vos codes QR et cartes digitales gratuits', es: 'Conectado con tus QR y tarjetas digitales' },
        ],
      },
    ],
    roadmap: [
      {
        step: 'check',
        title: { en: 'We listen to your routine', fr: 'Nous comprenons votre rythme', es: 'Escuchamos cómo trabajas' },
        desc: {
          en: 'Tell us your services, team schedule, and how you quote jobs — no long forms or homework.',
          fr: 'Expliquez-nous simplement vos prestations, vos horaires et votre manière de travailler — sans formalités lourdes.',
          es: 'Cuéntanos tus servicios, horarios y forma de presupuestar, sin formularios largos.',
        },
      },
      {
        step: 'check',
        title: { en: 'We set everything up', fr: 'Nous préparons tout pour vous', es: 'Lo dejamos todo listo' },
        desc: {
          en: 'Our team organizes your client workspace, quote format, schedules, and reminders behind the scenes.',
          fr: 'Notre équipe structure votre espace clients, vos modèles de devis, votre planning et vos rappels en coulisses.',
          es: 'Nuestro equipo organiza tu espacio de clientes, presupuestos, agenda y recordatorios.',
        },
      },
      {
        step: 'check',
        title: { en: 'You work with calm clarity', fr: 'Vous travaillez l’esprit léger', es: 'Trabajas con tranquilidad' },
        desc: {
          en: 'Check your day on your phone, greet clients with full history handy, and stop losing sticky notes.',
          fr: 'Consultez votre journée sur votre téléphone, arrivez préparé chez chaque client et dites adieu aux papiers perdus.',
          es: 'Consulta tu día en el móvil, llega preparado a cada visita y olvida los papeles perdidos.',
        },
      },
      {
        step: 'check',
        title: { en: 'Follow your real growth', fr: 'Suivez votre progression', es: 'Sigue tu crecimiento real' },
        desc: {
          en: 'Watch incoming requests, finished jobs, and happy reviews grow steadily inside your simple client view.',
          fr: 'Observez simplement vos demandes reçues, vos chantiers finalisés et vos avis clients progresser mois après mois.',
          es: 'Observa fácilmente cómo crecen tus solicitudes, trabajos completados y reseñas cada mes.',
        },
      },
    ],
    faqs: [
      {
        q: { en: 'Do I have to configure anything technical myself?', fr: 'Dois-je configurer moi-même des réglages techniques ?', es: '¿Tengo que configurar ajustes técnicos por mi cuenta?' },
        a: { en: 'Never. Our team handles all setup, organization, and adjustments for you. You only get a clean, simple client view to track your customers, progress, subscription, and results.', fr: 'Jamais. Notre équipe prend en charge l’ensemble de la mise en place, de l’organisation et des réglages. Vous disposez uniquement d’une vue client simple pour suivre vos résultats, vos services et votre abonnement.', es: 'Nunca. Nuestro equipo se encarga de toda la preparación y ajustes. Tú solo accedes a una vista simple para seguir tu progreso, servicios y suscripción.' },
      },
      {
        q: { en: 'Can I check my schedule and customer notes from my phone?', fr: 'Puis-je consulter mon planning et mes clients depuis mon téléphone ?', es: '¿Puedo revisar mi agenda y clientes desde el móvil?' },
        a: { en: 'Yes. Everything stays calmly updated whether you check it between jobs on your phone or sit down at your desk at the end of the day.', fr: 'Oui. Tout reste parfaitement à jour, que vous consultiez votre téléphone entre deux chantiers ou votre ordinateur en fin de journée.', es: 'Sí. Todo se mantiene actualizado tanto si lo miras en el móvil entre trabajos como en tu ordenador al final del día.' },
      },
      {
        q: { en: 'Does it work together with AI Voice & Calls?', fr: 'Est-ce que cela fonctionne avec IA Vocale & Appels ?', es: '¿Funciona junto con IA de Voz y Llamadas?' },
        a: { en: 'Yes. When you are busy and cannot pick up the phone, incoming requests are warmly greeted and land right inside your follow-up list so nothing gets forgotten.', fr: 'Oui. Lorsque vous avez les mains occupées et ne pouvez pas décrocher, chaque appel accueilli rejoint automatiquement votre suivi afin qu’aucune demande ne soit oubliée.', es: 'Sí. Cuando tienes las manos ocupadas y no puedes contestar, cada solicitud atendida entra directamente en tu lista de seguimiento para no olvidar nada.' },
      },
      {
        q: { en: 'Are QR Codes and digital business cards included?', fr: 'Les Codes QR et cartes digitales sont-ils inclus ?', es: '¿Están incluidos los códigos QR y tarjetas digitales?' },
        a: { en: 'Yes. Both tools are free to use and help satisfied customers save your number and share five-star reviews effortlessly right after a finished job.', fr: 'Oui. Ces deux outils sont gratuits et permettent à vos clients satisfaits d’enregistrer vos coordonnées et de laisser un avis 5 étoiles juste après votre passage.', es: 'Sí. Ambas herramientas son gratuitas y ayudan a tus clientes a guardar tu contacto y dejar reseñas fácilmente tras cada trabajo.' },
      },
      {
        q: { en: 'Can approved quotes turn smoothly into scheduled jobs and invoices?', fr: 'Un devis accepté se transforme-t-il facilement en rendez-vous et en facture ?', es: '¿Un presupuesto aprobado pasa fácilmente a cita y factura?' },
        a: { en: 'Yes. You never have to retype the customer’s name, address, or service details — everything flows smoothly from first quote through finished invoice.', fr: 'Oui. Vous ne recopiez plus jamais le nom, l’adresse ou le détail des travaux : tout s’enchaîne naturellement du devis validé jusqu’à la facture finale.', es: 'Sí. No vuelves a escribir el nombre, dirección ni tareas: todo fluye con naturalidad desde el presupuesto hasta la factura final.' },
      },
      {
        q: { en: 'Can I use this if I work alone, or only with a big team?', fr: 'Puis-je l’utiliser si je travaille seul ou faut-il une grande équipe ?', es: '¿Puedo usarlo trabajando solo o solo para equipos grandes?' },
        a: { en: 'It fits solo tradespeople just as comfortably as growing crews. On your own, it clears evening paperwork; with helpers, it ends morning phone tag and keeps everyone organized.', fr: 'Il convient aussi bien à un artisan indépendant qu’à une équipe en croissance. Seul, il supprime la paperasse du soir ; en équipe, il évite les appels répétitifs du matin.', es: 'Funciona igual de bien para autónomos que para equipos crecientes. Solo te quita papeleo; en equipo ordena las mañanas y evita llamadas repetidas.' },
      },
      {
        q: { en: 'Will my existing customer list be brought over safely?', fr: 'Ma liste de clients actuelle peut-elle être reprise simplement ?', es: '¿Podéis pasar mi lista actual de clientes de forma sencilla?' },
        a: { en: 'Yes. Simply share your current spreadsheet or contacts list and our team helps organize everything cleanly so you start with your history ready on day one.', fr: 'Oui. Il vous suffit de nous partager votre liste actuelle et notre équipe vous aide à tout ranger proprement dès le premier jour.', es: 'Sí. Solo comparte tu lista actual y nuestro equipo la organiza para que empieces con todo listo desde el primer día.' },
      },
      {
        q: { en: 'How does it prevent double bookings or forgotten visits?', fr: 'Comment évite-t-il les doublons ou les rendez-vous oubliés ?', es: '¿Cómo evita citas duplicadas o visitas olvidadas?' },
        a: { en: 'Everyone shares the same up-to-date day and week view. Whenever a customer reschedules, one update keeps the whole team informed immediately.', fr: 'Toute l’équipe partage la même vue claire par jour et par semaine. Si un client décale son créneau, chacun voit immédiatement la mise à jour.', es: 'Todos comparten la misma vista diaria y semanal actualizada; si un cliente cambia de hora, el equipo entero lo ve al instante.' },
      },
      {
        q: { en: 'Can I quickly see which invoices are paid and which are still waiting?', fr: 'Puis-je voir d’un coup d’œil quelles factures sont réglées ou en attente ?', es: '¿Puedo ver rápidamente qué facturas están pagadas o pendientes?' },
        a: { en: 'Yes. A calm billing summary highlights completed payments and pending balances clearly so you stay relaxed about cash flow all month long.', fr: 'Oui. Un suivi simple distingue aussitôt les factures réglées et celles en attente afin de garder une trésorerie sereine tout le mois.', es: 'Sí. Un resumen sencillo distingue claramente pagos recibidos y pendientes para llevar tus cuentas con tranquilidad.' },
      },
      {
        q: { en: 'Is my customer information kept private and secure?', fr: 'Les informations de mes clients restent-elles privées et protégées ?', es: '¿Los datos de mis clientes se mantienen privados y seguros?' },
        a: { en: 'Yes. Your customer records belong exclusively to your business and are only visible to the authorized people on your team.', fr: 'Oui. Vos fiches clients appartiennent exclusivement à votre entreprise et restent accessibles uniquement aux personnes autorisées de votre équipe.', es: 'Sí. Tus fichas pertenecen exclusivamente a tu negocio y solo las ven las personas autorizadas de tu equipo.' },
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
        q: { en: 'Can I test how the card scanner works right now?', fr: 'Puis-je tester le scanner de cartes dès maintenant ?', es: '¿Puedo probar el escáner de tarjetas ahora mismo?' },
        a: { en: 'Yes. Use the interactive preview on this page to see how a business card’s contact details are neatly organized and prepared for your customer list in seconds.', fr: 'Oui. Essayez l’aperçu interactif sur cette page pour voir comment les coordonnées d’une carte de visite sont extraites et rangées proprement en quelques secondes.', es: 'Sí. Usa la vista interactiva de esta página para ver cómo se ordenan los datos de una tarjeta en segundos.' },
      },
      {
        q: { en: 'Which details does it read from a paper business card?', fr: 'Quelles informations lit-il sur une carte de visite papier ?', es: '¿Qué datos lee de una tarjeta de visita en papel?' },
        a: { en: 'It neatly captures full name, role, company, phone numbers, email, website, street address, and optional notes — saving you from typing tiny text on your phone.', fr: 'Il relève proprement le nom complet, le poste, l’entreprise, les téléphones, l’e-mail, le site web et l’adresse — fini la saisie manuelle sur un petit écran.', es: 'Recoge nombre, cargo, empresa, teléfonos, correo, web y dirección para ahorrarte escribir a mano en el móvil.' },
      },
      {
        q: { en: 'Can I verify or edit the information before saving?', fr: 'Puis-je vérifier ou corriger les infos avant d’enregistrer ?', es: '¿Puedo revisar o editar los datos antes de guardar?' },
        a: { en: 'Always. You see every field clearly before confirming, so you can fix a spelling, add a short reminder of where you met, or pick a category tag.', fr: 'Toujours. Chaque champ apparaît clairement avant validation afin que vous puissiez ajuster un détail ou ajouter le lieu de rencontre.', es: 'Siempre. Ves cada campo antes de confirmar para ajustar un detalle o añadir dónde os conocisteis.' },
      },
      {
        q: { en: 'Does it work straight from my smartphone camera at events?', fr: 'Fonctionne-t-il directement avec la caméra de mon smartphone ?', es: '¿Funciona directamente con la cámara de mi móvil?' },
        a: { en: 'Yes. Whether you are at a trade show, supplier visit, or client meeting, simply snap a quick photo and save the new contact before stepping away.', fr: 'Oui. Sur un salon, chez un fournisseur ou après un rendez-vous, prenez simplement la carte en photo et enregistrez-la aussitôt.', es: 'Sí. En ferias, visitas o reuniones, haz una foto rápida y guarda el contacto antes de marcharte.' },
      },
      {
        q: { en: 'Can it handle vertical, creative, or double-sided cards?', fr: 'Lit-il aussi les cartes originales, verticales ou recto verso ?', es: '¿Lee también tarjetas verticales, creativas o de doble cara?' },
        a: { en: 'Yes. Clear reading works across classic horizontal layouts, bold modern typography, and vertical designs — just snap a well-lit photo of the printed side you need.', fr: 'Oui. Il s’adapte aux mises en page classiques, modernes ou verticales : il suffit d’une photo nette et bien éclairée.', es: 'Sí. Funciona con diseños clásicos, modernos o verticales con una foto clara y bien iluminada.' },
      },
      {
        q: { en: 'What happens if I scan the same person’s card twice?', fr: 'Que se passe-t-il si je scanne deux fois la carte de la même personne ?', es: '¿Qué ocurre si escaneo dos veces la misma tarjeta?' },
        a: { en: 'Clean duplicate reminders keep your contact book tidy so you update the existing record rather than piling up identical entries.', fr: 'Le suivi des doublons garde votre carnet d’adresses propre en vous évitant de créer plusieurs fiches pour le même contact.', es: 'El control de duplicados mantiene ordenada tu agenda para no repetir contactos.' },
      },
      {
        q: { en: 'Can I add notes like "Met at Home Expo" right after scanning?', fr: 'Puis-je ajouter une note du type « Rencontré au salon » juste après ?', es: '¿Puedo añadir una nota como «Visto en la feria» tras escanear?' },
        a: { en: 'Yes. Short tags and meeting notes make it easy to remember who a partner, supplier, or referral lead is weeks later when following up.', fr: 'Oui. De petites étiquettes ou notes vous rappellent aussitôt qui est ce fournisseur, partenaire ou futur client plusieurs semaines plus tard.', es: 'Sí. Pequeñas etiquetas y notas te ayudan a recordar a cada proveedor o contacto semanas después.' },
      },
      {
        q: { en: 'Can scanned contacts be saved straight into my phone or CRM?', fr: 'Les contacts scannés vont-ils dans mon téléphone ou mon suivi clients ?', es: '¿Los contactos se guardan en mi móvil o en mi CRM?' },
        a: { en: 'Yes. Export a ready-to-save digital contact card or place the lead directly inside your organized follow-up list without retyping.', fr: 'Oui. Enregistrez une fiche contact sur votre téléphone ou envoyez le prospect directement dans votre suivi clients sans rien ressaisir.', es: 'Sí. Puedes guardar el contacto en el móvil o enviarlo directo a tu lista de seguimiento sin teclear nada.' },
      },
      {
        q: { en: 'Can it read cards written in different languages?', fr: 'Peut-il reconnaître des cartes rédigées dans plusieurs langues ?', es: '¿Reconoce tarjetas escritas en distintos idiomas?' },
        a: { en: 'Yes. Cards in English, French, Spanish, and other common languages are recognized smoothly with accents and international phone formats kept intact.', fr: 'Oui. Les cartes en français, anglais, espagnol et autres langues courantes sont lues proprement avec leurs accents et numéros internationaux.', es: 'Sí. Lee tarjetas en español, inglés, francés y otros idiomas respetando acentos y teléfonos internacionales.' },
      },
      {
        q: { en: 'Does the scanner help me follow up warmly after networking?', fr: 'Le scanner m’aide-t-il à recontacter rapidement mes nouvelles rencontres ?', es: '¿Ayuda a dar seguimiento rápido tras conocer a alguien?' },
        a: { en: 'Yes. Instead of tossing a stack of paper cards in a drawer and forgetting them, you keep every new connection organized and ready for a polite hello the very next morning.', fr: 'Oui. Au lieu d’oublier une pile de cartes dans un tiroir, chaque nouvelle rencontre est prête pour un message courtois dès le lendemain matin.', es: 'Sí. En vez de olvidar un montón de tarjetas en un cajón, cada contacto queda listo para un saludo amable al día siguiente.' },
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
        q: { en: 'What happens if my website URL changes later?', fr: 'Que se passe-t-il si mon lien change plus tard ?', es: '¿Qué pasa si cambio la URL después?' },
        a: { en: 'Dynamic QR codes point through a redirect rule you control, so printed counter stands, vans, and flyers keep working seamlessly without reprinting.', fr: 'Les codes QR dynamiques redirigent via une règle modifiable : vos supports imprimés, véhicules et flyers continuent de fonctionner sans réimpression.', es: 'Los QR dinámicos redirigen mediante un enlace editable: tus soportes impresos siguen funcionando sin reimprimir.' },
      },
      {
        q: { en: 'What is a vCard QR code?', fr: 'Qu’est-ce qu’un code QR pour une vCard ?', es: '¿Qué es un código QR para una vCard?' },
        a: { en: 'A vCard QR code stores and shares all of your contact details in one scannable code so clients, partners, or guests can access and save your info instantly on their phone.', fr: 'Un code QR vCard regroupe toutes vos coordonnées de contact dans un code scannable pour un accès et un enregistrement instantanés sur mobile.', es: 'Un código QR vCard almacena todos tus datos de contacto en un código escaneable para acceso y guardado instantáneo en el móvil.' },
      },
      {
        q: { en: 'What is a vCard QR code generator?', fr: 'Qu’est-ce qu’un générateur de code QR vCard ?', es: '¿Qué es un generador de códigos QR vCard?' },
        a: { en: 'It is an online tool for digital business cards that turns your contact details, photo, logo, and links into a smartphone-ready QR code in just a few seconds.', fr: 'Il s’agit d’une plateforme dédiée aux cartes de visite numériques qui convertit vos coordonnées, votre photo, votre logo et vos liens en un code scannable par smartphone en quelques secondes.', es: 'Es una herramienta en línea que convierte tus datos de contacto, foto, logo y enlaces en un código QR escaneable en segundos.' },
      },
      {
        q: { en: 'Is there a free QR code and vCard generator?', fr: 'Y a-t-il un générateur gratuit de codes QR et vCard ?', es: '¿Existe un generador gratuito de códigos QR y vCard?' },
        a: { en: 'Yes. LocalBoost lets you build custom-colored QR codes with your own center logo and export print-ready PNG or SVG files right away for personal or business use.', fr: 'Oui. LocalBoost vous permet de créer des codes QR personnalisés avec vos couleurs et votre logo central, et de les télécharger en PNG ou SVG haute qualité pour un usage personnel ou professionnel.', es: 'Sí. LocalBoost te permite crear códigos QR personalizados con tu color y logo central, listos para descargar en PNG o SVG.' },
      },
      {
        q: { en: 'How do visitors scan my QR code?', fr: 'Comment scanner un code QR de carte de visite ou de lien ?', es: '¿Cómo se escanea un código QR?' },
        a: { en: 'Customers can scan any QR code using their built-in smartphone camera. They simply point the camera at the code to open the link or save your contact immediately — no extra app needed.', fr: 'N’importe quel visiteur peut scanner votre code QR avec l’appareil photo intégré de son smartphone. Il suffit de viser le code pour ouvrir le lien ou enregistrer les coordonnées, sans installer d’application.', es: 'Cualquier persona escanea el QR con la cámara de su móvil y abre el enlace o guarda el contacto al instante, sin instalar nada.' },
      },
      {
        q: { en: 'Can I edit the information stored in my QR code?', fr: 'Puis-je modifier les informations stockées dans mon code QR ?', es: '¿Puedo modificar la información de mi código QR?' },
        a: { en: 'Yes. For dynamic QR codes and online vCards, open your LocalBoost space, replace the old link or contact details, and save — no new code or reprint needed.', fr: 'Oui. Pour les codes QR dynamiques et les vCards en ligne, remplacez simplement les anciennes données par les nouvelles et enregistrez — sans réimprimer vos supports.', es: 'Sí. En los QR dinámicos y vCards en línea, actualiza los datos antiguos y guarda sin reimprimir.' },
      },
      {
        q: { en: 'Can I add my own company logo and brand colors to the QR code?', fr: 'Puis-je ajouter mon logo et les couleurs de mon entreprise sur le QR ?', es: '¿Puedo añadir mi logo y colores de marca al código QR?' },
        a: { en: 'Yes. Upload your logo directly into the center and pick your exact brand color so every printed stand, flyer, or sticker feels unmistakably yours.', fr: 'Oui. Importez votre logo au centre et choisissez votre couleur exacte afin que chaque support imprimé, autocollant ou flyer reste parfaitement à votre image.', es: 'Sí. Sube tu logo en el centro y elige tu color para que cada soporte impreso encaje con tu marca.' },
      },
      {
        q: { en: 'Which file format should I download for printing?', fr: 'Quel format télécharger pour imprimer mes flyers ou vitrines ?', es: '¿Qué formato debo descargar para imprimir?' },
        a: { en: 'Use PNG for social posts, menus, and small cards, or vector SVG when printing large posters, shop windows, signage, or service van decals so edges stay razor sharp at any size.', fr: 'Choisissez PNG pour les réseaux, menus et petites cartes, ou SVG pour les affiches, vitrines, panneaux et véhicules afin de garder une netteté parfaite à toute taille.', es: 'Usa PNG para redes, menús o tarjetas, y SVG para carteles, escaparates o furgonetas con nitidez perfecta a cualquier tamaño.' },
      },
      {
        q: { en: 'What kinds of links and actions can a QR code open?', fr: 'Vers quels types d’actions puis-je diriger mes clients avec un QR ?', es: '¿Qué tipos de acciones puede abrir un código QR?' },
        a: { en: 'You can create codes for Google Reviews, bookings, restaurant menus, digital business cards, WhatsApp chats, guest Wi-Fi, map directions, email, SMS, websites, and every major social page.', fr: 'Créez des QR pour les avis Google, prises de rendez-vous, menus, cartes vCard, WhatsApp, Wi-Fi invité, itinéraire, e-mail, SMS, site web et tous vos réseaux sociaux.', es: 'Crea códigos para reseñas de Google, reservas, menús, vCard, WhatsApp, Wi-Fi, ubicación, correo, SMS, web y redes sociales.' },
      },
      {
        q: { en: 'Do generated QR codes ever expire after I print them?', fr: 'Mes codes QR expirent-ils avec le temps après impression ?', es: '¿Caducan mis códigos QR después de imprimirlos?' },
        a: { en: 'Standard codes keep working permanently without expiring — so magnets, counter plaques, stickers, and brochures remain reliable year after year.', fr: 'Les codes standard restent valables durablement sans date d’expiration — vos plaques comptoir, magnets, autocollants et brochures restent fiables année après année.', es: 'Los códigos estándar no caducan: tus soportes de mostrador, imanes y folletos siguen funcionando año tras año.' },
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
        q: { en: 'What is a digital business card (vCard)?', fr: 'Qu’est-ce qu’une carte de visite électronique (vCard) ?', es: '¿Qué es una tarjeta de visita electrónica (vCard)?' },
        a: { en: 'A vCard, or virtual business card, is a digital card that lets you share your contact details electronically — including your name, phone numbers, email, website, social links, and more — with maximum convenience.', fr: 'Une vCard, ou carte de visite virtuelle, est une carte électronique qui vous permet de partager facilement vos coordonnées de façon numérique : nom, numéro de téléphone, adresse e-mail, site web, réseaux sociaux et bien plus encore.', es: 'Una vCard o tarjeta virtual te permite compartir tus datos de contacto de forma digital — nombre, teléfono, correo, web, redes sociales y más — con total comodidad.' },
      },
      {
        q: { en: 'What is a vCard QR code?', fr: 'Qu’est-ce qu’un code QR pour une vCard ?', es: '¿Qué es un código QR para una vCard?' },
        a: { en: 'A vCard QR code turns your digital business card into one scannable code so anyone can view your profile and save your details directly into their smartphone contacts in one tap.', fr: 'Un code QR vCard convertit votre carte de visite numérique en un code unique et scannable pour permettre à vos interlocuteurs d’afficher votre profil et d’enregistrer vos coordonnées sur leur smartphone en un seul geste.', es: 'Un código QR vCard convierte tu tarjeta digital en un código escaneable para que cualquiera guarde tus datos en su móvil al instante.' },
      },
      {
        q: { en: 'Why do I need a digital business card QR code?', fr: 'Pourquoi ai-je besoin d’un code QR de carte de visite numérique ?', es: '¿Por qué necesito un código QR para mi tarjeta digital?' },
        a: { en: 'It saves time, money, and paper while helping you connect with valuable contacts in seconds at meetings, trade shows, conferences, or your front desk — and you never have to reprint when your details change.', fr: 'Il vous fait gagner du temps, de l’argent et du papier tout en vous connectant à de nouveaux contacts en quelques secondes lors de conférences, rendez-vous, déplacements ou au comptoir — sans avoir à réimprimer vos cartes lors d’une mise à jour.', es: 'Ahorra tiempo, dinero y papel al compartir tus datos en segundos en reuniones, eventos o en tu mostrador, sin reimprimir al cambiar tus datos.' },
      },
      {
        q: { en: 'How do I create a QR code for my digital business card?', fr: 'Comment créer un code QR pour une carte de visite numérique ?', es: '¿Cómo creo un código QR para mi tarjeta digital?' },
        a: { en: 'Right here on LocalBoost: Step 1, choose one of the portrait templates. Step 2, enter your contact details, bio, social links, photo, and company logo. Step 3, generate your custom QR code with your brand color and center logo, then download it as PNG or SVG.', fr: 'Directement sur LocalBoost : choisissez un modèle portrait, renseignez vos coordonnées, votre bio, vos réseaux, votre photo et votre logo, puis générez votre code QR personnalisé prêt à télécharger en PNG ou SVG.', es: 'En LocalBoost: elige una plantilla, añade tus datos, foto, logo y redes, genera tu QR personalizado y descárgalo en PNG o SVG.' },
      },
      {
        q: { en: 'What information can a single vCard QR code store?', fr: 'Quelles informations un seul code QR vCard peut-il contenir ?', es: '¿Qué información puede almacenar un código QR vCard?' },
        a: { en: 'A single vCard QR code can hold your full name, job title, company name, street address, mobile and work phone numbers, email, website, social media profiles, a personal bio, your headshot, and your company logo.', fr: 'Un seul code QR vCard peut regrouper votre nom complet, votre poste, votre entreprise, votre adresse, vos numéros de téléphone, votre e-mail, votre site web, vos réseaux sociaux, une description personnelle, votre photo de profil et votre logo.', es: 'Un solo QR vCard puede incluir nombre, cargo, empresa, dirección, teléfonos, correo, web, redes sociales, biografía, foto de perfil y logo.' },
      },
      {
        q: { en: 'Can I update my phone number, title, or info later?', fr: 'Puis-je modifier les informations stockées dans mon code QR vCard ?', es: '¿Puedo modificar la información de mi vCard más tarde?' },
        a: { en: 'Yes. Update your published digital card details and save — every existing printed QR code displays your fresh information right away without reprinting.', fr: 'Oui. Mettez simplement à jour votre carte publiée et enregistrez : chaque code QR déjà imprimé affiche aussitôt vos nouvelles coordonnées sans réimpression.', es: 'Sí. Edita tu vCard publicada, guarda los cambios y tu QR impreso mostrará los nuevos datos al instante.' },
      },
      {
        q: { en: 'Is there a free vCard QR code generator?', fr: 'Y a-t-il un générateur gratuit de codes QR vCard ?', es: '¿Existe un generador gratuito de códigos QR vCard?' },
        a: { en: 'Yes. LocalBoost gives you a free online vCard and QR code creator with customizable templates, colors, and logo support for both personal and business use.', fr: 'Oui. LocalBoost met à disposition un générateur gratuit de cartes vCard et de codes QR avec modèles, couleurs et logo personnalisables pour un usage personnel ou professionnel.', es: 'Sí. LocalBoost ofrece un creador gratuito de vCard y códigos QR en línea con plantillas, colores y logo personalizables.' },
      },
      {
        q: { en: 'Does the person scanning need to install a special app?', fr: 'La personne qui scanne doit-elle installer une application spéciale ?', es: '¿Quien escanea necesita instalar alguna aplicación?' },
        a: { en: 'No. Every modern iPhone and Android smartphone opens your digital card directly through the built-in camera, letting visitors call, message, or save your contact in one tap.', fr: 'Non. Tous les smartphones récents ouvrent votre carte directement via l’appareil photo intégré : votre contact peut vous appeler, vous écrire ou vous enregistrer en un seul geste.', es: 'No. Todos los móviles actuales abren tu tarjeta desde la cámara para llamarte, escribirte o guardarte en un toque.' },
      },
      {
        q: { en: 'Can I share my digital card by link, email signature, or text too?', fr: 'Puis-je partager ma carte par lien, SMS ou signature d’e-mail ?', es: '¿Puedo compartir mi tarjeta por enlace, SMS o firma de correo?' },
        a: { en: 'Yes. You can share your digital card everywhere — as a QR code on printed items, on your phone lock screen, inside your email signature, or sent directly in a friendly text message.', fr: 'Oui. Partagez-la partout : en code QR imprimé, sur l’écran de votre téléphone, dans votre signature d’e-mail ou directement par SMS.', es: 'Sí. Compártela en soportes impresos, en tu móvil, en tu firma de correo o directamente por mensaje.' },
      },
      {
        q: { en: 'Can I create separate digital cards for each member of my team?', fr: 'Puis-je créer une carte digitale différente pour chaque membre de mon équipe ?', es: '¿Puedo crear una tarjeta distinta para cada miembro del equipo?' },
        a: { en: 'Yes. Give every technician, stylist, salesperson, or manager their own matching portrait card with their direct photo, phone, and role while keeping your company branding consistent.', fr: 'Oui. Chaque collaborateur peut disposer de sa propre carte assortie avec sa photo, son poste et son numéro direct, tout en respectant l’image de votre entreprise.', es: 'Sí. Cada miembro puede tener su propia tarjeta con foto, cargo y teléfono directo manteniendo la imagen unificada de tu marca.' },
      },
    ],
  },
];

export const getServiceById = (id: string): ServiceData =>
  SERVICES_DATA.find((s) => s.id === id) ?? SERVICES_DATA[0];
