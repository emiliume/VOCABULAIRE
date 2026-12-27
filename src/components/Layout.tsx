import { useState, type ReactNode } from 'react';
import type { PageId } from '../types';

const navigation: { id: PageId; label: string }[] = [
  { id: 'dashboard', label: 'Tableau de bord' },
  { id: 'grammar', label: 'Grammaire' },
  { id: 'vocabulary', label: 'Vocabulaire' },
  { id: 'exercises', label: 'Exercices' },
  { id: 'exam', label: 'Mode concours' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'errors', label: "Carnet d’erreurs" },
  { id: 'progress', label: 'Progression' },
  { id: 'settings', label: 'Paramètres' },
];

export function Layout({ currentPage, onNavigate, children }: {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  children: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentLabel = navigation.find((item) => item.id === currentPage)?.label ?? 'CL';

  return (
    <div className="app-layout">
      {menuOpen && <button className="sidebar-scrim" aria-label="Fermer le menu" onClick={() => setMenuOpen(false)} />}
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <span className="brand-mark">CL</span>
          <div>
            <strong>Connaissance de la Langue</strong>
            <small>Français · B2 → C2</small>
          </div>
        </div>
        <nav aria-label="Navigation principale">
          {navigation.map((item, index) => (
            <button
              key={item.id}
              className={currentPage === item.id ? 'nav-item nav-active' : 'nav-item'}
              onClick={() => {
                onNavigate(item.id);
                setMenuOpen(false);
              }}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <span className="status-dot" />
          Progression locale active
        </div>
      </aside>
      <div className="main-column">
        <header className="topbar">
          <button className="menu-toggle" aria-label="Ouvrir le menu" onClick={() => setMenuOpen(true)}>☰</button>
          <div>
            <span className="topbar-kicker">CL – Connaissance de la Langue</span>
            <strong>{currentLabel}</strong>
          </div>
          <span className="topbar-note">Enseignement du français avancé</span>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
