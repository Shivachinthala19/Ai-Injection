import React from 'react';
import { Loader2 } from 'lucide-react';

export function Loader({ 
  size = 20, 
  text = 'Loading...', 
  inline = false, 
  variant = 'primary',
  className = '' 
}) {
  const colorClass = variant === 'ai' 
    ? 'text-purple-400' 
    : variant === 'white' 
    ? 'text-white' 
    : 'text-indigo-500';

  if (inline) {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`} role="status" aria-live="polite">
        <Loader2 size={size} className={`animate-spin ${colorClass}`} />
        {text && <span className="text-sm font-medium">{text}</span>}
      </span>
    );
  }

  return (
    <div 
      className={`flex flex-col items-center justify-center p-8 gap-3 text-center ${className}`}
      role="status"
      aria-live="polite"
    >
      <Loader2 size={size || 36} className={`animate-spin ${colorClass}`} />
      {text && <p className="text-sm font-medium text-slate-300">{text}</p>}
      <span className="sr-only">Loading content, please wait...</span>
    </div>
  );
}

export default Loader;
