import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import useLabels from '../hooks/useLabels';

// Layout shared by every signed-in page: navbar, sidebar and the page content.
// Pages read `query`, `labels` and `refreshLabels` with useOutletContext().
export default function AppShell() {
  const [query, setQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { labels, refreshLabels } = useLabels();

  return (
    <div className="shell">
      <Navbar
        query={query}
        onQueryChange={setQuery}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
      />
      <Sidebar labels={labels} open={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
      {sidebarOpen && <div className="scrim" onClick={() => setSidebarOpen(false)} />}
      <main className="content">
        <Outlet context={{ query, labels, refreshLabels }} />
      </main>
    </div>
  );
}
