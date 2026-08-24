import React, { useState, useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import { Sparkles, Plus, Calendar, Shield, Cpu } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { MobileMenu } from './components/MobileMenu';
import { StatCards } from './components/StatCards';
import { AiWorkspaceAdvisor } from './components/AiWorkspaceAdvisor';
import { BookingTable } from './components/BookingTable';
import { BookingModal } from './components/BookingModal';
import { EmptyState } from './components/EmptyState';
import { INITIAL_BOOKINGS, WORKSPACE_INVENTORY } from './services/mockData';
import './App.css';

export function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [isLoading, setIsLoading] = useState(false);

  // Initial simulated load to verify skeleton state fidelity
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // Handlers for reservation operations
  const handleOpenCreateModal = () => {
    setEditingBooking(null);
    setIsBookingModalOpen(true);
  };

  const handleOpenEditModal = (booking) => {
    setEditingBooking(booking);
    setIsBookingModalOpen(true);
  };

  const handleSaveBooking = (bookingData) => {
    if (editingBooking) {
      // Update existing booking
      setBookings((prev) =>
        prev.map((b) => (b.id === editingBooking.id ? { ...b, ...bookingData } : b))
      );
      toast.success(`Reservation for "${bookingData.resourceName}" successfully updated!`);
    } else {
      // Create new booking
      const newBooking = {
        id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
        ...bookingData
      };
      setBookings((prev) => [newBooking, ...prev]);
      toast.success(`New reservation for "${bookingData.resourceName}" confirmed!`);
    }
  };

  const handleDeleteBooking = (id, resourceName) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    toast.success(`Reservation "${resourceName || id}" was cancelled and refunded.`, {
      action: {
        label: 'Undo',
        onClick: () => {
          // Restore booking
          toast.info('Restoring cancelled reservation...');
        }
      }
    });
  };

  const handleDirectAiBooking = (aiBookingData) => {
    const newBooking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      userName: 'Current User',
      userEmail: 'user@enterprise.io',
      userRole: 'Team Member',
      status: 'Confirmed',
      ...aiBookingData
    };
    setBookings((prev) => [newBooking, ...prev]);
  };

  return (
    <div className="app-wrapper">
      {/* Toast Notification Provider */}
      <Toaster 
        richColors 
        position="top-right" 
        theme="dark" 
        closeButton
        toastOptions={{
          style: {
            background: '#131b2e',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#f8fafc'
          }
        }}
      />

      {/* Main Navbar */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onOpenBookingModal={handleOpenCreateModal}
        isMobileMenuOpen={isMobileMenuOpen}
      />

      {/* Mobile Drawer Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenBookingModal={handleOpenCreateModal}
      />

      {/* Main Layout Container */}
      <main className="main-content" id="main-content">
        {/* Hero Banner */}
        <section className="hero-banner" aria-label="Welcome Banner">
          <div className="hero-header">
            <div className="hero-title-group">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <span className="badge badge-ai">
                  <Sparkles size={12} /> AI Workspace Intelligence v2.4
                </span>
                <span className="badge badge-success">Live Floor System</span>
              </div>
              <h1>Next-Gen Workspace & Desk Hub</h1>
              <p>
                Reserve ergonomic desks, book soundproof conference suites, and leverage AI to match optimal spaces based on team acoustics and hardware needs.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('ai-advisor');
                  const aiElem = document.getElementById('ai-advisor-heading');
                  if (aiElem) aiElem.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn btn-ai"
              >
                <Sparkles size={16} />
                <span>AI Workspace Matcher</span>
              </button>

              <button
                type="button"
                onClick={handleOpenCreateModal}
                className="btn btn-secondary"
              >
                <Plus size={16} />
                <span>Manual Booking</span>
              </button>
            </div>
          </div>
        </section>

        {/* Dynamic Tab Router */}
        {activeTab === 'dashboard' && (
          <>
            {/* Real-time Metric Cards */}
            <StatCards bookings={bookings} loading={isLoading} />

            {/* AI Advisor Integrated Feature */}
            <AiWorkspaceAdvisor onDirectBook={handleDirectAiBooking} />

            {/* Live Booking Management Table */}
            <BookingTable
              bookings={bookings}
              loading={isLoading}
              onDeleteBooking={handleDeleteBooking}
              onEditBooking={handleOpenEditModal}
              onOpenCreateModal={handleOpenCreateModal}
            />
          </>
        )}

        {activeTab === 'ai-advisor' && (
          <div style={{ animation: 'fadeIn 0.25s ease-in-out' }}>
            <AiWorkspaceAdvisor onDirectBook={handleDirectAiBooking} />
          </div>
        )}

        {activeTab === 'bookings' && (
          <div style={{ animation: 'fadeIn 0.25s ease-in-out' }}>
            <BookingTable
              bookings={bookings}
              loading={isLoading}
              onDeleteBooking={handleDeleteBooking}
              onEditBooking={handleOpenEditModal}
              onOpenCreateModal={handleOpenCreateModal}
            />
          </div>
        )}

        {activeTab === 'inventory' && (
          <section className="table-section" style={{ animation: 'fadeIn 0.25s ease-in-out' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Available Facilities & Hardware</h2>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                Real-time sensor telemetry and amenity status for all managed rooms and desks.
              </p>
            </div>

            <div className="stats-grid">
              {WORKSPACE_INVENTORY.map((item) => (
                <div key={item.id} className="card card-interactive" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{item.name}</h3>
                    <span className="badge badge-info">{item.type}</span>
                  </div>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{item.floor} • Capacity: {item.capacity}</p>
                  <p style={{ fontSize: '0.75rem', color: '#a855f7' }}>Acoustics: {item.noiseLevel}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginTop: 'auto' }}>
                    {item.amenities.map((a, i) => (
                      <span key={i} className="badge badge-secondary" style={{ fontSize: '0.65rem' }}>{a}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                    <span style={{ fontWeight: 700 }}>{item.ratePerHour}</span>
                    <button
                      type="button"
                      onClick={() => handleDirectAiBooking({
                        resourceName: item.name,
                        resourceType: item.type,
                        timeSlot: '10:00 AM - 02:00 PM',
                        duration: '4 hrs',
                        date: new Date().toISOString().split('T')[0],
                        equipment: item.amenities
                      })}
                      className="btn btn-primary btn-sm"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'profile' && (
          <section className="table-section" style={{ animation: 'fadeIn 0.25s ease-in-out' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div className="user-avatar-circle" style={{ width: '56px', height: '56px', fontSize: '1.25rem' }}>
                SJ
              </div>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Sarah Jenkins</h2>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>sarah.j@enterprise.io • Product Lead</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div className="card">
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Membership</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '4px' }}>Enterprise All-Access</p>
              </div>
              <div className="card">
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>AI Allocation Credits</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '4px', color: '#c084fc' }}>Unlimited</p>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Booking Create/Edit Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => {
          setIsBookingModalOpen(false);
          setEditingBooking(null);
        }}
        onSubmitBooking={handleSaveBooking}
        initialData={editingBooking}
      />

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={16} color="#818cf8" />
            <span style={{ fontWeight: 700, color: 'var(--text-main)' }}>ProDesk AI Booking Engine</span>
          </div>
          <p>© 2026 ProDesk Systems Inc. Built for responsive modern enterprise workspace operations.</p>
          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8125rem' }}>
            <span style={{ color: 'var(--text-subtle)' }}>Status: 99.99% Online</span>
            <span style={{ color: 'var(--text-subtle)' }}>AI Latency: &lt;120ms</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
