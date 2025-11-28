import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './renderer/components/Dashboard';
import Settings from './renderer/components/Settings';
import { useHydrationData } from './renderer/hooks/useHydrationData';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [settings, setSettings] = useState(null);
  const { hydrationLog, addHydrationEntry, getStats } = useHydrationData();

  useEffect(() => {
    if (window.electronAPI) {
      window.electronAPI.getSettings().then(setSettings);
      
      window.electronAPI.onNavigateToSettings(() => {
        setCurrentView('settings');
      });
      
      window.electronAPI.onLogHydration(() => {
        addHydrationEntry();
      });
    }

    return () => {
      if (window.electronAPI) {
        window.electronAPI.removeAllListeners('navigate-to-settings');
        window.electronAPI.removeAllListeners('log-hydration');
      }
    };
  }, [addHydrationEntry]);

  const handleSettingsUpdate = async (newSettings) => {
    if (window.electronAPI) {
      const updatedSettings = await window.electronAPI.updateSettings(newSettings);
      setSettings(updatedSettings);
    }
  };

  const handleTestNotification = () => {
    if (window.electronAPI) {
      window.electronAPI.showNotification();
    }
  };

  if (!settings) {
    return (
      <div className="app loading">
        <div className="loading-spinner">💧</div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <nav className="app-nav">
        <button 
          className={currentView === 'dashboard' ? 'active' : ''}
          onClick={() => setCurrentView('dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={currentView === 'settings' ? 'active' : ''}
          onClick={() => setCurrentView('settings')}
        >
          Settings
        </button>
      </nav>

      <main className="app-main">
        {currentView === 'dashboard' ? (
          <Dashboard 
            hydrationLog={hydrationLog}
            stats={getStats()}
            onAddEntry={addHydrationEntry}
            onTestNotification={handleTestNotification}
          />
        ) : (
          <Settings 
            settings={settings}
            onUpdateSettings={handleSettingsUpdate}
            onTestNotification={handleTestNotification}
          />
        )}
      </main>
    </div>
  );
}

export default App;