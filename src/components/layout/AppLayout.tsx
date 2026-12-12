import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CircleAlert } from 'lucide-react';
import { Header } from './Header';
import { Sidebar, type NavPageId } from './Sidebar';
import { useTheme } from '../../hooks/useTheme';

export interface AppLayoutProps {
  activePage: NavPageId;
  onNavigate: (page: NavPageId) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  children: ReactNode;
}

export function AppLayout({
  activePage,
  onNavigate,
  searchQuery,
  onSearchChange,
  children,
}: AppLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { persistence } = useTheme();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isSidebarOpen) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setIsSidebarOpen(false);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
    return undefined;
  }, [isSidebarOpen]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        closeButtonRef={closeButtonRef}
      />

      <div className="main-wrapper">
        <Header
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          onOpenSidebar={() => setIsSidebarOpen(true)}
          isSidebarOpen={isSidebarOpen}
          menuButtonRef={menuButtonRef}
        />

        {persistence.message && (
          <div className="storage-banner" role="status" aria-live="polite">
            <CircleAlert size={18} strokeWidth={2} aria-hidden="true" />
            <span>{persistence.message}</span>
          </div>
        )}

        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
      </div>
    </div>
  );
}
