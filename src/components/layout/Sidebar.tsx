import type { RefObject } from 'react';
import { FolderKanban, LayoutDashboard, Palette, X } from 'lucide-react';
import creareMindLogo from '../../assets/creare-mind-logo.png';

export type NavPageId = 'dashboard' | 'appearance' | 'demo';

export interface SidebarProps {
  activePage: NavPageId;
  onNavigate: (page: NavPageId) => void;
  isOpen: boolean;
  onClose: () => void;
  closeButtonRef?: RefObject<HTMLButtonElement>;
}

interface NavItemConfig {
  id: NavPageId;
  label: string;
  icon: typeof LayoutDashboard;
}

const NAV_ITEMS: NavItemConfig[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'demo', label: 'Component Demo', icon: FolderKanban },
];

export function Sidebar({
  activePage,
  onNavigate,
  isOpen,
  onClose,
  closeButtonRef,
}: SidebarProps) {
  const handleNavClick = (page: NavPageId) => {
    onNavigate(page);
    onClose();
  };

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'is-open' : ''}`.trim()}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`sidebar ${isOpen ? 'is-open' : ''}`.trim()}
        aria-label="Primary navigation"
      >
        <div className="sidebar-header">
          <div className="brand">
            <span className="brand-logo-wrap">
              <img
                src={creareMindLogo}
                alt="Creare Mind logo"
                className="brand-logo-img"
              />
            </span>
            <div className="brand-text">
              <span className="brand-name">Creare Mind</span>
              <span className="brand-subtitle">Theme Switcher</span>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <p className="sidebar-section-label">Workspace</p>
        <nav className="sidebar-nav" aria-label="Workspace pages">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'is-active' : ''}`.trim()}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={18} strokeWidth={2} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <p className="sidebar-footer-title">Assessment FE-020</p>
          <p className="sidebar-footer-meta">Simulated Prototype</p>
        </div>
      </aside>
    </>
  );
}
