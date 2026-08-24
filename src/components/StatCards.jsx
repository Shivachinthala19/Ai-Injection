import React from 'react';
import { CalendarCheck2, Users, Sparkles, Building } from 'lucide-react';
import { StatSkeleton } from './Skeleton';

export function StatCards({ bookings = [], loading = false }) {
  if (loading) {
    return (
      <div className="stats-grid" aria-label="Loading statistics">
        <StatSkeleton />
        <StatSkeleton />
        <StatSkeleton />
        <StatSkeleton />
      </div>
    );
  }

  const totalBookings = bookings.length;
  const activeNow = bookings.filter(b => b.status === 'Confirmed' || b.status === 'In-Progress').length;
  const aiOptimized = bookings.filter(b => b.aiGenerated).length;
  const desksOccupied = bookings.filter(b => b.resourceType === 'Desk').length;

  const stats = [
    {
      label: 'Active Reservations',
      value: activeNow,
      subtext: `${totalBookings} total today`,
      icon: CalendarCheck2,
      color: '#6366f1',
      bg: 'rgba(99, 102, 241, 0.15)'
    },
    {
      label: 'AI-Optimized Bookings',
      value: aiOptimized,
      subtext: `${Math.round((aiOptimized / (totalBookings || 1)) * 100)}% match rate`,
      icon: Sparkles,
      color: '#c084fc',
      bg: 'rgba(192, 132, 252, 0.15)'
    },
    {
      label: 'Desks Allocated',
      value: desksOccupied,
      subtext: '88% floor capacity',
      icon: Users,
      color: '#38bdf8',
      bg: 'rgba(56, 189, 248, 0.15)'
    },
    {
      label: 'Available Suites',
      value: '14 / 18',
      subtext: 'Across 4 floors',
      icon: Building,
      color: '#34d399',
      bg: 'rgba(52, 211, 153, 0.15)'
    }
  ];

  return (
    <div className="stats-grid" aria-label="Workspace metrics summary">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div key={idx} className="stat-card">
            <div className="stat-icon-wrapper" style={{ backgroundColor: stat.bg, color: stat.color }}>
              <Icon size={24} />
            </div>
            <div className="stat-info">
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value">{stat.value}</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', marginTop: '2px' }}>
                {stat.subtext}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StatCards;
