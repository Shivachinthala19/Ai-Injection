import React from 'react';
import { Menu, Sparkles, LayoutDashboard, CalendarCheck, Building2, Plus, Bell } from 'lucide-react';

export function Navbar({
  activeTab,
  onSelectTab,
  onOpenMobileMenu,
  onOpenBookingModal,
  isMobileMenuOpen
}) {
  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Brand Logo */}
        <a 
          href="#home" 
          onClick={(e) => { e.preventDefault(); onSelectTab('dashboard'); }}
          className="nav-brand"
          aria-label="ProDesk AI Home"
        >
          <div className="brand-icon-box">
            <Sparkles size={20} />
          </div>
          <span>ProDesk<span style={{ color: '#818cf8', fontWeight: 800 }}>.AI</span></span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="nav-links-desktop" aria-label="Main Navigation">
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
            aria-current={activeTab === 'dashboard' ? 'page' : undefined}
          >
            <LayoutDashboard size={16} />
            <span>Dashboard</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('bookings')}
            className={`nav-link ${activeTab === 'bookings' ? 'active' : ''}`}
            aria-current={activeTab === 'bookings' ? 'page' : undefined}
          >
            <CalendarCheck size={16} />
            <span>Bookings</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('ai-advisor')}
            className={`nav-link ${activeTab === 'ai-advisor' ? 'active' : ''}`}
            aria-current={activeTab === 'ai-advisor' ? 'page' : undefined}
          >
            <Sparkles size={16} style={{ color: '#c084fc' }} />
            <span>AI Advisor</span>
            <span className="badge badge-ai" style={{ fontSize: '0.65rem', padding: '0.15rem 0.4rem' }}>Smart</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('inventory')}
            className={`nav-link ${activeTab === 'inventory' ? 'active' : ''}`}
            aria-current={activeTab === 'inventory' ? 'page' : undefined}
          >
            <Building2 size={16} />
            <span>Workspaces</span>
          </button>
        </nav>

        {/* Desktop Actions */}
        <div className="nav-actions-desktop">
          <button
            type="button"
            className="btn btn-ghost"
            style={{ padding: '0.5rem', borderRadius: 'var(--radius-full)' }}
            aria-label="Notifications"
          >
            <Bell size={18} />
          </button>

          <button
            type="button"
            onClick={onOpenBookingModal}
            className="btn btn-primary btn-sm"
          >
            <Plus size={16} />
            <span>Book Desk</span>
          </button>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="hamburger-btn"
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
        >
          <Menu size={22} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
