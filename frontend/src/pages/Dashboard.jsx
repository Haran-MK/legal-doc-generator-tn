import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import DashboardTopbar from '../components/dashboard/DashboardTopbar';
import WelcomeSection from '../components/dashboard/WelcomeSection';
import StatsCard from '../components/dashboard/StatsCard';
import QuickActions from '../components/dashboard/QuickActions';
import RecentDocuments from '../components/dashboard/RecentDocuments';
import RecentActivity from '../components/dashboard/RecentActivity';
import {
  SAMPLE_ACTIVITIES,
  SAMPLE_DOCUMENTS,
  SAMPLE_STATS,
} from '../data/dashboardSampleData';

/**
 * Main user workspace dashboard composing sidebar, topbar, stats, quick actions,
 * demonstration documents table, and sample activity feed.
 */
export default function Dashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [settingsNotice, setSettingsNotice] = useState(false);

  const filteredDocuments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return SAMPLE_DOCUMENTS;
    return SAMPLE_DOCUMENTS.filter(
      (doc) =>
        doc.name.toLowerCase().includes(query) ||
        doc.type.toLowerCase().includes(query) ||
        doc.status.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="flex min-h-screen bg-bg-canvas text-text-primary">
      <DashboardSidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onSettingsClick={() => setSettingsNotice(true)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onSettingsClick={() => setSettingsNotice(true)}
        />

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl space-y-6">
            {settingsNotice && (
              <div
                role="status"
                className="flex items-center justify-between gap-3 rounded-lg border border-secondary-blue/30 bg-secondary-blue/10 px-4 py-3 text-sm text-primary-navy"
              >
                <div className="flex items-center gap-2.5">
                  <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Workspace settings will be available in a future phase once
                    user preferences are connected to the backend.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSettingsNotice(false)}
                  className="text-xs font-semibold underline hover:text-secondary-blue"
                >
                  Dismiss
                </button>
              </div>
            )}

            <WelcomeSection />

            <section aria-label="Workspace statistics">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-base font-semibold text-text-primary">
                  Overview
                </h2>
                <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-[11px] font-medium text-text-secondary">
                  Sample Statistics
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {SAMPLE_STATS.map((stat) => (
                  <StatsCard
                    key={stat.id}
                    label={stat.label}
                    value={stat.value}
                    helper={stat.helper}
                    icon={stat.icon}
                    tone={stat.tone}
                  />
                ))}
              </div>
            </section>

            <QuickActions />

            <div className="grid gap-6 xl:grid-cols-3">
              <div className="min-w-0 xl:col-span-2">
                <RecentDocuments
                  documents={filteredDocuments}
                  searchQuery={searchQuery}
                />
              </div>
              <div className="min-w-0">
                <RecentActivity activities={SAMPLE_ACTIVITIES} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
