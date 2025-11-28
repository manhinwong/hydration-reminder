import React, { useState } from 'react';

const Settings = ({ settings, onUpdateSettings, onTestNotification }) => {
  const [formData, setFormData] = useState({
    reminderInterval: settings.reminderInterval,
    workingHours: { ...settings.workingHours },
    enabled: settings.enabled,
    minimizeToTray: settings.minimizeToTray
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateSettings(formData);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleWorkingHoursChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      workingHours: {
        ...prev.workingHours,
        [field]: parseInt(value)
      }
    }));
  };

  return (
    <div className="settings">
      <h2>Settings</h2>
      
      <form onSubmit={handleSubmit} className="settings-form">
        <div className="form-section">
          <h3>Reminder Settings</h3>
          
          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.enabled}
                onChange={(e) => handleInputChange('enabled', e.target.checked)}
              />
              <span className="checkmark"></span>
              Enable reminders
            </label>
          </div>

          <div className="form-group">
            <label htmlFor="interval">Reminder Interval</label>
            <select
              id="interval"
              value={formData.reminderInterval}
              onChange={(e) => handleInputChange('reminderInterval', parseInt(e.target.value))}
            >
              <option value={15}>Every 15 minutes</option>
              <option value={30}>Every 30 minutes</option>
              <option value={45}>Every 45 minutes</option>
              <option value={60}>Every hour</option>
              <option value={90}>Every 1.5 hours</option>
              <option value={120}>Every 2 hours</option>
            </select>
          </div>

          <div className="form-group">
            <label>Working Hours</label>
            <div className="time-range">
              <select
                value={formData.workingHours.start}
                onChange={(e) => handleWorkingHoursChange('start', e.target.value)}
              >
                {Array.from({ length: 24 }, (_, i) => (
                  <option key={i} value={i}>
                    {i.toString().padStart(2, '0')}:00
                  </option>
                ))}
              </select>
              <span>to</span>
              <select
                value={formData.workingHours.end}
                onChange={(e) => handleWorkingHoursChange('end', e.target.value)}
              >
                {Array.from({ length: 24 }, (_, i) => (
                  <option key={i} value={i}>
                    {i.toString().padStart(2, '0')}:00
                  </option>
                ))}
              </select>
            </div>
            <small>Reminders will only show during these hours</small>
          </div>
        </div>

        <div className="form-section">
          <h3>App Behavior</h3>
          
          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.minimizeToTray}
                onChange={(e) => handleInputChange('minimizeToTray', e.target.checked)}
              />
              <span className="checkmark"></span>
              Minimize to system tray when closed
            </label>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Save Settings
          </button>
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={onTestNotification}
          >
            Test Notification
          </button>
        </div>
      </form>

      <div className="settings-info">
        <h3>About</h3>
        <p>Hydration Reminder v1.0.0</p>
        <p>Stay healthy by maintaining proper hydration throughout your day!</p>
      </div>
    </div>
  );
};

export default Settings;