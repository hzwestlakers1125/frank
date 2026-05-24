import React, { createContext, useContext, useState, useEffect } from 'react';
import { seedData } from '../data/seed.js';
import { generateId } from '../utils/helpers.js';

const DataContext = createContext(null);

const load = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};

export function DataProvider({ children }) {
  const [clients, setClients] = useState(() => load('fm_clients', seedData.clients));
  const [projects, setProjects] = useState(() => load('fm_projects', seedData.projects));
  const [tasks, setTasks] = useState(() => load('fm_tasks', seedData.tasks));
  const [pinnedTaskIds, setPinnedTaskIds] = useState(() => load('fm_pinned', []));
  const [darkMode, setDarkMode] = useState(() => load('fm_dark', false));

  useEffect(() => { localStorage.setItem('fm_clients', JSON.stringify(clients)); }, [clients]);
  useEffect(() => { localStorage.setItem('fm_projects', JSON.stringify(projects)); }, [projects]);
  useEffect(() => { localStorage.setItem('fm_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('fm_pinned', JSON.stringify(pinnedTaskIds)); }, [pinnedTaskIds]);
  useEffect(() => {
    localStorage.setItem('fm_dark', JSON.stringify(darkMode));
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  // Clients
  const addClient = (data) => {
    const c = { ...data, id: generateId(), createdAt: new Date().toISOString() };
    setClients((prev) => [...prev, c]);
    return c;
  };
  const updateClient = (id, data) =>
    setClients((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)));
  const deleteClient = (id) => {
    const pIds = projects.filter((p) => p.clientId === id).map((p) => p.id);
    setClients((prev) => prev.filter((c) => c.id !== id));
    setProjects((prev) => prev.filter((p) => p.clientId !== id));
    setTasks((prev) => prev.filter((t) => !pIds.includes(t.projectId) && t.clientId !== id));
  };

  // Projects
  const addProject = (data) => {
    const p = { ...data, id: generateId(), createdAt: new Date().toISOString() };
    setProjects((prev) => [...prev, p]);
    return p;
  };
  const updateProject = (id, data) =>
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    setTasks((prev) => prev.filter((t) => t.projectId !== id));
  };

  // Tasks
  const addTask = (data) => {
    const t = { ...data, id: generateId(), completed: false, createdAt: new Date().toISOString() };
    setTasks((prev) => [...prev, t]);
    return t;
  };
  const updateTask = (id, data) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setPinnedTaskIds((prev) => prev.filter((pid) => pid !== id));
  };

  // Pinned tasks (Top 3 Today)
  const togglePin = (taskId) => {
    setPinnedTaskIds((prev) => {
      if (prev.includes(taskId)) return prev.filter((id) => id !== taskId);
      if (prev.length >= 3) return prev;
      return [...prev, taskId];
    });
  };

  // Helpers
  const getClientStats = (clientId) => {
    const clientProjects = projects.filter((p) => p.clientId === clientId);
    const clientTasks = tasks.filter((t) => t.clientId === clientId);
    const openTasks = clientTasks.filter((t) => !t.completed && t.status !== 'done').length;
    const activeProjects = clientProjects.filter((p) => p.status !== 'completed').length;
    const nextDeadline = clientTasks
      .filter((t) => t.dueDate && !t.completed && t.status !== 'done')
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))[0]?.dueDate;
    return { activeProjects, openTasks, nextDeadline, totalProjects: clientProjects.length };
  };

  const getProjectProgress = (projectId) => {
    const pt = tasks.filter((t) => t.projectId === projectId);
    if (!pt.length) return 0;
    const done = pt.filter((t) => t.completed || t.status === 'done').length;
    return Math.round((done / pt.length) * 100);
  };

  const resetToSeed = () => {
    if (!window.confirm('Reset all data to sample data? This cannot be undone.')) return;
    setClients(seedData.clients);
    setProjects(seedData.projects);
    setTasks(seedData.tasks);
    setPinnedTaskIds([]);
  };

  return (
    <DataContext.Provider
      value={{
        clients, projects, tasks, pinnedTaskIds, darkMode,
        setDarkMode,
        addClient, updateClient, deleteClient,
        addProject, updateProject, deleteProject,
        addTask, updateTask, deleteTask,
        togglePin, getClientStats, getProjectProgress,
        resetToSeed,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};
