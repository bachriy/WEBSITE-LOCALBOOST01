import { useState, useEffect, useCallback } from 'react';
import {
  collection,
  query,
  where,
  limit,
  getDocs,
  getDoc,
  onSnapshot,
  setDoc,
  updateDoc,
  deleteDoc,
  doc,
  deleteField,
  serverTimestamp,
  type Timestamp,
} from 'firebase/firestore';
import { useAuth } from '../../context/AuthContext';
import { db, clampText, handleFirestoreError, OperationType } from '../../lib/firebase';
import {
  type CrmCustomer,
  type CrmLead,
  type CrmJob,
  type CrmTeamMember,
  type CrmEstimate,
  type CrmInvoice,
  type CrmSettings,
  type CrmCommLog,
  type CrmReviewRequest,
  type CrmCampaign,
  type CrmConfig,
  type CrmEntitlements,
  type CrmVoiceAgent,
  type VoiceAgentLang,
  type VoiceCollectField,
  CRM_LIMITS,
  DEFAULT_ENABLED_MODULES,
  SECTION_2_SUITE_MODULES,
  VOICE_COLLECT_FIELDS,
  buildDemoSeedData,
  createDefaultSettings,
  createDefaultConfig,
  createDemoVoiceAgents,
  calcDocumentTotal,
  sanitizeSafeHttpUrl,
} from '../../types/crm';

function toIso(ts?: Timestamp | string | null): string {
  if (typeof ts === 'string') return ts;
  if (ts && typeof ts.toDate === 'function') return ts.toDate().toISOString();
  return new Date().toISOString();
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}

export function useCrmStore(onLog?: (title: string, category: 'Plateforme') => void) {
  const { user, isAdmin } = useAuth();
  const isLive = Boolean(user);

  const [loading, setLoading] = useState(false);
  const [realtimeActive, setRealtimeActive] = useState(false);
  const [error, setError] = useState('');
  const [customers, setCustomers] = useState<CrmCustomer[]>(() => buildDemoSeedData().customers);
  const [leads, setLeads] = useState<CrmLead[]>(() => buildDemoSeedData().leads);
  const [jobs, setJobs] = useState<CrmJob[]>(() => buildDemoSeedData().jobs);
  const [team, setTeam] = useState<CrmTeamMember[]>(() => buildDemoSeedData().team);
  const [estimates, setEstimates] = useState<CrmEstimate[]>(() => buildDemoSeedData().estimates);
  const [invoices, setInvoices] = useState<CrmInvoice[]>(() => buildDemoSeedData().invoices);
  const [comms, setComms] = useState<CrmCommLog[]>(() => buildDemoSeedData().comms);
  const [reviews, setReviews] = useState<CrmReviewRequest[]>(() => buildDemoSeedData().reviews);
  const [campaigns, setCampaigns] = useState<CrmCampaign[]>(() => buildDemoSeedData().campaigns);
  const [settings, setSettings] = useState<CrmSettings>(() => createDefaultSettings());
  const [config, setConfig] = useState<CrmConfig>(() => createDefaultConfig());
  const [voiceAgents, setVoiceAgents] = useState<CrmVoiceAgent[]>(() => createDemoVoiceAgents());
  const [entitlements, setEntitlements] = useState<CrmEntitlements>(() => ({
    ownerId: 'demo-tenant',
    suiteEnabled: true,
    enabledSuiteModules: SECTION_2_SUITE_MODULES.map((m) => m.id),
    updatedAtIso: new Date().toISOString(),
  }));

  const loadFromFirestore = useCallback(async () => {
    if (!user) {
      const seed = buildDemoSeedData('demo-tenant');
      setCustomers(seed.customers);
      setLeads(seed.leads);
      setJobs(seed.jobs);
      setTeam(seed.team);
      setEstimates(seed.estimates);
      setInvoices(seed.invoices);
      setComms(seed.comms);
      setReviews(seed.reviews);
      setCampaigns(seed.campaigns);
      setSettings(createDefaultSettings('demo-tenant'));
      setConfig(createDefaultConfig('demo-tenant'));
      setVoiceAgents(createDemoVoiceAgents('demo-tenant'));
      setEntitlements({
        ownerId: 'demo-tenant',
        suiteEnabled: true,
        enabledSuiteModules: SECTION_2_SUITE_MODULES.map((m) => m.id),
        updatedAtIso: new Date().toISOString(),
      });
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const mkQ = (colName: string) =>
        isAdmin
          ? query(collection(db, colName), limit(100))
          : query(collection(db, colName), where('ownerId', '==', user.uid), limit(100));

      const [cSnap, lSnap, jSnap, tSnap, eSnap, iSnap, cmSnap, rSnap, cpSnap, vaSnap, sSnap, cfgSnap, entSnap] = await Promise.all([
        getDocs(mkQ('crmCustomers')),
        getDocs(mkQ('crmLeads')),
        getDocs(mkQ('crmJobs')),
        getDocs(mkQ('crmTeam')),
        getDocs(mkQ('crmEstimates')),
        getDocs(mkQ('crmInvoices')),
        getDocs(mkQ('crmComms')),
        getDocs(mkQ('crmReviews')),
        getDocs(mkQ('crmCampaigns')),
        getDocs(mkQ('crmVoiceAgents')),
        getDoc(doc(db, 'crmSettings', user.uid)),
        getDoc(doc(db, 'crmConfig', user.uid)),
        getDoc(doc(db, 'crmEntitlements', user.uid)),
      ]);

      setCustomers(
        cSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            name: String(x.name || ''),
            phone: String(x.phone || ''),
            email: String(x.email || ''),
            street: String(x.street || ''),
            city: String(x.city || ''),
            state: String(x.state || ''),
            postalCode: String(x.postalCode || ''),
            lat: typeof x.lat === 'number' ? x.lat : undefined,
            lng: typeof x.lng === 'number' ? x.lng : undefined,
            mapsUrl: typeof x.mapsUrl === 'string' ? x.mapsUrl : '',
            website: typeof x.website === 'string' ? x.website : '',
            facebook: typeof x.facebook === 'string' ? x.facebook : '',
            instagram: typeof x.instagram === 'string' ? x.instagram : '',
            whatsapp: typeof x.whatsapp === 'string' ? x.whatsapp : '',
            status: (x.status as CrmCustomer['status']) || 'active',
            source: String(x.source || ''),
            tags: Array.isArray(x.tags) ? x.tags.map(String).slice(0, CRM_LIMITS.maxTags) : [],
            notes: String(x.notes || ''),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setLeads(
        lSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            name: String(x.name || ''),
            phone: String(x.phone || ''),
            email: String(x.email || ''),
            source: String(x.source || ''),
            serviceNeeded: String(x.serviceNeeded || ''),
            estimatedValue: Number(x.estimatedValue) || 0,
            status: (x.status as CrmLead['status']) || 'New',
            assigneeName: String(x.assigneeName || ''),
            followUpDate: String(x.followUpDate || ''),
            notes: String(x.notes || ''),
            convertedCustomerId: x.convertedCustomerId ? String(x.convertedCustomerId) : undefined,
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setJobs(
        jSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            customerId: String(x.customerId || ''),
            customerName: String(x.customerName || ''),
            title: String(x.title || ''),
            description: String(x.description || ''),
            address: String(x.address || ''),
            technicianName: String(x.technicianName || ''),
            scheduledDate: String(x.scheduledDate || ''),
            scheduledTime: String(x.scheduledTime || '09:00'),
            durationMins: Number(x.durationMins) || 60,
            status: (x.status as CrmJob['status']) || 'Scheduled',
            laborCost: Number(x.laborCost) || 0,
            materialsCost: Number(x.materialsCost) || 0,
            notes: String(x.notes || ''),
            signedBy: String(x.signedBy || ''),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setTeam(
        tSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            name: String(x.name || ''),
            role: (x.role as CrmTeamMember['role']) || 'Technician',
            phone: String(x.phone || ''),
            email: String(x.email || ''),
            specialty: String(x.specialty || ''),
            status: x.status === 'off' ? 'off' : 'active',
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setEstimates(
        eSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            customerId: String(x.customerId || ''),
            customerName: String(x.customerName || ''),
            number: String(x.number || 'EST-1000'),
            title: String(x.title || ''),
            lineSummary: String(x.lineSummary || ''),
            subtotal: Number(x.subtotal) || 0,
            discount: Number(x.discount) || 0,
            taxRate: Number(x.taxRate) || 0,
            total: Number(x.total) || 0,
            status: (x.status as CrmEstimate['status']) || 'Draft',
            notes: String(x.notes || ''),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setInvoices(
        iSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            customerId: String(x.customerId || ''),
            customerName: String(x.customerName || ''),
            number: String(x.number || 'INV-2000'),
            title: String(x.title || ''),
            lineSummary: String(x.lineSummary || ''),
            subtotal: Number(x.subtotal) || 0,
            discount: Number(x.discount) || 0,
            taxRate: Number(x.taxRate) || 0,
            total: Number(x.total) || 0,
            amountPaid: Number(x.amountPaid) || 0,
            status: (x.status as CrmInvoice['status']) || 'Draft',
            dueDate: String(x.dueDate || ''),
            notes: String(x.notes || ''),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setComms(
        cmSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            customerId: String(x.customerId || ''),
            customerName: String(x.customerName || ''),
            channel: (x.channel as CrmCommLog['channel']) || 'Call',
            direction: x.direction === 'Outbound' ? 'Outbound' : 'Inbound',
            summary: String(x.summary || ''),
            status: (x.status as CrmCommLog['status']) || 'Logged',
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setReviews(
        rSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            customerId: String(x.customerId || ''),
            customerName: String(x.customerName || ''),
            channel: (x.channel as CrmReviewRequest['channel']) || 'SMS',
            status: (x.status as CrmReviewRequest['status']) || 'Requested',
            rating: Number(x.rating) || 0,
            notes: String(x.notes || ''),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setCampaigns(
        cpSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            title: String(x.title || ''),
            channel: (x.channel as CrmCampaign['channel']) || 'Google Post',
            scheduledDate: String(x.scheduledDate || ''),
            status: (x.status as CrmCampaign['status']) || 'Draft',
            caption: String(x.caption || ''),
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      setVoiceAgents(
        vaSnap.docs.map((d) => {
          const x = d.data();
          const rawLang = String(x.language || 'fr');
          const language: VoiceAgentLang = rawLang === 'en' || rawLang === 'es' ? rawLang : 'fr';
          const collectFields = Array.isArray(x.collectFields)
            ? x.collectFields
                .map(String)
                .filter((f): f is VoiceCollectField => (VOICE_COLLECT_FIELDS as string[]).includes(f))
                .slice(0, 8)
            : [];
          const rawColor = String(x.widgetColor || '#16B8A6');
          const widgetColor = /^#[0-9a-fA-F]{6}$/.test(rawColor) ? rawColor : '#16B8A6';
          return {
            id: d.id,
            ownerId: String(x.ownerId || user.uid),
            name: String(x.name || ''),
            businessName: String(x.businessName || ''),
            language,
            voiceId: String(x.voiceId || 'claire'),
            voiceName: String(x.voiceName || 'Claire'),
            timezone: String(x.timezone || 'Europe/Paris'),
            llmModel: String(x.llmModel || 'recommended-fast'),
            initialMessage: String(x.initialMessage || ''),
            goalsMode: x.goalsMode === 'advanced' ? 'advanced' : 'basic',
            collectFields,
            knowledgeBase: String(x.knowledgeBase || ''),
            customPrompt: String(x.customPrompt || ''),
            addSummaryNote: Boolean(x.addSummaryNote ?? true),
            notifyEmail: Boolean(x.notifyEmail ?? true),
            triggerWorkflow: Boolean(x.triggerWorkflow ?? false),
            phoneNumber: String(x.phoneNumber || ''),
            backupEnabled: Boolean(x.backupEnabled ?? true),
            workingHoursEnabled: Boolean(x.workingHoursEnabled ?? false),
            workingHours: String(x.workingHours || ''),
            status: x.status === 'active' ? 'active' : 'draft',
            widgetEnabled: Boolean(x.widgetEnabled ?? true),
            widgetTitle: String(x.widgetTitle || ''),
            widgetGreeting: String(x.widgetGreeting || ''),
            widgetPosition:
              x.widgetPosition === 'top-right' || x.widgetPosition === 'bottom-left'
                ? x.widgetPosition
                : 'bottom-right',
            widgetColor,
            widgetMode: x.widgetMode === 'voice' ? 'voice' : 'voice-chat',
            createdAtIso: toIso(x.createdAt),
            updatedAtIso: toIso(x.updatedAt),
          };
        }),
      );

      if (sSnap.exists()) {
        const s = sSnap.data();
        setSettings({
          ownerId: user.uid,
          companyName: String(s.companyName || 'Northside Home Services'),
          phone: String(s.phone || ''),
          email: String(s.email || ''),
          address: String(s.address || ''),
          city: String(s.city || ''),
          state: String(s.state || ''),
          postalCode: String(s.postalCode || ''),
          timezone: String(s.timezone || 'America/Chicago'),
          currency: (s.currency as CrmSettings['currency']) || 'USD',
          taxRate: typeof s.taxRate === 'number' ? s.taxRate : 8.25,
          enabledModules: Array.isArray(s.enabledModules)
            ? s.enabledModules.map(String).slice(0, CRM_LIMITS.maxModules)
            : [...DEFAULT_ENABLED_MODULES],
          updatedAtIso: toIso(s.updatedAt),
        });
      } else {
        setSettings(createDefaultSettings(user.uid));
      }

      if (cfgSnap.exists()) {
        const cfg = cfgSnap.data();
        setConfig({
          ownerId: user.uid,
          automations: Array.isArray(cfg.automations) ? cfg.automations.map(String).slice(0, 20) : [],
          receptionistEnabled: Boolean(cfg.receptionistEnabled),
          receptionistGreeting: String(cfg.receptionistGreeting || ''),
          receptionistHours: String(cfg.receptionistHours || ''),
          receptionistForwardPhone: String(cfg.receptionistForwardPhone || ''),
          receptionistFaq: String(cfg.receptionistFaq || ''),
          googleReviewUrl: String(cfg.googleReviewUrl || ''),
          updatedAtIso: toIso(cfg.updatedAt),
        });
      } else {
        setConfig(createDefaultConfig(user.uid));
      }

      if (entSnap.exists()) {
        const ent = entSnap.data();
        setEntitlements({
          ownerId: user.uid,
          suiteEnabled: Boolean(ent.suiteEnabled),
          enabledSuiteModules: Array.isArray(ent.enabledSuiteModules)
            ? ent.enabledSuiteModules.map(String).slice(0, 20)
            : [],
          updatedAtIso: toIso(ent.updatedAt),
        });
      } else {
        // Default: Admin gets full preview; regular clients get Core Section 1 ONLY until Admin activates Section 2!
        setEntitlements({
          ownerId: user.uid,
          suiteEnabled: Boolean(isAdmin),
          enabledSuiteModules: isAdmin ? SECTION_2_SUITE_MODULES.map((m) => m.id) : [],
          updatedAtIso: new Date().toISOString(),
        });
      }
    } catch (err) {
      setError('Could not load CRM data from Firestore. Verify permissions and connection.');
      handleFirestoreError(err, OperationType.LIST, 'crmCustomers');
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    void loadFromFirestore();
  }, [loadFromFirestore]);

  // Real-time automatic sync across phone, tablet, and desktop (auth-gated, bounded limit(100), clean unsubscribe)
  const uid = user?.uid || '';
  useEffect(() => {
    if (!uid) {
      setRealtimeActive(false);
      return;
    }

    const mkQ = (colName: string) =>
      isAdmin
        ? query(collection(db, colName), limit(100))
        : query(collection(db, colName), where('ownerId', '==', uid), limit(100));

    const onErr = (path: string) => (err: unknown) => {
      setRealtimeActive(false);
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch {
        // Diagnostics logged without crashing the UI
      }
    };

    const unsubs: Array<() => void> = [];

    unsubs.push(
      onSnapshot(
        mkQ('crmCustomers'),
        (snap) => {
          setRealtimeActive(true);
          setCustomers(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                name: String(x.name || ''),
                phone: String(x.phone || ''),
                email: String(x.email || ''),
                street: String(x.street || ''),
                city: String(x.city || ''),
                state: String(x.state || ''),
                postalCode: String(x.postalCode || ''),
                lat: typeof x.lat === 'number' ? x.lat : undefined,
                lng: typeof x.lng === 'number' ? x.lng : undefined,
                mapsUrl: typeof x.mapsUrl === 'string' ? x.mapsUrl : '',
                website: typeof x.website === 'string' ? x.website : '',
                facebook: typeof x.facebook === 'string' ? x.facebook : '',
                instagram: typeof x.instagram === 'string' ? x.instagram : '',
                whatsapp: typeof x.whatsapp === 'string' ? x.whatsapp : '',
                status: (x.status as CrmCustomer['status']) || 'active',
                source: String(x.source || ''),
                tags: Array.isArray(x.tags) ? x.tags.map(String).slice(0, CRM_LIMITS.maxTags) : [],
                notes: String(x.notes || ''),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmCustomers'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmLeads'),
        (snap) => {
          setLeads(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                name: String(x.name || ''),
                phone: String(x.phone || ''),
                email: String(x.email || ''),
                source: String(x.source || ''),
                serviceNeeded: String(x.serviceNeeded || ''),
                estimatedValue: Number(x.estimatedValue) || 0,
                status: (x.status as CrmLead['status']) || 'New',
                assigneeName: String(x.assigneeName || ''),
                followUpDate: String(x.followUpDate || ''),
                notes: String(x.notes || ''),
                convertedCustomerId: x.convertedCustomerId ? String(x.convertedCustomerId) : undefined,
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmLeads'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmJobs'),
        (snap) => {
          setJobs(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                customerId: String(x.customerId || ''),
                customerName: String(x.customerName || ''),
                title: String(x.title || ''),
                description: String(x.description || ''),
                address: String(x.address || ''),
                technicianName: String(x.technicianName || ''),
                scheduledDate: String(x.scheduledDate || ''),
                scheduledTime: String(x.scheduledTime || '09:00'),
                durationMins: Number(x.durationMins) || 60,
                status: (x.status as CrmJob['status']) || 'Scheduled',
                laborCost: Number(x.laborCost) || 0,
                materialsCost: Number(x.materialsCost) || 0,
                notes: String(x.notes || ''),
                signedBy: String(x.signedBy || ''),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmJobs'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmTeam'),
        (snap) => {
          setTeam(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                name: String(x.name || ''),
                role: (x.role as CrmTeamMember['role']) || 'Technician',
                phone: String(x.phone || ''),
                email: String(x.email || ''),
                specialty: String(x.specialty || ''),
                status: x.status === 'off' ? 'off' : 'active',
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmTeam'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmEstimates'),
        (snap) => {
          setEstimates(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                customerId: String(x.customerId || ''),
                customerName: String(x.customerName || ''),
                number: String(x.number || 'EST-1000'),
                title: String(x.title || ''),
                lineSummary: String(x.lineSummary || ''),
                subtotal: Number(x.subtotal) || 0,
                discount: Number(x.discount) || 0,
                taxRate: Number(x.taxRate) || 0,
                total: Number(x.total) || 0,
                status: (x.status as CrmEstimate['status']) || 'Draft',
                notes: String(x.notes || ''),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmEstimates'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmInvoices'),
        (snap) => {
          setInvoices(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                customerId: String(x.customerId || ''),
                customerName: String(x.customerName || ''),
                number: String(x.number || 'INV-2000'),
                title: String(x.title || ''),
                lineSummary: String(x.lineSummary || ''),
                subtotal: Number(x.subtotal) || 0,
                discount: Number(x.discount) || 0,
                taxRate: Number(x.taxRate) || 0,
                total: Number(x.total) || 0,
                amountPaid: Number(x.amountPaid) || 0,
                status: (x.status as CrmInvoice['status']) || 'Draft',
                dueDate: String(x.dueDate || ''),
                notes: String(x.notes || ''),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmInvoices'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmComms'),
        (snap) => {
          setComms(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                customerId: String(x.customerId || ''),
                customerName: String(x.customerName || ''),
                channel: (x.channel as CrmCommLog['channel']) || 'Call',
                direction: x.direction === 'Outbound' ? 'Outbound' : 'Inbound',
                summary: String(x.summary || ''),
                status: (x.status as CrmCommLog['status']) || 'Logged',
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmComms'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmReviews'),
        (snap) => {
          setReviews(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                customerId: String(x.customerId || ''),
                customerName: String(x.customerName || ''),
                channel: (x.channel as CrmReviewRequest['channel']) || 'SMS',
                status: (x.status as CrmReviewRequest['status']) || 'Requested',
                rating: Number(x.rating) || 0,
                notes: String(x.notes || ''),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmReviews'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmCampaigns'),
        (snap) => {
          setCampaigns(
            snap.docs.map((d) => {
              const x = d.data();
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                title: String(x.title || ''),
                channel: (x.channel as CrmCampaign['channel']) || 'Google Post',
                scheduledDate: String(x.scheduledDate || ''),
                status: (x.status as CrmCampaign['status']) || 'Draft',
                caption: String(x.caption || ''),
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmCampaigns'),
      ),
    );

    unsubs.push(
      onSnapshot(
        mkQ('crmVoiceAgents'),
        (snap) => {
          setVoiceAgents(
            snap.docs.map((d) => {
              const x = d.data();
              const rawLang = String(x.language || 'fr');
              const language: VoiceAgentLang = rawLang === 'en' || rawLang === 'es' ? rawLang : 'fr';
              const collectFields = Array.isArray(x.collectFields)
                ? x.collectFields
                    .map(String)
                    .filter((f): f is VoiceCollectField => (VOICE_COLLECT_FIELDS as string[]).includes(f))
                    .slice(0, 8)
                : [];
              const rawColor = String(x.widgetColor || '#16B8A6');
              const widgetColor = /^#[0-9a-fA-F]{6}$/.test(rawColor) ? rawColor : '#16B8A6';
              return {
                id: d.id,
                ownerId: String(x.ownerId || uid),
                name: String(x.name || ''),
                businessName: String(x.businessName || ''),
                language,
                voiceId: String(x.voiceId || 'claire'),
                voiceName: String(x.voiceName || 'Claire'),
                timezone: String(x.timezone || 'Europe/Paris'),
                llmModel: String(x.llmModel || 'recommended-fast'),
                initialMessage: String(x.initialMessage || ''),
                goalsMode: x.goalsMode === 'advanced' ? 'advanced' : 'basic',
                collectFields,
                knowledgeBase: String(x.knowledgeBase || ''),
                customPrompt: String(x.customPrompt || ''),
                addSummaryNote: Boolean(x.addSummaryNote ?? true),
                notifyEmail: Boolean(x.notifyEmail ?? true),
                triggerWorkflow: Boolean(x.triggerWorkflow ?? false),
                phoneNumber: String(x.phoneNumber || ''),
                backupEnabled: Boolean(x.backupEnabled ?? true),
                workingHoursEnabled: Boolean(x.workingHoursEnabled ?? false),
                workingHours: String(x.workingHours || ''),
                status: x.status === 'active' ? 'active' : 'draft',
                widgetEnabled: Boolean(x.widgetEnabled ?? true),
                widgetTitle: String(x.widgetTitle || ''),
                widgetGreeting: String(x.widgetGreeting || ''),
                widgetPosition:
                  x.widgetPosition === 'top-right' || x.widgetPosition === 'bottom-left'
                    ? x.widgetPosition
                    : 'bottom-right',
                widgetColor,
                widgetMode: x.widgetMode === 'voice' ? 'voice' : 'voice-chat',
                createdAtIso: toIso(x.createdAt),
                updatedAtIso: toIso(x.updatedAt),
              };
            }),
          );
        },
        onErr('crmVoiceAgents'),
      ),
    );

    unsubs.push(
      onSnapshot(
        doc(db, 'crmEntitlements', uid),
        (entSnap) => {
          if (entSnap.exists()) {
            const ent = entSnap.data();
            setEntitlements({
              ownerId: uid,
              suiteEnabled: Boolean(ent.suiteEnabled),
              enabledSuiteModules: Array.isArray(ent.enabledSuiteModules)
                ? ent.enabledSuiteModules.map(String).slice(0, 20)
                : [],
              updatedAtIso: toIso(ent.updatedAt),
            });
          } else {
            setEntitlements({
              ownerId: uid,
              suiteEnabled: Boolean(isAdmin),
              enabledSuiteModules: isAdmin ? SECTION_2_SUITE_MODULES.map((m) => m.id) : [],
              updatedAtIso: new Date().toISOString(),
            });
          }
        },
        onErr(`crmEntitlements/${uid}`),
      ),
    );

    return () => {
      unsubs.forEach((unsub) => unsub());
    };
  }, [uid, isAdmin]);

  const ownerId = user?.uid || 'demo-tenant';

  // ── CUSTOMERS ────────────────────────────────────────────────────────────
  const saveCustomer = async (
    input: Omit<CrmCustomer, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmCustomer> => {
    const cleanName = clampText(input.name, CRM_LIMITS.name);
    if (!cleanName) throw new Error('Customer name is required.');
    const id = existingId || makeDocId('cust');
    const now = new Date().toISOString();
    const cleanTags = input.tags.map((t) => clampText(t, 40)).filter(Boolean).slice(0, CRM_LIMITS.maxTags);
    const hasLat = typeof input.lat === 'number' && Number.isFinite(input.lat) && input.lat >= -90 && input.lat <= 90;
    const hasLng = typeof input.lng === 'number' && Number.isFinite(input.lng) && input.lng >= -180 && input.lng <= 180;
    const mapsUrl = sanitizeSafeHttpUrl(input.mapsUrl, CRM_LIMITS.mapsUrl);
    const website = sanitizeSafeHttpUrl(input.website, CRM_LIMITS.socialUrl);
    const facebook = sanitizeSafeHttpUrl(input.facebook, CRM_LIMITS.socialUrl);
    const instagram = sanitizeSafeHttpUrl(input.instagram, CRM_LIMITS.socialUrl);
    const whatsapp = sanitizeSafeHttpUrl(input.whatsapp, CRM_LIMITS.socialUrl);

    const record: CrmCustomer = {
      id,
      ownerId: existingId ? (customers.find((c) => c.id === existingId)?.ownerId || ownerId) : ownerId,
      name: cleanName,
      phone: clampText(input.phone, CRM_LIMITS.phone),
      email: clampText(input.email, CRM_LIMITS.email),
      street: clampText(input.street, CRM_LIMITS.street),
      city: clampText(input.city, CRM_LIMITS.city),
      state: clampText(input.state, CRM_LIMITS.state),
      postalCode: clampText(input.postalCode, CRM_LIMITS.postalCode),
      ...(hasLat ? { lat: input.lat } : {}),
      ...(hasLng ? { lng: input.lng } : {}),
      mapsUrl,
      website,
      facebook,
      instagram,
      whatsapp,
      status: input.status,
      source: clampText(input.source, CRM_LIMITS.source),
      tags: cleanTags,
      notes: clampText(input.notes, CRM_LIMITS.notes),
      createdAtIso: existingId ? (customers.find((c) => c.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          name: record.name,
          phone: record.phone,
          email: record.email,
          street: record.street,
          city: record.city,
          state: record.state,
          postalCode: record.postalCode,
          ...(hasLat ? { lat: record.lat } : {}),
          ...(hasLng ? { lng: record.lng } : {}),
          mapsUrl: record.mapsUrl || '',
          website: record.website || '',
          facebook: record.facebook || '',
          instagram: record.instagram || '',
          whatsapp: record.whatsapp || '',
          status: record.status,
          source: record.source,
          tags: record.tags,
          notes: record.notes,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmCustomers', id), {
            ...baseFields,
            lat: hasLat ? record.lat : deleteField(),
            lng: hasLng ? record.lng : deleteField(),
          });
        } else {
          await setDoc(doc(db, 'crmCustomers', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmCustomers/${id}`);
      }
    }

    setCustomers((prev) =>
      existingId ? prev.map((c) => (c.id === id ? record : c)) : [record, ...prev],
    );
    onLog?.(`${existingId ? 'Customer updated' : 'Customer added'}: ${record.name}`, 'Plateforme');
    return record;
  };

  const deleteCustomer = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmCustomers', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmCustomers/${id}`);
      }
    }
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    onLog?.('Customer removed', 'Plateforme');
  };

  // ── LEADS ────────────────────────────────────────────────────────────────
  const saveLead = async (
    input: Omit<CrmLead, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmLead> => {
    const cleanName = clampText(input.name, CRM_LIMITS.name);
    if (!cleanName) throw new Error('Lead name is required.');
    const id = existingId || makeDocId('lead');
    const now = new Date().toISOString();
    const estVal = Math.max(0, Math.min(10000000, Number(input.estimatedValue) || 0));

    const record: CrmLead = {
      id,
      ownerId: existingId ? (leads.find((l) => l.id === existingId)?.ownerId || ownerId) : ownerId,
      name: cleanName,
      phone: clampText(input.phone, CRM_LIMITS.phone),
      email: clampText(input.email, CRM_LIMITS.email),
      source: clampText(input.source, CRM_LIMITS.source),
      serviceNeeded: clampText(input.serviceNeeded, 140),
      estimatedValue: estVal,
      status: input.status,
      assigneeName: clampText(input.assigneeName, CRM_LIMITS.assigneeName),
      followUpDate: clampText(input.followUpDate, 32),
      notes: clampText(input.notes, CRM_LIMITS.notes),
      ...(input.convertedCustomerId ? { convertedCustomerId: input.convertedCustomerId } : {}),
      createdAtIso: existingId ? (leads.find((l) => l.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          name: record.name,
          phone: record.phone,
          email: record.email,
          source: record.source,
          serviceNeeded: record.serviceNeeded,
          estimatedValue: record.estimatedValue,
          status: record.status,
          assigneeName: record.assigneeName,
          followUpDate: record.followUpDate,
          notes: record.notes,
          ...(record.convertedCustomerId ? { convertedCustomerId: record.convertedCustomerId } : {}),
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmLeads', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmLeads', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmLeads/${id}`);
      }
    }

    setLeads((prev) =>
      existingId ? prev.map((l) => (l.id === id ? record : l)) : [record, ...prev],
    );
    onLog?.(`${existingId ? 'Lead updated' : 'Lead created'}: ${record.name}`, 'Plateforme');
    return record;
  };

  const deleteLead = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmLeads', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmLeads/${id}`);
      }
    }
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  // ── JOBS & APPOINTMENTS ──────────────────────────────────────────────────
  const saveJob = async (
    input: Omit<CrmJob, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmJob> => {
    const cleanTitle = clampText(input.title, CRM_LIMITS.title);
    if (!cleanTitle) throw new Error('Job title is required.');
    const id = existingId || makeDocId('job');
    const now = new Date().toISOString();

    const record: CrmJob = {
      id,
      ownerId: existingId ? (jobs.find((j) => j.id === existingId)?.ownerId || ownerId) : ownerId,
      customerId: input.customerId,
      customerName: clampText(input.customerName, CRM_LIMITS.name),
      title: cleanTitle,
      description: clampText(input.description, CRM_LIMITS.description),
      address: clampText(input.address, CRM_LIMITS.address),
      technicianName: clampText(input.technicianName, CRM_LIMITS.assigneeName),
      scheduledDate: clampText(input.scheduledDate, 20),
      scheduledTime: clampText(input.scheduledTime, 16),
      durationMins: Math.max(15, Math.min(1440, Number(input.durationMins) || 60)),
      status: input.status,
      laborCost: Math.max(0, Math.min(1000000, Number(input.laborCost) || 0)),
      materialsCost: Math.max(0, Math.min(1000000, Number(input.materialsCost) || 0)),
      notes: clampText(input.notes, CRM_LIMITS.notes),
      signedBy: clampText(input.signedBy, CRM_LIMITS.signedBy),
      createdAtIso: existingId ? (jobs.find((j) => j.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          customerName: record.customerName,
          title: record.title,
          description: record.description,
          address: record.address,
          technicianName: record.technicianName,
          scheduledDate: record.scheduledDate,
          scheduledTime: record.scheduledTime,
          durationMins: record.durationMins,
          status: record.status,
          laborCost: record.laborCost,
          materialsCost: record.materialsCost,
          notes: record.notes,
          signedBy: record.signedBy,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmJobs', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmJobs', id), {
            ...baseFields,
            ownerId: user.uid,
            customerId: record.customerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmJobs/${id}`);
      }
    }

    setJobs((prev) =>
      existingId ? prev.map((j) => (j.id === id ? record : j)) : [record, ...prev],
    );
    onLog?.(`${existingId ? 'Job updated' : 'Job scheduled'}: ${record.title}`, 'Plateforme');
    return record;
  };

  const deleteJob = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmJobs', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmJobs/${id}`);
      }
    }
    setJobs((prev) => prev.filter((j) => j.id !== id));
  };

  // ── TEAM ─────────────────────────────────────────────────────────────────
  const saveTeamMember = async (
    input: Omit<CrmTeamMember, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmTeamMember> => {
    const cleanName = clampText(input.name, 100);
    if (!cleanName) throw new Error('Name is required.');
    const id = existingId || makeDocId('tm');
    const now = new Date().toISOString();

    const record: CrmTeamMember = {
      id,
      ownerId: existingId ? (team.find((m) => m.id === existingId)?.ownerId || ownerId) : ownerId,
      name: cleanName,
      role: input.role,
      phone: clampText(input.phone, CRM_LIMITS.phone),
      email: clampText(input.email, CRM_LIMITS.email),
      specialty: clampText(input.specialty, CRM_LIMITS.specialty),
      status: input.status,
      createdAtIso: existingId ? (team.find((m) => m.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          name: record.name,
          role: record.role,
          phone: record.phone,
          email: record.email,
          specialty: record.specialty,
          status: record.status,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmTeam', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmTeam', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmTeam/${id}`);
      }
    }

    setTeam((prev) =>
      existingId ? prev.map((m) => (m.id === id ? record : m)) : [record, ...prev],
    );
    onLog?.(`Team member ${existingId ? 'updated' : 'added'}: ${record.name}`, 'Plateforme');
    return record;
  };

  const deleteTeamMember = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmTeam', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmTeam/${id}`);
      }
    }
    setTeam((prev) => prev.filter((m) => m.id !== id));
  };

  // ── ESTIMATES ────────────────────────────────────────────────────────────
  const saveEstimate = async (
    input: Omit<CrmEstimate, 'id' | 'ownerId' | 'total' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmEstimate> => {
    const cleanTitle = clampText(input.title, CRM_LIMITS.title);
    if (!cleanTitle) throw new Error('Estimate title is required.');
    const id = existingId || makeDocId('est');
    const now = new Date().toISOString();
    const total = calcDocumentTotal(input.subtotal, input.discount, input.taxRate);

    const record: CrmEstimate = {
      id,
      ownerId: existingId ? (estimates.find((e) => e.id === existingId)?.ownerId || ownerId) : ownerId,
      customerId: input.customerId,
      customerName: clampText(input.customerName, CRM_LIMITS.name),
      number: clampText(input.number || `EST-${Math.floor(1000 + Math.random() * 9000)}`, CRM_LIMITS.number),
      title: cleanTitle,
      lineSummary: clampText(input.lineSummary, CRM_LIMITS.lineSummary),
      subtotal: Math.max(0, Number(input.subtotal) || 0),
      discount: Math.max(0, Number(input.discount) || 0),
      taxRate: Math.max(0, Math.min(50, Number(input.taxRate) || 0)),
      total,
      status: input.status,
      notes: clampText(input.notes, CRM_LIMITS.shortNotes),
      createdAtIso: existingId ? (estimates.find((e) => e.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          customerName: record.customerName,
          number: record.number,
          title: record.title,
          lineSummary: record.lineSummary,
          subtotal: record.subtotal,
          discount: record.discount,
          taxRate: record.taxRate,
          total: record.total,
          status: record.status,
          notes: record.notes,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmEstimates', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmEstimates', id), {
            ...baseFields,
            ownerId: user.uid,
            customerId: record.customerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmEstimates/${id}`);
      }
    }

    setEstimates((prev) =>
      existingId ? prev.map((e) => (e.id === id ? record : e)) : [record, ...prev],
    );
    onLog?.(`Estimate ${record.number} saved`, 'Plateforme');
    return record;
  };

  const deleteEstimate = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmEstimates', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmEstimates/${id}`);
      }
    }
    setEstimates((prev) => prev.filter((e) => e.id !== id));
  };

  // ── INVOICES ─────────────────────────────────────────────────────────────
  const saveInvoice = async (
    input: Omit<CrmInvoice, 'id' | 'ownerId' | 'total' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmInvoice> => {
    const cleanTitle = clampText(input.title, CRM_LIMITS.title);
    if (!cleanTitle) throw new Error('Invoice title is required.');
    const id = existingId || makeDocId('inv');
    const now = new Date().toISOString();
    const total = calcDocumentTotal(input.subtotal, input.discount, input.taxRate);
    const amountPaid = Math.max(0, Math.min(total, Number(input.amountPaid) || 0));

    const record: CrmInvoice = {
      id,
      ownerId: existingId ? (invoices.find((i) => i.id === existingId)?.ownerId || ownerId) : ownerId,
      customerId: input.customerId,
      customerName: clampText(input.customerName, CRM_LIMITS.name),
      number: clampText(input.number || `INV-${Math.floor(2000 + Math.random() * 7999)}`, CRM_LIMITS.number),
      title: cleanTitle,
      lineSummary: clampText(input.lineSummary, CRM_LIMITS.lineSummary),
      subtotal: Math.max(0, Number(input.subtotal) || 0),
      discount: Math.max(0, Number(input.discount) || 0),
      taxRate: Math.max(0, Math.min(50, Number(input.taxRate) || 0)),
      total,
      amountPaid,
      status: input.status,
      dueDate: clampText(input.dueDate, 20),
      notes: clampText(input.notes, CRM_LIMITS.shortNotes),
      createdAtIso: existingId ? (invoices.find((i) => i.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          customerName: record.customerName,
          number: record.number,
          title: record.title,
          lineSummary: record.lineSummary,
          subtotal: record.subtotal,
          discount: record.discount,
          taxRate: record.taxRate,
          total: record.total,
          amountPaid: record.amountPaid,
          status: record.status,
          dueDate: record.dueDate,
          notes: record.notes,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmInvoices', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmInvoices', id), {
            ...baseFields,
            ownerId: user.uid,
            customerId: record.customerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmInvoices/${id}`);
      }
    }

    setInvoices((prev) =>
      existingId ? prev.map((i) => (i.id === id ? record : i)) : [record, ...prev],
    );
    onLog?.(`Invoice ${record.number} saved`, 'Plateforme');
    return record;
  };

  const deleteInvoice = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmInvoices', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmInvoices/${id}`);
      }
    }
    setInvoices((prev) => prev.filter((i) => i.id !== id));
  };

  // ── SETTINGS ─────────────────────────────────────────────────────────────
  const saveSettings = async (next: Omit<CrmSettings, 'ownerId' | 'updatedAtIso'>) => {
    const cleanName = clampText(next.companyName, CRM_LIMITS.name) || 'Northside Home Services';
    const record: CrmSettings = {
      ownerId,
      companyName: cleanName,
      phone: clampText(next.phone, CRM_LIMITS.phone),
      email: clampText(next.email, CRM_LIMITS.email),
      address: clampText(next.address, CRM_LIMITS.street),
      city: clampText(next.city, CRM_LIMITS.city),
      state: clampText(next.state, CRM_LIMITS.state),
      postalCode: clampText(next.postalCode, CRM_LIMITS.postalCode),
      timezone: clampText(next.timezone, 60),
      currency: next.currency,
      taxRate: Math.max(0, Math.min(50, Number(next.taxRate) || 0)),
      enabledModules: next.enabledModules.slice(0, CRM_LIMITS.maxModules),
      updatedAtIso: new Date().toISOString(),
    };

    if (user) {
      try {
        await setDoc(doc(db, 'crmSettings', user.uid), {
          ownerId: user.uid,
          companyName: record.companyName,
          phone: record.phone,
          email: record.email,
          address: record.address,
          city: record.city,
          state: record.state,
          postalCode: record.postalCode,
          timezone: record.timezone,
          currency: record.currency,
          taxRate: record.taxRate,
          enabledModules: record.enabledModules,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `crmSettings/${user.uid}`);
      }
    }
    setSettings(record);
    onLog?.('CRM settings updated', 'Plateforme');
  };

  // Explicit user-triggered seed helper (never runs automatically on mount)
  const seedDemoDataToFirestore = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const seed = buildDemoSeedData(user.uid);
      // Create customers first so parent exists() rule checks succeed on jobs/estimates/invoices
      for (const c of seed.customers.slice(0, 3)) {
        await setDoc(doc(db, 'crmCustomers', c.id), {
          ownerId: user.uid,
          name: c.name,
          phone: c.phone,
          email: c.email,
          street: c.street,
          city: c.city,
          state: c.state,
          postalCode: c.postalCode,
          ...(typeof c.lat === 'number' ? { lat: c.lat } : {}),
          ...(typeof c.lng === 'number' ? { lng: c.lng } : {}),
          status: c.status,
          source: c.source,
          tags: c.tags,
          notes: c.notes,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const t of seed.team.slice(0, 3)) {
        await setDoc(doc(db, 'crmTeam', t.id), {
          ownerId: user.uid,
          name: t.name,
          role: t.role,
          phone: t.phone,
          email: t.email,
          specialty: t.specialty,
          status: t.status,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const l of seed.leads.slice(0, 3)) {
        await setDoc(doc(db, 'crmLeads', l.id), {
          ownerId: user.uid,
          name: l.name,
          phone: l.phone,
          email: l.email,
          source: l.source,
          serviceNeeded: l.serviceNeeded,
          estimatedValue: l.estimatedValue,
          status: l.status,
          assigneeName: l.assigneeName,
          followUpDate: l.followUpDate,
          notes: l.notes,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const j of seed.jobs.slice(0, 2)) {
        await setDoc(doc(db, 'crmJobs', j.id), {
          ownerId: user.uid,
          customerId: j.customerId,
          customerName: j.customerName,
          title: j.title,
          description: j.description,
          address: j.address,
          technicianName: j.technicianName,
          scheduledDate: j.scheduledDate,
          scheduledTime: j.scheduledTime,
          durationMins: j.durationMins,
          status: j.status,
          laborCost: j.laborCost,
          materialsCost: j.materialsCost,
          notes: j.notes,
          signedBy: j.signedBy,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await loadFromFirestore();
      onLog?.('Sample US CRM records loaded into workspace', 'Plateforme');
    } catch (err) {
      setError('Could not load sample data.');
      handleFirestoreError(err, OperationType.WRITE, 'crmCustomers');
    } finally {
      setLoading(false);
    }
  };

  // ── COMMUNICATIONS ───────────────────────────────────────────────────────
  const saveComm = async (
    input: Omit<CrmCommLog, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmCommLog> => {
    const summary = clampText(input.summary, CRM_LIMITS.summary);
    if (!summary) throw new Error('Summary is required.');
    const id = existingId || makeDocId('comm');
    const now = new Date().toISOString();
    const record: CrmCommLog = {
      id,
      ownerId: existingId ? (comms.find((c) => c.id === existingId)?.ownerId || ownerId) : ownerId,
      customerId: input.customerId,
      customerName: clampText(input.customerName, CRM_LIMITS.name),
      channel: input.channel,
      direction: input.direction,
      summary,
      status: input.status,
      createdAtIso: existingId ? (comms.find((c) => c.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };
    if (user) {
      try {
        const baseFields = {
          customerName: record.customerName,
          channel: record.channel,
          direction: record.direction,
          summary: record.summary,
          status: record.status,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmComms', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmComms', id), {
            ...baseFields,
            ownerId: user.uid,
            customerId: record.customerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmComms/${id}`);
      }
    }
    setComms((prev) => (existingId ? prev.map((c) => (c.id === id ? record : c)) : [record, ...prev]));
    onLog?.(`${record.channel} logged for ${record.customerName}`, 'Plateforme');
    return record;
  };

  const deleteComm = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmComms', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmComms/${id}`);
      }
    }
    setComms((prev) => prev.filter((c) => c.id !== id));
  };

  // ── REVIEWS ──────────────────────────────────────────────────────────────
  const saveReview = async (
    input: Omit<CrmReviewRequest, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmReviewRequest> => {
    const id = existingId || makeDocId('rev');
    const now = new Date().toISOString();
    const record: CrmReviewRequest = {
      id,
      ownerId: existingId ? (reviews.find((r) => r.id === existingId)?.ownerId || ownerId) : ownerId,
      customerId: input.customerId,
      customerName: clampText(input.customerName, CRM_LIMITS.name),
      channel: input.channel,
      status: input.status,
      rating: Math.max(0, Math.min(5, Math.round(Number(input.rating) || 0))),
      notes: clampText(input.notes, 500),
      createdAtIso: existingId ? (reviews.find((r) => r.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };
    if (user) {
      try {
        const baseFields = {
          customerName: record.customerName,
          channel: record.channel,
          status: record.status,
          rating: record.rating,
          notes: record.notes,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmReviews', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmReviews', id), {
            ...baseFields,
            ownerId: user.uid,
            customerId: record.customerId,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmReviews/${id}`);
      }
    }
    setReviews((prev) => (existingId ? prev.map((r) => (r.id === id ? record : r)) : [record, ...prev]));
    onLog?.(`Review request saved for ${record.customerName}`, 'Plateforme');
    return record;
  };

  const deleteReview = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmReviews', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmReviews/${id}`);
      }
    }
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  // ── MARKETING CAMPAIGNS ──────────────────────────────────────────────────
  const saveCampaign = async (
    input: Omit<CrmCampaign, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmCampaign> => {
    const title = clampText(input.title, 120);
    if (!title) throw new Error('Campaign title is required.');
    const id = existingId || makeDocId('camp');
    const now = new Date().toISOString();
    const record: CrmCampaign = {
      id,
      ownerId: existingId ? (campaigns.find((c) => c.id === existingId)?.ownerId || ownerId) : ownerId,
      title,
      channel: input.channel,
      scheduledDate: clampText(input.scheduledDate, 20),
      status: input.status,
      caption: clampText(input.caption, CRM_LIMITS.caption),
      createdAtIso: existingId ? (campaigns.find((c) => c.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };
    if (user) {
      try {
        const baseFields = {
          title: record.title,
          channel: record.channel,
          scheduledDate: record.scheduledDate,
          status: record.status,
          caption: record.caption,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmCampaigns', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmCampaigns', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmCampaigns/${id}`);
      }
    }
    setCampaigns((prev) => (existingId ? prev.map((c) => (c.id === id ? record : c)) : [record, ...prev]));
    onLog?.(`Campaign saved: ${record.title}`, 'Plateforme');
    return record;
  };

  const deleteCampaign = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmCampaigns', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmCampaigns/${id}`);
      }
    }
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
  };

  // ── AUTOMATIONS, AI RECEPTIONIST & REVIEW LINK CONFIG ────────────────────
  const saveConfig = async (next: Omit<CrmConfig, 'ownerId' | 'updatedAtIso'>) => {
    const cleanReviewUrl = next.googleReviewUrl.trim();
    const safeUrl = /^https?:\/\//i.test(cleanReviewUrl) ? cleanReviewUrl.slice(0, 400) : '';
    const record: CrmConfig = {
      ownerId,
      automations: next.automations.map((a) => clampText(a, 40)).filter(Boolean).slice(0, 20),
      receptionistEnabled: Boolean(next.receptionistEnabled),
      receptionistGreeting: clampText(next.receptionistGreeting, 600),
      receptionistHours: clampText(next.receptionistHours, 200),
      receptionistForwardPhone: clampText(next.receptionistForwardPhone, 40),
      receptionistFaq: clampText(next.receptionistFaq, 1000),
      googleReviewUrl: safeUrl,
      updatedAtIso: new Date().toISOString(),
    };
    if (user) {
      try {
        await setDoc(doc(db, 'crmConfig', user.uid), {
          ownerId: user.uid,
          automations: record.automations,
          receptionistEnabled: record.receptionistEnabled,
          receptionistGreeting: record.receptionistGreeting,
          receptionistHours: record.receptionistHours,
          receptionistForwardPhone: record.receptionistForwardPhone,
          receptionistFaq: record.receptionistFaq,
          googleReviewUrl: record.googleReviewUrl,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `crmConfig/${user.uid}`);
      }
    }
    setConfig(record);
    onLog?.('CRM automation & receptionist config saved', 'Plateforme');
  };

  // ── VOICE AI RECEPTIONIST AGENTS ─────────────────────────────────────────
  const saveVoiceAgent = async (
    input: Omit<CrmVoiceAgent, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ): Promise<CrmVoiceAgent> => {
    const cleanName = clampText(input.name, 60);
    const cleanBusiness = clampText(input.businessName, 120);
    if (!cleanName) throw new Error('Agent name is required.');
    if (!cleanBusiness) throw new Error('Business name is required.');
    const id = existingId || makeDocId('va');
    const now = new Date().toISOString();
    const safeColor = /^#[0-9a-fA-F]{6}$/.test(input.widgetColor) ? input.widgetColor : '#16B8A6';
    const cleanFields = input.collectFields
      .filter((f): f is VoiceCollectField => (VOICE_COLLECT_FIELDS as string[]).includes(f))
      .slice(0, 8);

    const record: CrmVoiceAgent = {
      id,
      ownerId: existingId ? (voiceAgents.find((a) => a.id === existingId)?.ownerId || ownerId) : ownerId,
      name: cleanName,
      businessName: cleanBusiness,
      language: input.language,
      voiceId: clampText(input.voiceId, 40) || 'claire',
      voiceName: clampText(input.voiceName, 60) || 'Claire',
      timezone: clampText(input.timezone, 60),
      llmModel: clampText(input.llmModel, 40),
      initialMessage: clampText(input.initialMessage, 400),
      goalsMode: input.goalsMode === 'advanced' ? 'advanced' : 'basic',
      collectFields: cleanFields,
      knowledgeBase: clampText(input.knowledgeBase, 1500),
      customPrompt: clampText(input.customPrompt, 3000),
      addSummaryNote: Boolean(input.addSummaryNote),
      notifyEmail: Boolean(input.notifyEmail),
      triggerWorkflow: Boolean(input.triggerWorkflow),
      phoneNumber: clampText(input.phoneNumber, 40),
      backupEnabled: Boolean(input.backupEnabled),
      workingHoursEnabled: Boolean(input.workingHoursEnabled),
      workingHours: clampText(input.workingHours, 200),
      status: input.status === 'active' ? 'active' : 'draft',
      widgetEnabled: Boolean(input.widgetEnabled),
      widgetTitle: clampText(input.widgetTitle, 80),
      widgetGreeting: clampText(input.widgetGreeting, 200),
      widgetPosition:
        input.widgetPosition === 'top-right' || input.widgetPosition === 'bottom-left'
          ? input.widgetPosition
          : 'bottom-right',
      widgetColor: safeColor,
      widgetMode: input.widgetMode === 'voice' ? 'voice' : 'voice-chat',
      createdAtIso: existingId ? (voiceAgents.find((a) => a.id === existingId)?.createdAtIso || now) : now,
      updatedAtIso: now,
    };

    if (user) {
      try {
        const baseFields = {
          name: record.name,
          businessName: record.businessName,
          language: record.language,
          voiceId: record.voiceId,
          voiceName: record.voiceName,
          timezone: record.timezone,
          llmModel: record.llmModel,
          initialMessage: record.initialMessage,
          goalsMode: record.goalsMode,
          collectFields: record.collectFields,
          knowledgeBase: record.knowledgeBase,
          customPrompt: record.customPrompt,
          addSummaryNote: record.addSummaryNote,
          notifyEmail: record.notifyEmail,
          triggerWorkflow: record.triggerWorkflow,
          phoneNumber: record.phoneNumber,
          backupEnabled: record.backupEnabled,
          workingHoursEnabled: record.workingHoursEnabled,
          workingHours: record.workingHours,
          status: record.status,
          widgetEnabled: record.widgetEnabled,
          widgetTitle: record.widgetTitle,
          widgetGreeting: record.widgetGreeting,
          widgetPosition: record.widgetPosition,
          widgetColor: record.widgetColor,
          widgetMode: record.widgetMode,
          updatedAt: serverTimestamp(),
        };
        if (existingId) {
          await updateDoc(doc(db, 'crmVoiceAgents', id), baseFields);
        } else {
          await setDoc(doc(db, 'crmVoiceAgents', id), {
            ...baseFields,
            ownerId: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, `crmVoiceAgents/${id}`);
      }
    }

    setVoiceAgents((prev) =>
      existingId ? prev.map((a) => (a.id === id ? record : a)) : [record, ...prev],
    );
    onLog?.(`Voice AI agent ${existingId ? 'updated' : 'created'}: ${record.name}`, 'Plateforme');
    return record;
  };

  const deleteVoiceAgent = async (id: string) => {
    if (user) {
      try {
        await deleteDoc(doc(db, 'crmVoiceAgents', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `crmVoiceAgents/${id}`);
      }
    }
    setVoiceAgents((prev) => prev.filter((a) => a.id !== id));
    onLog?.('Voice AI agent deleted', 'Plateforme');
  };

  return {
    isLive,
    realtimeActive,
    loading,
    error,
    customers,
    leads,
    jobs,
    team,
    estimates,
    invoices,
    comms,
    reviews,
    campaigns,
    voiceAgents,
    settings,
    config,
    entitlements,
    reload: loadFromFirestore,
    saveCustomer,
    deleteCustomer,
    saveLead,
    deleteLead,
    saveJob,
    deleteJob,
    saveTeamMember,
    deleteTeamMember,
    saveEstimate,
    deleteEstimate,
    saveInvoice,
    deleteInvoice,
    saveComm,
    deleteComm,
    saveReview,
    deleteReview,
    saveCampaign,
    deleteCampaign,
    saveVoiceAgent,
    deleteVoiceAgent,
    saveSettings,
    saveConfig,
    seedDemoDataToFirestore,
  };
}
