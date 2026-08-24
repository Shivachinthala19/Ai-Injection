import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Building, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export function BookingModal({
  isOpen,
  onClose,
  onSubmitBooking,
  initialData = null
}) {
  const [formData, setFormData] = useState({
    userName: '',
    userEmail: '',
    resourceName: 'Focus Pod 4A (Quiet Zone)',
    resourceType: 'Desk',
    date: new Date().toISOString().split('T')[0],
    timeSlot: '09:00 AM - 01:00 PM',
    duration: '4 hrs',
    status: 'Confirmed'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        userName: '',
        userEmail: '',
        resourceName: 'Focus Pod 4A (Quiet Zone)',
        resourceType: 'Desk',
        date: new Date().toISOString().split('T')[0],
        timeSlot: '09:00 AM - 01:00 PM',
        duration: '4 hrs',
        status: 'Confirmed'
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  // Handle ESC key to dismiss modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.userName.trim()) {
      newErrors.userName = 'User name is required';
    }
    if (!formData.userEmail.trim()) {
      newErrors.userEmail = 'User work email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.userEmail)) {
      newErrors.userEmail = 'Please enter a valid work email';
    }
    if (!formData.date) {
      newErrors.date = 'Reservation date is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please resolve form validation errors before proceeding.');
      return;
    }

    onSubmitBooking(formData);
    onClose();
  };

  return (
    <div 
      className="modal-backdrop" 
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="modal-content">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <div className="brand-icon-box" style={{ width: '32px', height: '32px' }}>
              <Calendar size={18} />
            </div>
            <h2 id="booking-modal-title" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
              {initialData ? 'Edit Workspace Reservation' : 'Reserve Workstation or Room'}
            </h2>
          </div>
          <button 
            type="button" 
            onClick={onClose} 
            className="btn btn-ghost" 
            style={{ padding: '0.4rem' }}
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="user-name-input" className="form-label">Full Name</label>
            <input
              id="user-name-input"
              type="text"
              className={`form-input ${errors.userName ? 'error' : ''}`}
              placeholder="e.g. Elena Rostova"
              value={formData.userName}
              onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
              autoFocus
            />
            {errors.userName && <span className="form-error-msg">{errors.userName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="user-email-input" className="form-label">Work Email</label>
            <input
              id="user-email-input"
              type="email"
              className={`form-input ${errors.userEmail ? 'error' : ''}`}
              placeholder="elena.r@enterprise.io"
              value={formData.userEmail}
              onChange={(e) => setFormData({ ...formData, userEmail: e.target.value })}
            />
            {errors.userEmail && <span className="form-error-msg">{errors.userEmail}</span>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label htmlFor="resource-type-select" className="form-label">Resource Type</label>
              <select
                id="resource-type-select"
                className="form-select"
                value={formData.resourceType}
                onChange={(e) => setFormData({ ...formData, resourceType: e.target.value })}
              >
                <option value="Desk">Individual Desk</option>
                <option value="Meeting Room">Conference Room</option>
                <option value="Pod">Soundproof Pod</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="resource-name-input" className="form-label">Space / Desk Name</label>
              <input
                id="resource-name-input"
                type="text"
                className="form-input"
                value={formData.resourceName}
                onChange={(e) => setFormData({ ...formData, resourceName: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="form-group">
              <label htmlFor="booking-date-input" className="form-label">Date</label>
              <input
                id="booking-date-input"
                type="date"
                className="form-input"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="time-slot-select" className="form-label">Time Slot</label>
              <select
                id="time-slot-select"
                className="form-select"
                value={formData.timeSlot}
                onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
              >
                <option value="09:00 AM - 01:00 PM">09:00 AM - 01:00 PM (Morning)</option>
                <option value="02:00 PM - 06:00 PM">02:00 PM - 06:00 PM (Afternoon)</option>
                <option value="10:00 AM - 06:00 PM">10:00 AM - 06:00 PM (Full Day)</option>
                <option value="02:00 PM - 04:30 PM">02:00 PM - 04:30 PM (Quick Sync)</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
            >
              {initialData ? 'Save Changes' : 'Confirm Reservation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookingModal;
