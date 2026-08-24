import React from 'react';

export function Skeleton({ width = '100%', height = '20px', borderRadius = '6px', className = '' }) {
  return (
    <div
      className={`skeleton-shimmer ${className}`}
      style={{
        width,
        height,
        borderRadius
      }}
      aria-hidden="true"
    />
  );
}

export function StatSkeleton() {
  return (
    <div className="stat-card" style={{ opacity: 0.8 }}>
      <Skeleton width="48px" height="48px" borderRadius="10px" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
        <Skeleton width="60%" height="14px" />
        <Skeleton width="40%" height="24px" />
      </div>
    </div>
  );
}

export function TableRowSkeleton() {
  return (
    <tr>
      <td style={{ padding: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Skeleton width="34px" height="34px" borderRadius="9999px" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '120px' }}>
            <Skeleton width="100%" height="14px" />
            <Skeleton width="60%" height="10px" />
          </div>
        </div>
      </td>
      <td><Skeleton width="140px" height="14px" /></td>
      <td><Skeleton width="90px" height="14px" /></td>
      <td><Skeleton width="110px" height="14px" /></td>
      <td><Skeleton width="75px" height="22px" borderRadius="9999px" /></td>
      <td><Skeleton width="60px" height="28px" borderRadius="6px" /></td>
    </tr>
  );
}

export function AiCardSkeleton() {
  return (
    <div className="ai-suggestion-card" style={{ opacity: 0.75 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Skeleton width="65%" height="18px" />
        <Skeleton width="50px" height="20px" borderRadius="9999px" />
      </div>
      <Skeleton width="40%" height="12px" />
      <Skeleton width="100%" height="36px" borderRadius="8px" />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
        <Skeleton width="70px" height="16px" />
        <Skeleton width="90px" height="32px" borderRadius="6px" />
      </div>
    </div>
  );
}

export default Skeleton;
