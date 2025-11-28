import React from 'react';

const Dashboard = ({ hydrationLog, stats, onAddEntry, onTestNotification }) => {
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatAmount = (amount) => {
    return amount >= 1000 ? `${(amount / 1000).toFixed(1)}L` : `${amount}ml`;
  };

  const todayEntries = hydrationLog.filter(entry => 
    entry.date === new Date().toDateString()
  ).slice(0, 10);

  return (
    <div className="dashboard">
      <div className="stats-container">
        <div className="stat-card main-stat">
          <div className="stat-icon">💧</div>
          <div className="stat-content">
            <h2>{formatAmount(stats.todayTotal)}</h2>
            <p>Today's Intake</p>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${stats.percentage}%` }}
              ></div>
            </div>
            <span className="progress-text">{stats.percentage}% of daily goal</span>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <h3>{formatAmount(stats.dailyGoal)}</h3>
              <p>Daily Goal</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <h3>{stats.todayCount}</h3>
              <p>Times Today</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <h3>{formatAmount(stats.averageDaily)}</h3>
              <p>7-Day Average</p>
            </div>
          </div>
        </div>
      </div>

      <div className="actions">
        <button 
          className="btn btn-primary btn-large"
          onClick={() => onAddEntry(250)}
        >
          💧 Drink Water (250ml)
        </button>
        
        <div className="quick-actions">
          <button 
            className="btn btn-secondary"
            onClick={() => onAddEntry(500)}
          >
            500ml
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => onAddEntry(750)}
          >
            750ml
          </button>
          <button 
            className="btn btn-secondary"
            onClick={onTestNotification}
          >
            🔔 Test Reminder
          </button>
        </div>
      </div>

      <div className="recent-log">
        <h3>Today's Log</h3>
        {todayEntries.length === 0 ? (
          <p className="empty-state">No entries yet today. Start hydrating! 💪</p>
        ) : (
          <div className="log-list">
            {todayEntries.map(entry => (
              <div key={entry.id} className="log-entry">
                <span className="log-time">{formatTime(entry.timestamp)}</span>
                <span className="log-amount">{formatAmount(entry.amount)}</span>
                <span className="log-icon">💧</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;