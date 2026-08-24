import React, { useState } from 'react';
import { Search, Filter, Trash2, Edit3, Sparkles, Clock, Calendar, CheckCircle2, User } from 'lucide-react';
import { TableRowSkeleton } from './Skeleton';
import { EmptyState } from './EmptyState';

export function BookingTable({
  bookings = [],
  loading = false,
  onDeleteBooking,
  onEditBooking,
  onOpenCreateModal
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredBookings = bookings.filter((item) => {
    const matchesSearch =
      item.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.resourceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.userEmail.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Confirmed':
        return <span className="badge badge-success">Confirmed</span>;
      case 'In-Progress':
        return <span className="badge badge-info">In-Progress</span>;
      case 'Pending':
        return <span className="badge badge-warning">Pending</span>;
      default:
        return <span className="badge badge-secondary">{status}</span>;
    }
  };

  return (
    <section className="table-section" aria-labelledby="bookings-table-heading">
      <div className="table-toolbar">
        <div>
          <h2 id="bookings-table-heading" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
            Workspace Reservations
          </h2>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
            Manage upcoming desk allocations and conference room reservations
          </p>
        </div>

        <div className="search-filter-group">
          <div className="search-input-box">
            <Search size={16} />
            <input
              type="text"
              className="form-input"
              placeholder="Search user, desk or space..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search bookings"
            />
          </div>

          <div style={{ minWidth: '130px' }}>
            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by reservation status"
            >
              <option value="ALL">All Statuses</option>
              <option value="Confirmed">Confirmed</option>
              <option value="In-Progress">In-Progress</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="table-responsive-container">
          <table className="prodesk-table">
            <thead>
              <tr>
                <th>User / Host</th>
                <th>Resource & Zone</th>
                <th>Date & Slot</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <TableRowSkeleton />
              <TableRowSkeleton />
              <TableRowSkeleton />
              <TableRowSkeleton />
            </tbody>
          </table>
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredBookings.length === 0 && (
        <EmptyState
          variant={searchQuery ? 'search' : 'default'}
          title={searchQuery ? 'No matching bookings found' : 'No reservations yet'}
          description={
            searchQuery
              ? `No bookings match your query "${searchQuery}". Try clearing filters or searching for another term.`
              : 'You have no active workspace reservations scheduled. Click below to book a desk or use AI Advisor.'
          }
          actionLabel="+ New Reservation"
          onAction={onOpenCreateModal}
        />
      )}

      {/* Desktop Table View (>= 769px) */}
      {!loading && filteredBookings.length > 0 && (
        <>
          <div className="table-responsive-container">
            <table className="prodesk-table" aria-label="Bookings List">
              <thead>
                <tr>
                  <th>User / Host</th>
                  <th>Resource & Type</th>
                  <th>Date & Time</th>
                  <th>Duration</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((b) => (
                  <tr key={b.id}>
                    <td>
                      <div className="table-user-cell">
                        <div className="user-avatar-circle">
                          {b.userName.charAt(0)}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{b.userName}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>{b.userEmail}</div>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                        <span style={{ fontWeight: 600 }}>{b.resourceName}</span>
                        {b.aiGenerated && (
                          <span className="badge badge-ai" style={{ padding: '0.15rem 0.35rem', fontSize: '0.65rem' }}>
                            <Sparkles size={10} /> AI
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>{b.resourceType}</div>
                    </td>

                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8125rem' }}>
                        <Calendar size={13} className="text-slate-400" />
                        <span>{b.date}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--text-subtle)', marginTop: '2px' }}>
                        <Clock size={12} />
                        <span>{b.timeSlot}</span>
                      </div>
                    </td>

                    <td>
                      <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>{b.duration || '2 hrs'}</span>
                    </td>

                    <td>
                      {getStatusBadge(b.status)}
                    </td>

                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem' }}>
                        <button
                          type="button"
                          onClick={() => onEditBooking(b)}
                          className="btn btn-ghost btn-sm"
                          aria-label={`Edit booking for ${b.userName}`}
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteBooking(b.id, b.resourceName)}
                          className="btn btn-ghost btn-sm"
                          style={{ color: '#f87171' }}
                          aria-label={`Cancel booking for ${b.userName}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Stack View (< 768px) */}
          <div className="mobile-cards-view" aria-label="Bookings Mobile Card List">
            {filteredBookings.map((b) => (
              <div key={b.id} className="booking-mobile-card">
                <div className="mobile-card-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div className="user-avatar-circle" style={{ width: '30px', height: '30px' }}>
                      {b.userName.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9375rem' }}>{b.userName}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-subtle)' }}>{b.userEmail}</div>
                    </div>
                  </div>
                  {getStatusBadge(b.status)}
                </div>

                <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '0.75rem', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600, fontSize: '0.875rem' }}>
                    <span>{b.resourceName}</span>
                    {b.aiGenerated && (
                      <span className="badge badge-ai" style={{ padding: '0.1rem 0.35rem', fontSize: '0.65rem' }}>AI</span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', marginTop: '2px' }}>{b.resourceType}</div>
                </div>

                <div className="mobile-card-details">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Calendar size={13} color="#94a3b8" />
                    <span>{b.date}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Clock size={13} color="#94a3b8" />
                    <span>{b.timeSlot}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <button
                    type="button"
                    onClick={() => onEditBooking(b)}
                    className="btn btn-secondary btn-sm"
                    aria-label={`Edit ${b.resourceName}`}
                  >
                    <Edit3 size={13} />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteBooking(b.id, b.resourceName)}
                    className="btn btn-danger btn-sm"
                    aria-label={`Cancel ${b.resourceName}`}
                  >
                    <Trash2 size={13} />
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default BookingTable;
