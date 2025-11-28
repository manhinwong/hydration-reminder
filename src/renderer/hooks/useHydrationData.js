import { useState, useEffect, useCallback } from 'react';

export const useHydrationData = () => {
  const [hydrationLog, setHydrationLog] = useState([]);

  useEffect(() => {
    const savedLog = localStorage.getItem('hydrationLog');
    if (savedLog) {
      setHydrationLog(JSON.parse(savedLog));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('hydrationLog', JSON.stringify(hydrationLog));
  }, [hydrationLog]);

  const addHydrationEntry = useCallback((amount = 250) => {
    const entry = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      amount: amount, // ml
      date: new Date().toDateString()
    };

    setHydrationLog(prev => [entry, ...prev]);
  }, []);

  const removeHydrationEntry = useCallback((id) => {
    setHydrationLog(prev => prev.filter(entry => entry.id !== id));
  }, []);

  const getStats = useCallback(() => {
    const today = new Date().toDateString();
    const todayEntries = hydrationLog.filter(entry => entry.date === today);
    
    const totalToday = todayEntries.reduce((sum, entry) => sum + entry.amount, 0);
    const dailyGoal = 2000; // 2L default goal
    const percentage = Math.min((totalToday / dailyGoal) * 100, 100);
    
    // Weekly stats
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekEntries = hydrationLog.filter(entry => 
      new Date(entry.timestamp) >= weekAgo
    );
    
    const weeklyTotal = weekEntries.reduce((sum, entry) => sum + entry.amount, 0);
    const averageDaily = weeklyTotal / 7;

    return {
      todayTotal: totalToday,
      todayCount: todayEntries.length,
      dailyGoal,
      percentage: Math.round(percentage),
      weeklyTotal,
      averageDaily: Math.round(averageDaily),
      lastEntry: hydrationLog[0]?.timestamp
    };
  }, [hydrationLog]);

  return {
    hydrationLog,
    addHydrationEntry,
    removeHydrationEntry,
    getStats
  };
};