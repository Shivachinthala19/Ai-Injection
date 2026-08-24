import React from 'react';
import { CalendarX2, Sparkles, FolderSearch, Plus } from 'lucide-react';

export function EmptyState({
  title = 'No records found',
  description = 'There are no active items matching your current view or filter criteria.',
  actionLabel = 'Create New',
  onAction,
  icon: CustomIcon,
  variant = 'default',
  className = ''
}) {
  const renderIcon = () => {
    if (CustomIcon) return <CustomIcon size={44} className="text-indigo-400" />;
    if (variant === 'ai') return <Sparkles size={44} className="text-purple-400" />;
    if (variant === 'search') return <FolderSearch size={44} className="text-blue-400" />;
    return <CalendarX2 size={44} className="text-indigo-400" />;
  };

  return (
    <div 
      className={`empty-state-card ${className}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem 1.5rem',
        textAlign: 'center',
        background: 'rgba(15, 23, 42, 0.4)',
        border: '1px dashed var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        margin: '1rem 0'
      }}
      role="status"
    >
      <div 
        style={{
          width: '72px',
          height: '72px',
          borderRadius: 'var(--radius-full)',
          background: variant === 'ai' ? 'rgba(139, 92, 246, 0.12)' : 'rgba(99, 102, 241, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.25rem',
          border: variant === 'ai' ? '1px solid rgba(139, 92, 246, 0.3)' : '1px solid rgba(99, 102, 241, 0.2)'
        }}
      >
        {renderIcon()}
      </div>

      <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
        {title}
      </h3>
      
      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', maxWidth: '420px', marginBottom: onAction && actionLabel ? '1.5rem' : '0', lineHeight: 1.6 }}>
        {description}
      </p>

      {onAction && actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className={variant === 'ai' ? 'btn btn-ai' : 'btn btn-primary'}
          aria-label={actionLabel}
        >
          <Plus size={16} />
          <span>{actionLabel}</span>
        </button>
      )}
    </div>
  );
}

export default EmptyState;
