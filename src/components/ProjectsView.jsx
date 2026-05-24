import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';
import { PriorityBadge, StatusBadge } from './ui/Badge.jsx';
import { ProgressBar } from './ui/ProgressBar.jsx';
import { ProjectModal } from './modals/ProjectModal.jsx';
import { TaskModal } from './modals/TaskModal.jsx';
import { ConfirmModal } from './ui/Modal.jsx';
import { formatDateShort, isOverdue, STATUS_LABELS } from '../utils/helpers.js';

function TaskMini({ task, clients, projects }) {
  const { updateTask } = useData();
  const [editOpen, setEditOpen] = useState(false);
  const overdue = isOverdue(task.dueDate);
  return (
    <>
      <div className={`flex items-center gap-2.5 p-2 rounded-lg group ${overdue && !task.completed ? 'bg-red-50' : 'hover:bg-gray-50'}`}>
        <button
          onClick={() => updateTask(task.id, { completed: !task.completed, status: task.completed ? 'todo' : 'done' })}
          className={`w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center transition-colors ${task.completed ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-green-400'}`}
        >
          {task.completed && <span className="text-white text-[9px]">✓</span>}
        </button>
        <span className={`text-sm flex-1 min-w-0 truncate ${task.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
          {task.title}
        </span>
        {task.type && <span className="text-xs text-gray-400 hidden group-hover:inline">{task.type}</span>}
        {task.dueDate && (
          <span className={`text-xs flex-shrink-0 ${overdue && !task.completed ? 'text-red-500 font-medium' : 'text-gray-400'}`}>
            {formatDateShort(task.dueDate)}
          </span>
        )}
        <StatusBadge status={task.status} />
        <button onClick={() => setEditOpen(true)}
          className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-gray-600 rounded transition-all">
          <Edit2 size={12} />
        </button>
      </div>
      <TaskModal isOpen={editOpen} onClose={() => setEditOpen(false)} task={task} />
    </>
  );
}

function ProjectCard({ project, tasks, client, onEdit, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const [addTaskOpen, setAddTaskOpen] = useState(false);
  const done = tasks.filter((t) => t.completed || t.status === 'done').length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const overdue = isOverdue(project.dueDate);

  return (
    <>
      <div className={`bg-white rounded-2xl border shadow-sm transition-all ${overdue && project.status !== 'completed' ? 'border-red-200' : 'border-gray-100'}`}>
        <div className="p-5">
          <div className="flex items-start gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <h3 className="font-semibold text-gray-900 text-sm">{project.name}</h3>
                {overdue && project.status !== 'completed' && (
                  <span className="text-xs text-red-600 bg-red-50 px-2 py-0.5 rounded-full">Overdue</span>
                )}
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {client && <span className="text-xs text-gray-500 font-medium">{client.name}</span>}
                <span className="text-xs text-gray-300">·</span>
                <span className="text-xs text-gray-400">{project.type}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <StatusBadge status={project.status} />
              <PriorityBadge priority={project.priority} />
              <button onClick={() => onEdit(project)}
                className="p-1.5 text-gray-300 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Edit2 size={14} />
              </button>
              <button onClick={() => onDelete(project)}
                className="p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          {project.description && (
            <p className="text-xs text-gray-500 mt-2 line-clamp-1">{project.description}</p>
          )}

          <div className="mt-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-gray-400">{done}/{tasks.length} tasks done</span>
              <div className="flex items-center gap-3">
                {project.dueDate && (
                  <span className={`text-xs ${overdue ? 'text-red-500 font-medium' : 'text-gray-400'}`}>
                    Due {formatDateShort(project.dueDate)}
                  </span>
                )}
                <span className="text-xs font-semibold text-gray-600">{pct}%</span>
              </div>
            </div>
            <ProgressBar value={pct} />
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
            <button onClick={() => setAddTaskOpen(true)}
              className="flex items-center gap-1 text-xs text-red-600 hover:text-red-700 font-medium">
              <Plus size={13} /> Add Task
            </button>
            <button onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600">
              {expanded ? <><ChevronUp size={13} /> Hide tasks</> : <><ChevronDown size={13} /> {tasks.length} tasks</>}
            </button>
          </div>
        </div>

        {expanded && tasks.length > 0 && (
          <div className="border-t border-gray-50 px-4 pb-4 pt-2 space-y-0.5">
            {tasks.map((t) => (
              <TaskMini key={t.id} task={t} />
            ))}
          </div>
        )}
      </div>
      <TaskModal isOpen={addTaskOpen} onClose={() => setAddTaskOpen(false)}
        defaultClientId={project.clientId} defaultProjectId={project.id} />
    </>
  );
}

export default function ProjectsView({ navigate, params }) {
  const { clients, projects, tasks, deleteProject } = useData();
  const [search, setSearch] = useState('');
  const [filterClient, setFilterClient] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (params?.clientId) setFilterClient(params.clientId);
  }, [params]);

  const filtered = projects.filter((p) => {
    const client = clients.find((c) => c.id === p.clientId);
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      client?.name.toLowerCase().includes(search.toLowerCase());
    const matchClient = filterClient === 'all' || p.clientId === filterClient;
    const matchStatus = filterStatus === 'all' || p.status === filterStatus;
    const matchPriority = filterPriority === 'all' || p.priority === filterPriority;
    return matchSearch && matchClient && matchStatus && matchPriority;
  });

  const statuses = ['not-started', 'in-progress', 'waiting-client', 'needs-review', 'approved', 'completed'];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="text-sm text-gray-400 mt-0.5">{filtered.length} projects</p>
        </div>
        <button onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-red-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-red-700 transition-colors shadow-sm">
          <Plus size={16} /> Add Project
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search projects..." value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white w-52" />
        </div>
        <select value={filterClient} onChange={(e) => setFilterClient(e.target.value)}
          className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white">
          <option value="all">All Clients</option>
          {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
          className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white">
          <option value="all">All Statuses</option>
          {statuses.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
        </select>
        <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}
          className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white">
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        {(filterClient !== 'all' || filterStatus !== 'all' || filterPriority !== 'all' || search) && (
          <button onClick={() => { setFilterClient('all'); setFilterStatus('all'); setFilterPriority('all'); setSearch(''); }}
            className="text-xs text-gray-400 hover:text-red-600 transition-colors underline">
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg mb-1">No projects found</p>
          <p className="text-sm">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {filtered.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              tasks={tasks.filter((t) => t.projectId === p.id)}
              client={clients.find((c) => c.id === p.clientId)}
              onEdit={setEditProject}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      <ProjectModal isOpen={showAdd} onClose={() => setShowAdd(false)} />
      <ProjectModal isOpen={!!editProject} onClose={() => setEditProject(null)} project={editProject} />
      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteProject(deleteTarget?.id)}
        title="Delete Project"
        message={`Delete "${deleteTarget?.name}"? All tasks in this project will also be deleted.`}
      />
    </div>
  );
}
