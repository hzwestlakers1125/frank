import React, { useState } from 'react';
import { Plus, Search, AlertCircle, TrendingUp, CheckCircle, Clock } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';
import { PriorityBadge, StatusBadge, PriorityDot } from './ui/Badge.jsx';
import { ProgressBar } from './ui/ProgressBar.jsx';
import { ClientModal } from './modals/ClientModal.jsx';
import { formatDateShort, isOverdue } from '../utils/helpers.js';

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <div className={`w-9 h-9 ${color} rounded-xl flex items-center justify-center`}>
          <Icon size={17} className="text-white" />
        </div>
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function ClientCard({ client, navigate, stats, progress }) {
  const statusColors = {
    active: 'bg-green-400',
    paused: 'bg-amber-400',
    completed: 'bg-gray-400',
  };

  return (
    <div
      onClick={() => navigate('clients', { clientId: client.id })}
      className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`w-2 h-2 rounded-full flex-shrink-0 ${statusColors[client.status] || 'bg-gray-400'}`} />
            <h3 className="font-semibold text-gray-900 text-sm truncate group-hover:text-red-600 transition-colors">
              {client.name}
            </h3>
          </div>
          <PriorityBadge priority={client.priority} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center">
          <p className="text-xl font-bold text-gray-900">{stats.activeProjects}</p>
          <p className="text-xs text-gray-400 mt-0.5">Projects</p>
        </div>
        <div className="text-center border-x border-gray-100">
          <p className="text-xl font-bold text-gray-900">{stats.openTasks}</p>
          <p className="text-xs text-gray-400 mt-0.5">Open Tasks</p>
        </div>
        <div className="text-center">
          <p className={`text-sm font-semibold ${stats.nextDeadline && isOverdue(stats.nextDeadline) ? 'text-red-600' : 'text-gray-900'}`}>
            {stats.nextDeadline ? formatDateShort(stats.nextDeadline) : '—'}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">Next Due</p>
        </div>
      </div>

      {progress > 0 && (
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-gray-400">Overall Progress</span>
            <span className="text-xs font-medium text-gray-600">{progress}%</span>
          </div>
          <ProgressBar value={progress} />
        </div>
      )}

      {client.notes && (
        <p className="text-xs text-gray-400 line-clamp-1 mt-2">{client.notes}</p>
      )}
    </div>
  );
}

export default function Dashboard({ navigate }) {
  const { clients, tasks, projects, getClientStats, getProjectProgress } = useData();
  const [search, setSearch] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [showModal, setShowModal] = useState(false);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const activeTasks = tasks.filter((t) => !t.completed && t.status !== 'done');
  const overdueCount = activeTasks.filter((t) => t.dueDate && new Date(t.dueDate + 'T00:00:00') < today).length;
  const todayCount = activeTasks.filter((t) => {
    if (!t.dueDate) return false;
    const d = new Date(t.dueDate + 'T00:00:00');
    return d.getTime() === today.getTime();
  }).length;
  const activeProjects = projects.filter((p) => p.status !== 'completed').length;

  const filtered = clients.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchPriority = filterPriority === 'all' || c.priority === filterPriority;
    return matchSearch && matchPriority;
  });

  const getClientProgress = (clientId) => {
    const clientProjects = projects.filter((p) => p.clientId === clientId);
    if (!clientProjects.length) return 0;
    const avg = clientProjects.reduce((sum, p) => sum + getProjectProgress(p.id), 0) / clientProjects.length;
    return Math.round(avg);
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const dateStr = new Date().toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-sm text-gray-400 mb-1">{dateStr}</p>
          <h1 className="text-2xl font-bold text-gray-900">{greeting()}, Frank 👋</h1>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-red-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-red-700 transition-colors shadow-sm"
        >
          <Plus size={16} />
          Add Client
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Clients" value={clients.length} icon={TrendingUp} color="bg-red-600" />
        <StatCard label="Active Projects" value={activeProjects} icon={TrendingUp} color="bg-blue-500" />
        <StatCard label="Due Today" value={todayCount} icon={Clock} color="bg-amber-500" />
        <StatCard label="Overdue" value={overdueCount} icon={AlertCircle} color={overdueCount > 0 ? 'bg-red-500' : 'bg-gray-400'} />
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search clients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'high', 'medium', 'low'].map((p) => (
            <button
              key={p}
              onClick={() => setFilterPriority(p)}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors border ${
                filterPriority === p
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {p === 'all' ? 'All' : p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Client Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg mb-1">No clients found</p>
          <p className="text-sm">Try a different search or add a new client</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {filtered.map((client) => (
            <ClientCard
              key={client.id}
              client={client}
              navigate={navigate}
              stats={getClientStats(client.id)}
              progress={getClientProgress(client.id)}
            />
          ))}
        </div>
      )}

      <ClientModal isOpen={showModal} onClose={() => setShowModal(false)} client={null} />
    </div>
  );
}
