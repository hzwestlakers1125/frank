import React from 'react';
import {
  LayoutDashboard, Sun, Users, FolderKanban,
  CheckSquare, Calendar, FileText, Moon, RotateCcw,
} from 'lucide-react';
import { useData } from '../context/DataContext.jsx';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'today', label: 'Today', icon: Sun },
  { id: 'clients', label: 'Clients', icon: Users },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'notes', label: 'Notes', icon: FileText },
];

export default function Sidebar({ currentView, onNavigate }) {
  const { darkMode, setDarkMode, tasks, resetToSeed } = useData();

  const overdue = tasks.filter((t) => {
    if (t.completed || t.status === 'done' || !t.dueDate) return false;
    return new Date(t.dueDate + 'T00:00:00') < new Date(new Date().toDateString());
  }).length;

  return (
    <aside className="w-56 bg-gray-900 flex flex-col h-full flex-shrink-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-gray-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">F</span>
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-none">Frankly</p>
            <p className="text-gray-500 text-xs mt-0.5">Marketing</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV.map(({ id, label, icon: Icon }) => {
          const active = currentView === id;
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-red-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              <Icon size={17} className="flex-shrink-0" />
              <span>{label}</span>
              {id === 'today' && overdue > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5 min-w-[18px] text-center leading-tight">
                  {overdue}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-4 space-y-1 border-t border-gray-800 pt-3">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-gray-500 hover:text-white hover:bg-gray-800 transition-colors"
        >
          {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
        <button
          onClick={resetToSeed}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-gray-600 hover:text-gray-400 hover:bg-gray-800 transition-colors"
        >
          <RotateCcw size={14} />
          Reset Sample Data
        </button>
      </div>
    </aside>
  );
}
