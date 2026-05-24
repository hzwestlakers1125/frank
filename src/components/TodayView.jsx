import React, { useState } from 'react';
import { Pin, PinOff, AlertTriangle, Clock, Zap, Loader, HelpCircle, Plus, Check } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';
import { PriorityBadge, StatusBadge } from './ui/Badge.jsx';
import { TaskModal } from './modals/TaskModal.jsx';
import { formatDateShort, isOverdue, isToday } from '../utils/helpers.js';

function TaskRow({ task, client, project, navigate, showPin }) {
  const { updateTask, deleteTask, togglePin, pinnedTaskIds } = useData();
  const [editOpen, setEditOpen] = useState(false);
  const isPinned = pinnedTaskIds.includes(task.id);
  const overdue = isOverdue(task.dueDate);

  return (
    <>
      <div className={`flex items-start gap-3 p-3 rounded-xl border transition-colors hover:bg-gray-50 group ${overdue ? 'border-red-100 bg-red-50/30' : 'border-gray-100 bg-white'}`}>
        <button
          onClick={() => updateTask(task.id, { completed: !task.completed, status: task.completed ? 'todo' : 'done' })}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${task.completed ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-green-400'}`}
        >
          {task.completed && <Check size={11} className="text-white" />}
        </button>
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium ${task.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
            {task.title}
          </p>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            {client && <span className="text-xs text-gray-500">{client.name}</span>}
            {project && <span className="text-xs text-gray-400">· {project.name}</span>}
            {task.type && <span className="text-xs text-gray-400">· {task.type}</span>}
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {task.dueDate && (
            <span className={`text-xs font-medium ${overdue ? 'text-red-600' : 'text-gray-500'}`}>
              {overdue ? '⚠ ' : ''}{formatDateShort(task.dueDate)}
            </span>
          )}
          <PriorityBadge priority={task.priority} />
          {showPin && (
            <button
              onClick={() => togglePin(task.id)}
              className={`p-1 rounded-lg transition-colors ${isPinned ? 'text-red-600 bg-red-50' : 'text-gray-300 hover:text-gray-500 opacity-0 group-hover:opacity-100'}`}
              title={isPinned ? 'Unpin' : 'Pin to Top 3'}
            >
              {isPinned ? <Pin size={14} /> : <PinOff size={14} />}
            </button>
          )}
          <button
            onClick={() => setEditOpen(true)}
            className="text-xs text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity px-2 py-1 hover:bg-gray-100 rounded-lg"
          >
            Edit
          </button>
        </div>
      </div>
      <TaskModal isOpen={editOpen} onClose={() => setEditOpen(false)} task={task} />
    </>
  );
}

function Section({ title, icon: Icon, tasks, clients, projects, navigate, color, showPin, emptyText }) {
  if (tasks.length === 0) return null;
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <Icon size={16} className={color} />
        <h2 className="text-sm font-semibold text-gray-700">{title}</h2>
        <span className="text-xs text-gray-400 bg-gray-100 rounded-full px-2 py-0.5">{tasks.length}</span>
      </div>
      <div className="space-y-2">
        {tasks.map((t) => (
          <TaskRow
            key={t.id}
            task={t}
            client={clients.find((c) => c.id === t.clientId)}
            project={projects.find((p) => p.id === t.projectId)}
            navigate={navigate}
            showPin={showPin}
          />
        ))}
      </div>
    </div>
  );
}

export default function TodayView({ navigate }) {
  const { tasks, clients, projects, pinnedTaskIds, togglePin } = useData();
  const [showModal, setShowModal] = useState(false);

  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const active = tasks.filter((t) => !t.completed && t.status !== 'done');

  const overdue = active.filter((t) => t.dueDate && new Date(t.dueDate + 'T00:00:00') < now);
  const dueToday = active.filter((t) => isToday(t.dueDate) && !isOverdue(t.dueDate));
  const inProgress = active.filter((t) => t.status === 'in-progress' && !isOverdue(t.dueDate) && !isToday(t.dueDate));
  const waiting = active.filter((t) => t.status === 'waiting-client' && !isOverdue(t.dueDate) && !isToday(t.dueDate));
  const highPriority = active.filter((t) =>
    t.priority === 'high' &&
    !isOverdue(t.dueDate) &&
    !isToday(t.dueDate) &&
    t.status !== 'in-progress' &&
    t.status !== 'waiting-client'
  );

  const pinnedTasks = pinnedTaskIds
    .map((id) => tasks.find((t) => t.id === id))
    .filter(Boolean);

  const dateStr = new Date().toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="p-8 max-w-3xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-sm text-gray-400 mb-1">{dateStr}</p>
          <h1 className="text-2xl font-bold text-gray-900">Today's Focus</h1>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-red-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-red-700 transition-colors"
        >
          <Plus size={16} />
          Quick Add Task
        </button>
      </div>

      {/* Top 3 */}
      <div className="mb-8 bg-gray-900 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Zap size={16} className="text-red-500" />
          <h2 className="text-sm font-semibold text-white">Top 3 Priorities Today</h2>
          <span className="text-xs text-gray-500">{pinnedTasks.length}/3 pinned</span>
        </div>
        {pinnedTasks.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">
            Pin up to 3 tasks using the 📌 icon on any task below
          </p>
        ) : (
          <div className="space-y-2">
            {pinnedTasks.map((t, i) => {
              const client = clients.find((c) => c.id === t.clientId);
              const project = projects.find((p) => p.id === t.projectId);
              return (
                <div key={t.id} className="flex items-center gap-3 bg-gray-800 rounded-xl p-3">
                  <span className="text-gray-500 text-sm font-bold w-4">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white">{t.title}</p>
                    {client && <p className="text-xs text-gray-400 mt-0.5">{client.name}{project ? ` · ${project.name}` : ''}</p>}
                  </div>
                  <PriorityBadge priority={t.priority} />
                  <button onClick={() => togglePin(t.id)} className="text-gray-500 hover:text-red-400 transition-colors">
                    <Pin size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {overdue.length === 0 && dueToday.length === 0 && inProgress.length === 0 && waiting.length === 0 && highPriority.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-4">✅</p>
          <p className="text-lg font-medium text-gray-600">You're all caught up!</p>
          <p className="text-sm mt-1">No urgent tasks right now.</p>
        </div>
      )}

      <Section title="Overdue" icon={AlertTriangle} tasks={overdue} clients={clients} projects={projects} navigate={navigate} color="text-red-500" showPin={true} />
      <Section title="Due Today" icon={Clock} tasks={dueToday} clients={clients} projects={projects} navigate={navigate} color="text-amber-500" showPin={true} />
      <Section title="In Progress" icon={Loader} tasks={inProgress} clients={clients} projects={projects} navigate={navigate} color="text-blue-500" showPin={true} />
      <Section title="Waiting on Client" icon={HelpCircle} tasks={waiting} clients={clients} projects={projects} navigate={navigate} color="text-amber-400" showPin={true} />
      <Section title="High Priority" icon={Zap} tasks={highPriority} clients={clients} projects={projects} navigate={navigate} color="text-purple-500" showPin={true} />

      <TaskModal isOpen={showModal} onClose={() => setShowModal(false)} task={null} />
    </div>
  );
}
