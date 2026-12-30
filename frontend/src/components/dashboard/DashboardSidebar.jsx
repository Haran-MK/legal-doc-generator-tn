import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bot,
  ChevronLeft,
  ChevronRight,
  FilePlus2,
  FileText,
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Scale,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react';

const PRIMARY_NAV = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Create Document', to: '/dashboard#quick-actions', icon: FilePlus2, hashOnly: true },
  { label: 'My Documents', to: '/my-documents', icon: FolderOpen },
  { label: 'Rental Agreement', to: '/rental-form', icon: FileText },
  { label: 'NDA', to: '/nda-form', icon: ShieldCheck },
  { label: 'AI Assistance', to: '/ai-help', icon: Bot },
];

/**
 * Collapsible desktop sidebar and mobile navigation drawer for the Dashboard workspace.
 */
export default function DashboardSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onSettingsClick,
}) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onCloseMobile();
    navigate('/login');
  };

  const handleQuickCreate = (event) => {
    event.preventDefault();
    onCloseMobile();
    const target = document.getElementById('quick-actions');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderNavLink = (item) => {
    const Icon = item.icon;
    const baseClasses = `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-blue ${
      collapsed ? 'lg:justify-center lg:px-2' : ''
    }`;

    if (item.hashOnly) {
      return (
        <a
          key={item.label}
          href="#quick-actions"
          onClick={handleQuickCreate}
          title={collapsed ? item.label : undefined}
          className={`${baseClasses} text-slate-200 hover:bg-white/10 hover:text-white`}
        >
          <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className={collapsed ? 'lg:hidden' : ''}>{item.label}</span>
        </a>
      );
    }

    return (
      <NavLink
        key={item.label}
        to={item.to}
        onClick={onCloseMobile}
        title={collapsed ? item.label : undefined}
        className={({ isActive }) =>
          `${baseClasses} ${
            isActive
              ? 'bg-secondary-blue text-white shadow-sm'
              : 'text-slate-200 hover:bg-white/10 hover:text-white'
          }`
        }
      >
        <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className={collapsed ? 'lg:hidden' : ''}>{item.label}</span>
      </NavLink>
    );
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-primary-navy text-white">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 overflow-hidden rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary-blue text-white">
            <Scale className="h-5 w-5" aria-hidden="true" />
          </div>
          <span
            className={`truncate text-base font-bold tracking-tight ${
              collapsed ? 'lg:hidden' : ''
            }`}
          >
            LegalDocs TN
          </span>
        </Link>

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:inline-flex"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation drawer"
          className="rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav
        aria-label="Dashboard navigation"
        className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
      >
        {PRIMARY_NAV.map(renderNavLink)}
      </nav>

      <div className="space-y-1 border-t border-white/10 px-3 py-4">
        <button
          type="button"
          onClick={() => {
            onCloseMobile();
            onSettingsClick?.();
          }}
          title={collapsed ? 'Settings' : undefined}
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
            collapsed ? 'lg:justify-center lg:px-2' : ''
          }`}
        >
          <Settings className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className={collapsed ? 'lg:hidden' : ''}>Settings</span>
        </button>

        <button
          type="button"
          onClick={handleLogout}
          title={collapsed ? 'Logout' : undefined}
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
            collapsed ? 'lg:justify-center lg:px-2' : ''
          }`}
        >
          <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className={collapsed ? 'lg:hidden' : ''}>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed/collapsible sidebar */}
      <aside
        className={`hidden shrink-0 transition-all duration-200 lg:block ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-50 w-64 max-w-[80vw]">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
