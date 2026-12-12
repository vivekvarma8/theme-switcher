import { useEffect, useRef, useState, type RefObject } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { ThemeSwitcher } from '../theme/ThemeSwitcher';
import { useTheme } from '../../hooks/useTheme';

export interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenSidebar: () => void;
  isSidebarOpen: boolean;
  menuButtonRef?: RefObject<HTMLButtonElement>;
}

export function Header({
  searchQuery,
  onSearchChange,
  onOpenSidebar,
  isSidebarOpen,
  menuButtonRef,
}: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isMobileSearchOpen) {
      mobileSearchInputRef.current?.focus();
    }
  }, [isMobileSearchOpen]);

  const handleToggleMobileSearch = () => {
    setIsMobileSearchOpen((prev) => !prev);
  };

  return (
    <div className="topbar-shell">
      <header className="topbar">
        <div className="topbar-left">
          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu-btn"
            onClick={onOpenSidebar}
            aria-label="Open navigation menu"
            aria-expanded={isSidebarOpen}
          >
            <Menu size={20} strokeWidth={2} aria-hidden="true" />
          </button>

          <button
            type="button"
            className={`mobile-search-toggle ${
              isMobileSearchOpen || searchQuery.length > 0 ? 'is-active' : ''
            }`.trim()}
            onClick={handleToggleMobileSearch}
            aria-label={isMobileSearchOpen ? 'Hide search' : 'Open search'}
            aria-expanded={isMobileSearchOpen}
            aria-controls="mobile-search-panel"
          >
            {isMobileSearchOpen ? (
              <X size={18} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Search size={18} strokeWidth={2} aria-hidden="true" />
            )}
          </button>

          <div className="search-field search-field--desktop">
            <Search
              size={16}
              strokeWidth={2}
              className="search-icon"
              aria-hidden="true"
            />
            <label htmlFor="workspace-search" className="sr-only">
              Search tasks or projects
            </label>
            <input
              id="workspace-search"
              type="search"
              className="search-input"
              placeholder="Search tasks or projects"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
              >
                <X size={15} strokeWidth={2} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="topbar-right">
          <ThemeSwitcher
            theme={theme}
            onThemeChange={setTheme}
            variant="segmented"
            ariaLabel="Header theme switcher"
          />

          <div className="user-pill" aria-label="Developer profile">
            <span className="user-avatar" aria-hidden="true">
              VV
            </span>
            <div className="user-meta">
              <span className="user-name">G VIVEK VARMA</span>
              <span className="user-role">Frontend Development Intern</span>
            </div>
          </div>
        </div>
      </header>

      {isMobileSearchOpen && (
        <div id="mobile-search-panel" className="mobile-search-drawer">
          <div className="search-field search-field--mobile">
            <Search
              size={16}
              strokeWidth={2}
              className="search-icon"
              aria-hidden="true"
            />
            <label htmlFor="mobile-workspace-search" className="sr-only">
              Search tasks or projects
            </label>
            <input
              ref={mobileSearchInputRef}
              id="mobile-workspace-search"
              type="search"
              className="search-input"
              placeholder="Search tasks or projects"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  setIsMobileSearchOpen(false);
                }
              }}
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
              >
                <X size={15} strokeWidth={2} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
