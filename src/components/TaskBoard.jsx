import React, { useState } from 'react';
import { DndContext, useDroppable, useDraggable, DragOverlay, closestCenter } from '@dnd-kit/core';
import { Plus, Search, Edit2, Trash2, Download, GripVertical, Check, ExternalLink } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';
import { PriorityBadge, StatusBadge, PriorityDot } from './ui/Badge.jsx';
import { TaskModal } from './modals/TaskModal.jsx';
import { ConfirmModal } from './ui/Modal.jsx';
import { TASK_COLUMNS, formatDateShort, isOverdue, exportToCSV } from '../utils/helpers.js';

function TaskCard({ task, client, project, onEdit, onDelete, isDragOverlay }) {
  const { updateTask } = useData();
  const [confirmDel, setConfirmDel] = useState(false);
  const overdue = isOverdue(task.dueDate) && !task.completed;

  return (
    <>
      <div className={`bg-white rounded-xl border p-3 shadow-sm group transition-all select-none ${
        isDragOverlay ? 'shadow-lg rotate-1 scale-105' : 'hover:shadow-md'
      } ${overdue ? 'border-red-200' : 'border-gray-100'}`}>
        <div className="flex items-start gap-2 mb-2">
          <button
            onClick={(e) => { e.stopPropagation(); updateTask(task.id, { completed: !task.completed, status: task.completed ? 'todo' : 'done' }); }}
            className={`mt-0.5 w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center transition-colors ${task.completed ? 'bg-green-500 border-green-500' : 'border-gray-300 hover:border-green-400'}`}
          >
            {task.completed && <Check size={9} className="text-white" />}
          </button>
          <p className={`text-sm font-medium leading-tight flex-1 min-w-0 ${task.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
            {task.title}
          </p>
        </div>

        {client && (
          <p className="text-xs text-gray-500 mb-1.5 ml-6 truncate">
            {client.name}{project ? ` · ${project.name}` : ''}
          </p>
        )}

        {task.type && (
          <span className="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md ml-6">{task.type}</span>
        )}

        <div className="flex items-center justify-between mt-2.5 ml-6">
          <PriorityBadge priority={task.priority} />
          {task.dueDate && (
            <span className={`text-xs font-medium ${overdue ? 'text-red-600' : 'text-gray-400'}`}>
              {overdue ? '⚠ ' : ''}{formatDateShort(task.dueDate)}
            </span>
          )}
        </div>

        {task.notes && (
          <p className="text-xs text-gray-400 mt-2 ml-6 line-clamp-1">{task.notes}</p>
        )}

        {task.links && (
          <a href={task.links} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1 text-xs text-blue-500 hover:text-blue-700 mt-1.5 ml-6">
            <ExternalLink size={11} /> Link
          </a>
        )}

        {!isDragOverlay && (
          <div className="flex gap-1 mt-2.5 ml-6 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={(e) => { e.stopPropagation(); onEdit(task); }}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-700 px-2 py-1 hover:bg-gray-100 rounded-lg transition-colors">
              <Edit2 size={11} /> Edit
            </button>
            <button onClick={(e) => { e.stopPropagation(); setConfirmDel(true); }}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-600 px-2 py-1 hover:bg-red-50 rounded-lg transition-colors">
              <Trash2 size={11} /> Delete
            </button>
          </div>
        )}
      </div>
      <ConfirmModal isOpen={confirmDel} onClose={() => setConfirmDel(false)}
        onConfirm={() => onDelete(task.id)}
        title="Delete Task" message={`Delete "${task.title}"?`} />
    </>
  );
}

function DraggableTaskCard({ task, client, project, onEdit, onDelete }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id: task.id });
  return (
    <div ref={setNodeRef} style={{ opacity: isDragging ? 0.4 : 1 }} className="touch-none">
      <div {...listeners} {...attributes} className="cursor-grab active:cursor-grabbing">
        <TaskCard task={task} client={client} project={project} onEdit={onEdit} onDelete={onDelete} />
      </div>
    </div>
  );
}

function Column({ colId, label, color, tasks, clients, projects, onEdit, onDelete, onAddTask, isOver }) {
  const { setNodeRef } = useDroppable({ id: colId });
  return (
    <div ref={setNodeRef}
      className={`flex flex-col w-64 flex-shrink-0 rounded-2xl transition-colors ${isOver ? 'bg-red-50 ring-2 ring-red-300' : 'bg-gray-50'}`}>
      <div className={`flex items-center justify-between px-3 py-3 border-b-2 ${color}`}>
        <div className="flex items-center gap-2">
          <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide">{label}</h3>
          <span className="bg-white text-gray-600 text-xs rounded-full px-1.5 py-0.5 font-medium min-w-[20px] text-center shadow-sm">
            {tasks.length}
          </span>
        </div>
        <button onClick={() => onAddTask(colId)}
          className="w-5 h-5 rounded-md bg-white shadow-sm flex items-center justify-center text-gray-400 hover:text-red-600 transition-colors">
          <Plus size={12} />
        </button>
      </div>
      <div className="flex-1 p-2 space-y-2 overflow-y-auto min-h-[200px]">
        {tasks.map((t) => (
          <DraggableTaskCard
            key={t.id}
            task={t}
            client={clients.find((c) => c.id === t.clientId)}
            project={projects.find((p) => p.id === t.projectId)}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
        {tasks.length === 0 && (
          <div className="text-center pt-8 pb-4">
            <p className="text-xs text-gray-300">Drop tasks here</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TaskBoard({ navigate, params }) {
  const { clients, projects, tasks, updateTask, deleteTask } = useData();
  const [search, setSearch] = useState('');
  const [filterClient, setFilterClient] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [editTask, setEditTask] = useState(null);
  const [addModal, setAddModal] = useState(false);
  const [addColumnDefault, setAddColumnDefault] = useState('todo');
  const [activeTaskId, setActiveTaskId] = useState(null);
  const [overId, setOverId] = useState(null);

  const types = [...new Set(tasks.map((t) => t.type).filter(Boolean))];

  const filtered = tasks.filter((t) => {
    const client = clients.find((c) => c.id === t.clientId);
    const matchSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      client?.name.toLowerCase().includes(search.toLowerCase());
    const matchClient = filterClient === 'all' || t.clientId === filterClient;
    const matchType = filterType === 'all' || t.type === filterType;
    const matchPriority = filterPriority === 'all' || t.priority === filterPriority;
    return matchSearch && matchClient && matchType && matchPriority;
  });

  const getColumnTasks = (colId) =>
    filtered.filter((t) => t.status === colId).sort((a, b) => {
      const pri = { high: 0, medium: 1, low: 2 };
      return (pri[a.priority] ?? 1) - (pri[b.priority] ?? 1);
    });

  const handleDragStart = (e) => setActiveTaskId(e.active.id);
  const handleDragOver = (e) => setOverId(e.over?.id || null);
  const handleDragEnd = (e) => {
    const { active, over } = e;
    setActiveTaskId(null);
    setOverId(null);
    if (!over) return;
    const colIds = TASK_COLUMNS.map((c) => c.id);
    if (colIds.includes(over.id)) {
      updateTask(active.id, { status: over.id });
    }
  };

  const activeTask = tasks.find((t) => t.id === activeTaskId);
  const openAdd = (colId) => {
    setAddColumnDefault(colId);
    setAddModal(true);
  };

  const doneCount = tasks.filter((t) => t.completed || t.status === 'done').length;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-8 py-5 border-b border-gray-100 bg-white flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Task Board</h1>
            <p className="text-sm text-gray-400 mt-0.5">{filtered.length} tasks · {doneCount} completed</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => exportToCSV(tasks, clients, projects)}
              className="flex items-center gap-2 border border-gray-200 text-gray-600 px-3 py-2 rounded-xl text-sm hover:bg-gray-50 transition-colors"
            >
              <Download size={15} /> Export CSV
            </button>
            <button onClick={() => openAdd('todo')}
              className="flex items-center gap-2 bg-red-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-red-700 transition-colors shadow-sm">
              <Plus size={16} /> Add Task
            </button>
          </div>
        </div>
        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search tasks..." value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white w-48" />
          </div>
          <select value={filterClient} onChange={(e) => setFilterClient(e.target.value)}
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white">
            <option value="all">All Clients</option>
            {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white">
            <option value="all">All Types</option>
            {types.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white">
            <option value="all">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          {(filterClient !== 'all' || filterType !== 'all' || filterPriority !== 'all' || search) && (
            <button onClick={() => { setFilterClient('all'); setFilterType('all'); setFilterPriority('all'); setSearch(''); }}
              className="text-xs text-gray-400 hover:text-red-600 transition-colors underline">
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Board */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden p-6">
        <DndContext
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 h-full min-w-max">
            {TASK_COLUMNS.map(({ id, label, color }) => (
              <Column
                key={id}
                colId={id}
                label={label}
                color={color}
                tasks={getColumnTasks(id)}
                clients={clients}
                projects={projects}
                onEdit={setEditTask}
                onDelete={deleteTask}
                onAddTask={openAdd}
                isOver={overId === id}
              />
            ))}
          </div>
          <DragOverlay>
            {activeTask && (
              <TaskCard
                task={activeTask}
                client={clients.find((c) => c.id === activeTask.clientId)}
                project={projects.find((p) => p.id === activeTask.projectId)}
                onEdit={() => {}}
                onDelete={() => {}}
                isDragOverlay
              />
            )}
          </DragOverlay>
        </DndContext>
      </div>

      <TaskModal isOpen={addModal} onClose={() => setAddModal(false)} defaultStatus={addColumnDefault} />
      <TaskModal isOpen={!!editTask} onClose={() => setEditTask(null)} task={editTask} />
    </div>
  );
}
