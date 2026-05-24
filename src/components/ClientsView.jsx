import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, ChevronRight, ExternalLink, FolderOpen } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';
import { PriorityBadge, StatusBadge } from './ui/Badge.jsx';
import { ProgressBar } from './ui/ProgressBar.jsx';
import { ClientModal } from './modals/ClientModal.jsx';
import { ProjectModal } from './modals/ProjectModal.jsx';
import { ConfirmModal } from './ui/Modal.jsx';
import { formatDateShort, isOverdue } from '../utils/helpers.js';

function ProjectRow({ project, tasks, onEdit, navigate }) {
  const done = tasks.filter((t) => t.completed || t.status === 'done').length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const overdueTask = tasks.find((t) => !t.completed && t.dueDate && isOverdue(t.dueDate));

  const statusColors = {
    'not-started': 'bg-gray-100 text-gray-500',
    'in-progress': 'bg-blue-100 text-blue-700',
    'waiting-client': 'bg-amber-100 text-amber-700',
    'needs-review': 'bg-purple-100 text-purple-700',
    approved: 'bg-green-100 text-green-700',
    completed: 'bg-green-100 text-green-700',
  };
  const statusLabels = {
    'not-started': 'Not Started', 'in-progress': 'In Progress',
    'waiting-client': 'Waiting Client', 'needs-review': 'Needs Review',
    approved: 'Approved', completed: 'Completed',
  };

  return (
    <div
      onClick={() => navigate('projects', { projectId: project.id })}
      className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 cursor-pointer group border border-transparent hover:border-gray-200 transition-all"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <p className="text-sm font-medium text-gray-900 group-hover:text-red-600 transition-colors truncate">{project.name}</p>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${statusColors[project.status]}`}>
            {statusLabels[project.status]}
          </span>
          {overdueTask && <span className="text-xs text-red-500 flex-shrink-0">⚠ Overdue</span>}
        </div>
        <div className="flex items-center gap-2">
          <ProgressBar value={pct} className="max-w-24" />
          <span className="text-xs text-gray-400">{pct}% · {done}/{tasks.length} tasks</span>
          {project.dueDate && (
            <span className={`text-xs ${isOverdue(project.dueDate) ? 'text-red-500' : 'text-gray-400'}`}>
              Due {formatDateShort(project.dueDate)}
            </span>
          )}
        </div>
      </div>
      <button onClick={(e) => { e.stopPropagation(); onEdit(project); }}
        className="p-1.5 text-gray-300 hover:text-gray-600 hover:bg-gray-100 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
        <Edit2 size={14} />
      </button>
      <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-400" />
    </div>
  );
}

function ClientDetail({ client, navigate }) {
  const { projects, tasks, getClientStats, getProjectProgress, updateClient, deleteClient } = useData();
  const [editOpen, setEditOpen] = useState(false);
  const [addProjectOpen, setAddProjectOpen] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const clientProjects = projects.filter((p) => p.clientId === client.id);
  const stats = getClientStats(client.id);

  const statusColor = { active: 'bg-green-400', paused: 'bg-amber-400', completed: 'bg-gray-400' };

  return (
    <div className="flex-1 overflow-auto">
      {/* Client Header */}
      <div className="bg-white border-b border-gray-100 px-8 py-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-white font-bold text-lg">
              {client.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-gray-900">{client.name}</h2>
                <span className={`w-2.5 h-2.5 rounded-full ${statusColor[client.status] || 'bg-gray-400'}`} />
                <span className="text-sm text-gray-500">{client.status}</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <PriorityBadge priority={client.priority} />
                {client.postingSchedule && (
                  <span className="text-xs text-gray-400">📅 {client.postingSchedule}</span>
                )}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setEditOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors">
              <Edit2 size={14} /> Edit
            </button>
            <button onClick={() => setConfirmDelete(true)}
              className="flex items-center gap-1.5 px-3 py-2 border border-red-200 rounded-xl text-sm text-red-600 hover:bg-red-50 transition-colors">
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mt-6">
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-gray-900">{stats.activeProjects}</p>
            <p className="text-xs text-gray-500 mt-1">Active Projects</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-gray-900">{stats.openTasks}</p>
            <p className="text-xs text-gray-500 mt-1">Open Tasks</p>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className={`text-lg font-bold ${stats.nextDeadline && isOverdue(stats.nextDeadline) ? 'text-red-600' : 'text-gray-900'}`}>
              {stats.nextDeadline ? formatDateShort(stats.nextDeadline) : '—'}
            </p>
            <p className="text-xs text-gray-500 mt-1">Next Deadline</p>
          </div>
        </div>

        <div className="flex gap-1 mt-5">
          {['overview', 'projects', 'notes'].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === tab ? 'bg-gray-900 text-white' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'}`}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="px-8 py-6">
        {activeTab === 'overview' && (
          <div className="space-y-4">
            {client.notes && (
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Notes</p>
                <p className="text-sm text-gray-700 bg-white border border-gray-100 rounded-xl p-4">{client.notes}</p>
              </div>
            )}
            {client.brandVoice && (
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Brand Voice</p>
                <p className="text-sm text-gray-700 bg-white border border-gray-100 rounded-xl p-4">{client.brandVoice}</p>
              </div>
            )}
            {client.contentIdeas && (
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Content Ideas</p>
                <p className="text-sm text-gray-700 bg-white border border-gray-100 rounded-xl p-4">{client.contentIdeas}</p>
              </div>
            )}
            <div className="grid grid-cols-2 gap-3">
              {client.driveLink && (
                <a href={client.driveLink} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 p-3 bg-white border border-gray-100 rounded-xl text-sm text-blue-600 hover:bg-blue-50 transition-colors">
                  <ExternalLink size={14} /> Google Drive
                </a>
              )}
              {client.canvaLink && (
                <a href={client.canvaLink} target="_blank" rel="noreferrer"
                  className="flex items-center gap-2 p-3 bg-white border border-gray-100 rounded-xl text-sm text-purple-600 hover:bg-purple-50 transition-colors">
                  <ExternalLink size={14} /> Canva
                </a>
              )}
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Projects</h3>
              <button onClick={() => setAddProjectOpen(true)}
                className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-700 font-medium">
                <Plus size={15} /> Add Project
              </button>
            </div>
            {clientProjects.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-10">No projects yet</p>
            ) : (
              <div className="space-y-1">
                {clientProjects.map((p) => (
                  <ProjectRow key={p.id} project={p}
                    tasks={tasks.filter((t) => t.projectId === p.id)}
                    onEdit={setEditProject}
                    navigate={navigate}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'notes' && (
          <ClientNotesEditor client={client} />
        )}
      </div>

      <ClientModal isOpen={editOpen} onClose={() => setEditOpen(false)} client={client} />
      <ProjectModal isOpen={addProjectOpen} onClose={() => setAddProjectOpen(false)} defaultClientId={client.id} />
      <ProjectModal isOpen={!!editProject} onClose={() => setEditProject(null)} project={editProject} />
      <ConfirmModal isOpen={confirmDelete} onClose={() => setConfirmDelete(false)}
        onConfirm={() => deleteClient(client.id)}
        title="Delete Client" message={`Are you sure you want to delete ${client.name}? All projects and tasks for this client will also be deleted.`} />
    </div>
  );
}

function ClientNotesEditor({ client }) {
  const { updateClient } = useData();
  const [form, setForm] = useState({
    notes: client.notes || '',
    brandVoice: client.brandVoice || '',
    postingSchedule: client.postingSchedule || '',
    contentIdeas: client.contentIdeas || '',
    driveLink: client.driveLink || '',
    canvaLink: client.canvaLink || '',
    meetingNotes: client.meetingNotes || '',
    pendingApprovals: client.pendingApprovals || '',
  });
  const [saved, setSaved] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSave = () => {
    updateClient(client.id, form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const Field = ({ label, k, type = 'textarea', placeholder = '' }) => (
    <div>
      <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">{label}</label>
      {type === 'textarea' ? (
        <textarea value={form[k]} onChange={(e) => set(k, e.target.value)} placeholder={placeholder} rows={3}
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 resize-none bg-white" />
      ) : (
        <input type="text" value={form[k]} onChange={(e) => set(k, e.target.value)} placeholder={placeholder}
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 bg-white" />
      )}
    </div>
  );

  return (
    <div className="space-y-5 max-w-2xl">
      <Field label="General Notes" k="notes" placeholder="Key context, goals, pain points..." />
      <Field label="Brand Voice" k="brandVoice" placeholder="Professional, approachable, energetic..." />
      <Field label="Posting Schedule" k="postingSchedule" type="text" placeholder="Mon, Wed, Fri" />
      <Field label="Content Ideas" k="contentIdeas" placeholder="Recurring series, themes, upcoming campaigns..." />
      <Field label="Google Drive Link" k="driveLink" type="text" placeholder="https://drive.google.com/..." />
      <Field label="Canva Link" k="canvaLink" type="text" placeholder="https://canva.com/..." />
      <Field label="Meeting Notes" k="meetingNotes" placeholder="Notes from client calls and meetings..." />
      <Field label="Pending Approvals" k="pendingApprovals" placeholder="Items waiting on client sign-off..." />
      <button onClick={handleSave}
        className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-colors ${saved ? 'bg-green-600 text-white' : 'bg-red-600 text-white hover:bg-red-700'}`}>
        {saved ? '✓ Saved' : 'Save Notes'}
      </button>
    </div>
  );
}

export default function ClientsView({ navigate, params }) {
  const { clients, deleteClient } = useData();
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(params?.clientId || null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (params?.clientId) setSelectedId(params.clientId);
  }, [params]);

  const filtered = clients.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const selected = clients.find((c) => c.id === selectedId);

  return (
    <div className="flex h-full">
      {/* Left panel */}
      <div className="w-72 border-r border-gray-100 flex flex-col bg-white flex-shrink-0">
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-base font-bold text-gray-900">Clients</h1>
            <button onClick={() => setShowModal(true)}
              className="w-7 h-7 bg-red-600 text-white rounded-lg flex items-center justify-center hover:bg-red-700 transition-colors">
              <Plus size={14} />
            </button>
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search clients..." value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filtered.map((client) => {
            const statusColor = { active: 'bg-green-400', paused: 'bg-amber-400', completed: 'bg-gray-400' };
            return (
              <button key={client.id} onClick={() => setSelectedId(client.id)}
                className={`w-full text-left px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors ${selectedId === client.id ? 'bg-red-50 border-l-2 border-l-red-600' : ''}`}>
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${statusColor[client.status] || 'bg-gray-400'}`} />
                  <span className="font-medium text-sm text-gray-900 truncate">{client.name}</span>
                </div>
                <div className="flex items-center gap-1.5 mt-1 ml-4">
                  <PriorityBadge priority={client.priority} />
                  <span className="text-xs text-gray-400">{client.status}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right panel */}
      {selected ? (
        <ClientDetail client={selected} navigate={navigate} />
      ) : (
        <div className="flex-1 flex items-center justify-center text-gray-400">
          <div className="text-center">
            <FolderOpen size={40} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm">Select a client to view details</p>
          </div>
        </div>
      )}

      <ClientModal isOpen={showModal} onClose={() => setShowModal(false)} client={null} />
    </div>
  );
}
