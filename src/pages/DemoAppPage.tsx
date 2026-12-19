import { useState } from 'react';
import {
  LayoutDashboard,
  MapPin,
  FileCheck2,
  MessageSquare,
  Users,
  Plug,
  ArrowLeft,
  Shield,
  Store,
  Moon,
  Sun,
} from 'lucide-react';
import type { Lang, RouteState } from '../types/site';
import { BrandLogo } from '../components/BrandLogo';
import { GeoGridMockup, AuditScoreMockup, AiVisibilityMockup } from '../components/InteractiveMockups';
import { UI_COPY, t } from '../data/translations';

interface DemoAppPageProps {
  lang: Lang;
  initialView?: 'client' | 'admin';
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onNavigate: (r: RouteState) => void;
  onLangChange: (l: Lang) => void;
}

type AppSection = 'overview' | 'rankings' | 'audit' | 'reviews' | 'crm' | 'integrations';

export function DemoAppPage({
  lang,
  initialView = 'client',
  darkMode,
  onToggleDarkMode,
  onNavigate,
  onLangChange,
}: DemoAppPageProps) {
  const [roleView, setRoleView] = useState<'client' | 'admin'>(initialView);
  const [section, setSection] = useState<AppSection>('overview');

  const navItems: Array<{ id: AppSection; icon: typeof LayoutDashboard; label: { en: string; fr: string; es: string } }> = [
    { id: 'overview', icon: LayoutDashboard, label: { en: 'Overview', fr: 'Vue globale', es: 'Resumen' } },
    { id: 'rankings', icon: MapPin, label: { en: 'Map Grid', fr: 'Classement Maps', es: 'Mapa Ranking' } },
    { id: 'audit', icon: FileCheck2, label: { en: '116-Factor Audit', fr: 'Audit SEO', es: 'Auditoría' } },
    { id: 'reviews', icon: MessageSquare, label: { en: 'Reviews & AI', fr: 'Avis & IA', es: 'Reseñas e IA' } },
    { id: 'crm', icon: Users, label: { en: 'CRM Pipeline', fr: 'CRM', es: 'CRM' } },
    { id: 'integrations', icon: Plug, label: { en: 'API Connectors', fr: 'Intégrations API', es: 'Integraciones' } },
  ];

  const integrations = [
    { name: 'Google Business Profile API', scope: 'Posts, Reviews, Profile Sync' },
    { name: 'Google Maps Platform', scope: 'Live Geo-Grid Scanning' },
    { name: 'Google Search Console API', scope: 'Organic Indexing & Queries' },
    { name: 'OpenAI / Google Gemini API', scope: 'AI Visibility & Reply Drafting' },
    { name: 'Telephony & WhatsApp Gateway', scope: 'Voice AI & Missed-Call SMS' },
    { name: 'Stripe / WooCommerce Billing', scope: 'Subscriptions & Invoices' },
  ];

  const adminClients = [
    { name: 'Atelier Nord Barbier', city: 'Lyon', score: '72/100', reviews: '128', plan: 'Professional' },
    { name: 'Salon Lumière', city: 'Paris', score: '84/100', reviews: '214', plan: 'Agency' },
    { name: 'Clínica Norte Dental', city: 'Madrid', score: '68/100', reviews: '89', plan: 'Starter' },
    { name: 'Northside Grooming', city: 'London', score: '79/100', reviews: '162', plan: 'Professional' },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#202B3C] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-[#0B1426] text-slate-300 flex flex-col shrink-0">
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <BrandLogo variant="light" />
        </div>

        <div className="p-4 border-b border-white/10">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-white/5 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setRoleView('client')}
              className={`inline-flex items-center justify-center gap-1 rounded-md py-1.5 transition-colors ${
                roleView === 'client' ? 'bg-[#16B8A6] text-[#0B1426]' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Store className="h-3.5 w-3.5" />
              <span>Client</span>
            </button>
            <button
              type="button"
              onClick={() => setRoleView('admin')}
              className={`inline-flex items-center justify-center gap-1 rounded-md py-1.5 transition-colors ${
                roleView === 'admin' ? 'bg-[#16B8A6] text-[#0B1426]' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              <span>Admin</span>
            </button>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`w-full flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  section === item.id
                    ? 'bg-white/10 text-white'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 text-[#16B8A6] shrink-0" />
                <span>{item.label[lang]}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 text-xs">
              {(['en', 'fr', 'es'] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLangChange(code)}
                  className={`px-2 py-1 rounded uppercase font-semibold ${
                    lang === code ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-pressed={darkMode}
              aria-label={darkMode ? t(UI_COPY.nav.lightMode, lang) : t(UI_COPY.nav.darkMode, lang)}
              title={darkMode ? t(UI_COPY.nav.lightMode, lang) : t(UI_COPY.nav.darkMode, lang)}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 transition-colors ${
                darkMode ? 'bg-white/10 text-[#F4B942]' : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate({ page: 'home' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'fr' ? 'Retour au site vitrine' : lang === 'es' ? 'Volver al sitio web' : 'Back to Marketing Site'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <header className="bg-white border-b border-[#E5EAF1] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#64748B]">
              {lang === 'fr' ? 'Aperçu applicatif · Données de démonstration' : lang === 'es' ? 'Vista previa de app · Datos demo' : 'Application Preview · Demonstration Data Only'}
            </p>
            <h1 className="font-display text-lg font-bold text-[#14213D]">
              {roleView === 'admin'
                ? lang === 'fr' ? 'Console Administrateur (Aperçu)' : lang === 'es' ? 'Consola Administrador (Demo)' : 'Admin Operations Console (Preview)'
                : lang === 'fr' ? 'Espace Client — Atelier Nord Barbier' : lang === 'es' ? 'Panel Cliente — Barbería Norte' : 'Client Workspace — Atelier North Barber'}
            </h1>
          </div>
          <span className="text-xs font-semibold text-[#0E7A6E] bg-[#F0FDFA] border border-[#16B8A6]/30 px-3 py-1.5 rounded-lg">
            {roleView === 'admin' ? 'Admin Preview' : 'Client Preview'}
          </span>
        </header>

        <div className="p-6 max-w-6xl space-y-6">
          {section === 'overview' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5">
                  <p className="text-xs text-[#64748B]">{roleView === 'admin' ? 'Demo Client Accounts' : 'Average Maps Rank'}</p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#14213D]">
                    {roleView === 'admin' ? '4' : '#5.9'}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5">
                  <p className="text-xs text-[#64748B]">Audit Score (116)</p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#0E7A6E]">72/100</p>
                </div>
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5">
                  <p className="text-xs text-[#64748B]">AI Mention Rate</p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#14213D]">3 / 4</p>
                </div>
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5">
                  <p className="text-xs text-[#64748B]">5-Star Reviews (demo)</p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#14213D]">128</p>
                </div>
              </div>

              {roleView === 'admin' ? (
                <div className="rounded-2xl border border-[#E5EAF1] bg-white overflow-x-auto">
                  <table className="w-full text-left text-sm min-w-[560px]">
                    <thead className="border-b border-[#E5EAF1] bg-[#F7F9FC] text-xs font-semibold text-[#14213D]">
                      <tr>
                        <th className="py-3 px-5">Business</th>
                        <th className="py-3 px-4">City</th>
                        <th className="py-3 px-4">SEO Score</th>
                        <th className="py-3 px-4">Reviews</th>
                        <th className="py-3 px-4">Plan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5EAF1] text-xs sm:text-sm tabular-nums">
                      {adminClients.map((c) => (
                        <tr key={c.name} className="hover:bg-[#F7F9FC]">
                          <td className="py-3 px-5 font-semibold text-[#14213D]">{c.name}</td>
                          <td className="py-3 px-4 text-[#64748B]">{c.city}</td>
                          <td className="py-3 px-4 font-mono-data text-[#0E7A6E] font-semibold">{c.score}</td>
                          <td className="py-3 px-4">{c.reviews}</td>
                          <td className="py-3 px-4">{c.plan}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <GeoGridMockup lang={lang} />
              )}
            </>
          )}

          {section === 'rankings' && <GeoGridMockup lang={lang} />}
          {section === 'audit' && <AuditScoreMockup lang={lang} />}
          {section === 'reviews' && <AiVisibilityMockup lang={lang} />}

          {section === 'crm' && (
            <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#14213D]">
                {lang === 'fr' ? 'Derniers contacts CRM (démo)' : lang === 'es' ? 'Últimos contactos CRM (demo)' : 'Recent CRM Contacts (demo)'}
              </h2>
              <div className="mt-4 divide-y divide-[#E5EAF1] text-sm">
                {[
                  { name: 'Camille Laurent', source: 'Google Maps', status: 'New Lead' },
                  { name: 'Marc Bernard', source: 'Missed-Call SMS', status: 'Contacted' },
                  { name: 'Sofia Navarro', source: 'QR Stand', status: 'Booked' },
                ].map((lead) => (
                  <div key={lead.name} className="py-3 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-[#14213D]">{lead.name}</p>
                      <p className="text-xs text-[#64748B]">{lead.source}</p>
                    </div>
                    <span className="text-xs font-semibold text-[#0E7A6E]">{lead.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === 'integrations' && (
            <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6">
              <h2 className="font-display text-lg font-bold text-[#14213D]">
                {lang === 'fr' ? 'Architecture d’intégrations API' : lang === 'es' ? 'Arquitectura de integraciones API' : 'API Integration Readiness'}
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                {lang === 'fr'
                  ? 'Aucune clé API privée n’est exposée côté client. Connectez chaque fournisseur côté serveur avant la mise en production.'
                  : lang === 'es'
                  ? 'Ninguna clave privada se expone en el navegador. Conecta cada proveedor en el servidor.'
                  : 'All API credentials remain strictly server-side. Connect authorized keys before enabling live data sync.'}
              </p>
              <div className="mt-5 divide-y divide-[#E5EAF1]">
                {integrations.map((intg) => (
                  <div key={intg.name} className="py-3.5 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <div>
                      <p className="font-semibold text-[#14213D]">{intg.name}</p>
                      <p className="text-xs text-[#64748B]">{intg.scope}</p>
                    </div>
                    <span className="text-xs font-medium text-[#64748B]">
                      {lang === 'fr' ? 'Non connecté · Clé API requise' : lang === 'es' ? 'No conectado · Requiere clave' : 'Not Connected · Key Required'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
