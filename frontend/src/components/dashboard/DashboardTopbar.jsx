import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  FolderOpen,
  LogOut,
  Menu,
  Search,
  Settings,
  User,
} from 'lucide-react';

/**
 * Dashboard top bar with breadcrumb, demonstration-record search, notification icon, and profile dropdown.
 */
export default function DashboardTopbar({
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  onSettingsClick,
}) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-surface">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex items-center justify-center rounded-lg p-2 text-text-secondary hover:bg-slate-100 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-blue lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <nav aria-label="Breadcrumb" className="hidden sm:block">
            <ol className="flex items-center gap-2 text-sm">
              <li className="text-text-secondary">Workspace</li>
              <li className="text-slate-300" aria-hidden="true">
                /
              </li>
              <li className="font-semibold text-text-primary">Dashboard</li>
            </ol>
          </nav>
          <span className="text-sm font-semibold text-text-primary sm:hidden">
            Dashboard
          </span>
        </div>

        <div className="flex flex-1 items-center justify-end gap-3 sm:gap-4" ref={dropdownRef}>
          <div className="relative w-full max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-text-secondary"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search sample documents..."
              aria-label="Search sample documents"
              className="w-full rounded-lg border border-slate-300 bg-bg-canvas py-2 pr-3 pl-9 text-sm text-text-primary placeholder:text-slate-400 transition-colors focus:border-secondary-blue focus:bg-surface focus:outline-none focus:ring-2 focus:ring-secondary-blue/20"
            />
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              aria-label="Notifications"
              aria-expanded={notifOpen}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-surface text-text-secondary transition-colors hover:bg-slate-50 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-blue"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 bg-surface p-4 shadow-lg">
                <p className="text-sm font-semibold text-text-primary">
                  Notifications
                </p>
                <p className="mt-1 text-xs text-text-secondary">
                  Real-time notifications will appear here once backend
                  integration is connected.
                </p>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              aria-expanded={profileOpen}
              aria-label="User profile menu"
              className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-surface py-1.5 pr-2.5 pl-1.5 text-left transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-blue"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary-navy text-white">
                <User className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="hidden leading-tight md:block">
                <span className="block text-xs font-semibold text-text-primary">
                  Demo Workspace
                </span>
                <span className="block text-[11px] text-text-secondary">
                  Preview Mode
                </span>
              </div>
              <ChevronDown
                className="h-4 w-4 text-text-secondary"
                aria-hidden="true"
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-xl border border-slate-200 bg-surface py-1.5 shadow-lg">
                <div className="border-b border-slate-100 px-3.5 py-2">
                  <p className="text-xs font-semibold text-text-primary">
                    Demo Workspace
                  </p>
                  <p className="text-[11px] text-text-secondary">
                    Auth not connected
                  </p>
                </div>
                <Link
                  to="/my-documents"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-text-primary hover:bg-slate-50"
                >
                  <FolderOpen className="h-4 w-4 text-text-secondary" />
                  <span>My Documents</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onSettingsClick?.();
                  }}
                  className="flex w-full items-center gap-2.5 px-3.5 py-2 text-sm text-text-primary hover:bg-slate-50"
                >
                  <Settings className="h-4 w-4 text-text-secondary" />
                  <span>Settings</span>
                </button>
                <div className="my-1 border-t border-slate-100" />
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate('/login');
                  }}
                  className="flex w-full items-center gap-2.5 px-3.5 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
