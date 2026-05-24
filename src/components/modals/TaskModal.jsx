import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal.jsx';
import { useData } from '../../context/DataContext.jsx';
import { TASK_TYPES, STATUS_LABELS, todayStr } from '../../utils/helpers.js';

const TASK_STATUSES = ['backlog', 'todo', 'in-progress', 'waiting-client', 'needs-review', 'done'];

const DEFAULTS = {
  clientId: '', projectId: '', title: '', type: TASK_TYPES[0],
  status: 'todo', priority: 'medium', dueDate: todayStr(),
  notes: '', links: '', completed: false,
};

export function TaskModal({ isOpen, onClose, task, defaultClientId, defaultProjectId, defaultStatus }) {
  const { clients, projects, addTask, updateTask } = useData();
  const [form, setForm] = useState(DEFAULTS);

  useEffect(() => {
    if (task) {
      setForm({ ...DEFAULTS, ...task });
    } else {
      setForm({
        ...DEFAULTS,
        clientId: defaultClientId || (clients[0]?.id || ''),
        projectId: defaultProjectId || '',
        status: defaultStatus || 'todo',
        dueDate: todayStr(),
      });
    }
  }, [task, isOpen, defaultClientId, defaultProjectId, defaultStatus, clients]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const clientProjects = projects.filter((p) => p.clientId === form.clientId);

  const handleClientChange = (clientId) => {
    const firstProject = projects.find((p) => p.clientId === clientId);
    set('clientId', clientId);
    set('projectId', firstProject?.id || '');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (task) updateTask(task.id, form);
    else addTask(form);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={task ? 'Edit Task' : 'Add Task'} size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Task Title *</label>
          <input type="text" value={form.title} onChange={(e) => set('title', e.target.value)}
            placeholder="e.g. Write captions for Week 1 posts"
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Client</label>
            <select value={form.clientId} onChange={(e) => handleClientChange(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500">
              <option value="">No client</option>
              {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Project</label>
            <select value={form.projectId} onChange={(e) => set('projectId', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500">
              <option value="">No project</option>
              {clientProjects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Task Type</label>
            <select value={form.type} onChange={(e) => set('type', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500">
              {TASK_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Status</label>
            <select value={form.status} onChange={(e) => set('status', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500">
              {TASK_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Due Date</label>
            <input type="date" value={form.dueDate} onChange={(e) => set('dueDate', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Priority</label>
            <div className="flex gap-2 mt-1">
              {['high', 'medium', 'low'].map((p) => (
                <button key={p} type="button" onClick={() => set('priority', p)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-colors ${form.priority === p
                    ? p === 'high' ? 'bg-red-600 text-white border-red-600' : p === 'medium' ? 'bg-amber-500 text-white border-amber-500' : 'bg-gray-600 text-white border-gray-600'
                    : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'}`}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Notes</label>
          <textarea value={form.notes} onChange={(e) => set('notes', e.target.value)}
            placeholder="Any important notes..."
            rows={2}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Links / Attachments</label>
          <input type="text" value={form.links} onChange={(e) => set('links', e.target.value)}
            placeholder="Drive, Canva, Notion links..."
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500" />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose}
            className="flex-1 border border-gray-200 text-gray-600 rounded-lg py-2.5 text-sm font-medium hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button type="submit"
            className="flex-1 bg-red-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-red-700 transition-colors">
            {task ? 'Save Changes' : 'Add Task'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
