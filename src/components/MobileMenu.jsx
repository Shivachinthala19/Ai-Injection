import React, { useEffect, useRef } from 'react';
import { LayoutDashboard, CalendarCheck, Sparkles, Building2, User, LogOut, X } from 'lucide-react';

export function MobileMenu({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
  onOpenBookingModal
}) {
  const drawerRef = useRef(null);

  // Handle ESC key press and body scroll locking
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'bookings', label: 'All Bookings', icon: CalendarCheck },
    { id: 'ai-advisor', label: 'AI Workspace Advisor', icon: Sparkles, badge: 'AI' },
    { id: 'inventory', label: 'Spaces & Desks', icon: Building2 },
    { id: 'profile', label: 'My Profile', icon: User }
  ];

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        className={`mobile-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out Drawer */}
      <div 
        ref={drawerRef}
        className={`mobile-drawer ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
      >
        <div className="mobile-drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <div className="brand-icon-box" style={{ width: '32px', height: '32px' }}>
              <Sparkles size={18} />
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.125rem' }}>ProDesk AI</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="btn btn-ghost"
            style={{ padding: '0.4rem' }}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav aria-label="Mobile Navigation Links">
          <ul className="mobile-nav-links">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTab(item.id);
                      onClose();
                    }}
                    className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon size={18} />
                    <span style={{ flex: 1 }}>{item.label}</span>
                    {item.badge && <span className="badge badge-ai">{item.badge}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mobile-drawer-footer">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenBookingModal();
            }}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            + Quick Book Desk
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              // Simulated clean logout action
            }}
            className="btn btn-ghost"
            style={{ width: '100%', justifyContent: 'flex-start', color: '#f87171' }}
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </>
  );
}

export default MobileMenu;
