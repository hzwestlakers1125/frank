import React, { useState } from 'react';
import { DataProvider } from './context/DataContext.jsx';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './components/Dashboard.jsx';
import TodayView from './components/TodayView.jsx';
import ClientsView from './components/ClientsView.jsx';
import ProjectsView from './components/ProjectsView.jsx';
import TaskBoard from './components/TaskBoard.jsx';
import CalendarView from './components/CalendarView.jsx';
import NotesView from './components/NotesView.jsx';

function AppContent() {
  const [view, setView] = useState('dashboard');
  const [navParams, setNavParams] = useState({});

  const navigate = (newView, params = {}) => {
    setView(newView);
    setNavParams(params);
  };

  const views = {
    dashboard: <Dashboard navigate={navigate} />,
    today: <TodayView navigate={navigate} />,
    clients: <ClientsView navigate={navigate} params={navParams} />,
    projects: <ProjectsView navigate={navigate} params={navParams} />,
    tasks: <TaskBoard navigate={navigate} params={navParams} />,
    calendar: <CalendarView navigate={navigate} />,
    notes: <NotesView navigate={navigate} params={navParams} />,
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar currentView={view} onNavigate={navigate} />
      <main className="flex-1 overflow-auto min-w-0">
        {views[view] || views.dashboard}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}
