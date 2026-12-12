import { useState } from 'react';
import { AppLayout } from './components/layout/AppLayout';
import type { NavPageId } from './components/layout/Sidebar';
import { ThemeProvider } from './context/ThemeProvider';
import { Appearance } from './pages/Appearance';
import { ComponentDemo } from './pages/ComponentDemo';
import { Dashboard } from './pages/Dashboard';

export function AppContent() {
  const [activePage, setActivePage] = useState<NavPageId>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <AppLayout
      activePage={activePage}
      onNavigate={setActivePage}
      searchQuery={searchQuery}
      onSearchChange={(value) => {
        setSearchQuery(value);
        if (activePage !== 'dashboard' && value.trim().length > 0) {
          setActivePage('dashboard');
        }
      }}
    >
      {activePage === 'dashboard' && (
        <Dashboard
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onNavigate={setActivePage}
        />
      )}
      {activePage === 'appearance' && <Appearance />}
      {activePage === 'demo' && <ComponentDemo />}
    </AppLayout>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
