import React, { useState } from 'react';
import { Sparkles, Brain, Check, RefreshCw, AlertCircle, Zap, ShieldCheck } from 'lucide-react';
import { useAiSuggest } from '../hooks/useAiSuggest';
import { Loader } from './Loader';
import { AiCardSkeleton } from './Skeleton';
import { EmptyState } from './EmptyState';
import { toast } from 'sonner';

export function AiWorkspaceAdvisor({ onDirectBook }) {
  const [purpose, setPurpose] = useState('');
  const [teamSize, setTeamSize] = useState('1');
  const [duration, setDuration] = useState('2 hrs');
  const [noisePreference, setNoisePreference] = useState('Quiet');
  
  const { loading, data, error, generateSuggestions, retry } = useAiSuggest();

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!purpose.trim()) {
      toast.error('Please describe your booking goal or project requirements.');
      return;
    }

    generateSuggestions({
      purpose,
      teamSize,
      duration,
      noisePreference
    });
  };

  const handleApplyAiSuggestion = (suggestion) => {
    if (onDirectBook) {
      onDirectBook({
        resourceName: suggestion.name,
        resourceType: suggestion.type,
        timeSlot: suggestion.suggestedSlot || '09:00 AM - 01:00 PM',
        duration: duration,
        date: new Date().toISOString().split('T')[0],
        equipment: suggestion.amenities || [],
        aiGenerated: true
      });
      toast.success(`AI Reservation for "${suggestion.name}" created successfully!`);
    }
  };

  return (
    <section className="ai-advisor-container" aria-labelledby="ai-advisor-heading">
      <div className="ai-advisor-header">
        <div className="ai-badge-header">
          <div className="brand-icon-box" style={{ background: 'var(--ai-gradient)', width: '36px', height: '36px' }}>
            <Brain size={20} />
          </div>
          <div>
            <h2 id="ai-advisor-heading" style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>
              AI Workspace & Desk Matcher
            </h2>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
              Intelligent resource allocation powered by backend Gemini / ProDesk AI
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="badge badge-ai">
            <Zap size={12} /> Secure Backend Bridge
          </span>
        </div>
      </div>

      <form onSubmit={handleGenerate}>
        <div className="ai-prompt-input-wrapper">
          <label htmlFor="ai-purpose-input" className="form-label">
            Describe your session objective or work requirement:
          </label>
          <div style={{ position: 'relative' }}>
            <input
              id="ai-purpose-input"
              type="text"
              className="form-input"
              style={{ paddingRight: '2.5rem' }}
              placeholder="e.g. Sprint planning session with high bandwidth screens and private whiteboard"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              disabled={loading}
              aria-required="true"
            />
            <Sparkles 
              size={18} 
              style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#a855f7', pointerEvents: 'none' }} 
            />
          </div>
        </div>

        <div className="ai-form-grid">
          <div className="form-group">
            <label htmlFor="ai-team-size" className="form-label">Team Attendees</label>
            <select
              id="ai-team-size"
              className="form-select"
              value={teamSize}
              onChange={(e) => setTeamSize(e.target.value)}
              disabled={loading}
            >
              <option value="1">Solo Focus (1 Person)</option>
              <option value="2">Pair Station (2 People)</option>
              <option value="4">Small Team (4 People)</option>
              <option value="8">Medium Group (8 People)</option>
              <option value="16">Executive Board (16 People)</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="ai-duration" className="form-label">Booking Duration</label>
            <select
              id="ai-duration"
              className="form-select"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              disabled={loading}
            >
              <option value="1 hr">1 Hour (Quick sync)</option>
              <option value="2 hrs">2 Hours (Standard)</option>
              <option value="4 hrs">4 Hours (Half Day)</option>
              <option value="8 hrs">8 Hours (Full Day Deep Work)</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="ai-noise" className="form-label">Acoustic Preference</label>
            <select
              id="ai-noise"
              className="form-select"
              value={noisePreference}
              onChange={(e) => setNoisePreference(e.target.value)}
              disabled={loading}
            >
              <option value="Ultra Quiet">Ultra Quiet / Soundproof</option>
              <option value="Quiet">Quiet Zone</option>
              <option value="Collaborative">Collaborative / Open Air</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <ShieldCheck size={14} color="#10b981" /> No API keys stored in browser client
          </span>

          <button
            type="submit"
            className="btn btn-ai"
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? (
              <Loader inline text="Synthesizing Optimal Spaces..." variant="white" size={16} />
            ) : (
              <>
                <Sparkles size={16} />
                <span>Generate Recommendations</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Loading Skeleton States */}
      {loading && (
        <div className="ai-results-wrapper" aria-label="Loading AI recommendations">
          <div className="ai-suggestion-cards-grid">
            <AiCardSkeleton />
            <AiCardSkeleton />
          </div>
        </div>
      )}

      {/* Error & Retry Fallback */}
      {error && !loading && (
        <div 
          style={{
            marginTop: '1.5rem',
            padding: '1.25rem',
            background: 'var(--danger-bg)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
          role="alert"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <AlertCircle size={24} className="text-red-400" />
            <div>
              <p style={{ fontWeight: 600, color: '#fca5a5', fontSize: '0.9rem' }}>AI Recommendation Failed</p>
              <p style={{ fontSize: '0.8125rem', color: '#fecaca' }}>{error}</p>
            </div>
          </div>
          <button type="button" onClick={retry} className="btn btn-secondary btn-sm">
            <RefreshCw size={14} />
            <span>Retry Query</span>
          </button>
        </div>
      )}

      {/* AI Suggestion Results */}
      {data && data.recommendations && !loading && (
        <div className="ai-results-wrapper">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#c084fc' }}>
              ✦ {data.summary}
            </p>
            <button
              type="button"
              onClick={handleGenerate}
              className="btn btn-ghost btn-sm"
              style={{ fontSize: '0.75rem' }}
            >
              <RefreshCw size={12} /> Regenerate
            </button>
          </div>

          <div className="ai-suggestion-cards-grid">
            {data.recommendations.map((rec) => (
              <div key={rec.id} className="ai-suggestion-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                      {rec.name}
                    </h3>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>
                      {rec.floor} • Capacity: {rec.capacity} {rec.capacity === 1 ? 'person' : 'people'}
                    </p>
                  </div>
                  <span className="badge badge-ai">
                    {rec.matchScore}% Match
                  </span>
                </div>

                <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                  <strong style={{ color: '#e2e8f0' }}>Why this space:</strong> {rec.aiReasoning}
                </p>

                {/* Amenities pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                  {rec.amenities.map((am, i) => (
                    <span 
                      key={i} 
                      style={{ 
                        fontSize: '0.7rem', 
                        padding: '0.2rem 0.5rem', 
                        background: 'rgba(255, 255, 255, 0.06)', 
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--text-muted)'
                      }}
                    >
                      {am}
                    </span>
                  ))}
                </div>

                {/* Confidence Bar */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-subtle)' }}>
                    <span>AI Confidence</span>
                    <span>{rec.matchScore}%</span>
                  </div>
                  <div className="ai-confidence-bar">
                    <div className="ai-confidence-fill" style={{ width: `${rec.matchScore}%` }} />
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    {rec.ratePerHour}
                  </span>
                  
                  <button
                    type="button"
                    onClick={() => handleApplyAiSuggestion(rec)}
                    className="btn btn-primary btn-sm"
                    aria-label={`Instant book ${rec.name}`}
                  >
                    <Check size={14} />
                    <span>Instant Book</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Initial Empty State when no generation has occurred yet */}
      {!data && !loading && !error && (
        <div style={{ marginTop: '1.25rem' }}>
          <EmptyState
            variant="ai"
            title="No AI suggestions generated yet"
            description="Enter your team requirements, noise preference, and session duration above to let ProDesk AI match and rank the best available workspaces."
          />
        </div>
      )}
    </section>
  );
}

export default AiWorkspaceAdvisor;
