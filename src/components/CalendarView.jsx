import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';
import { PriorityDot, StatusBadge } from './ui/Badge.jsx';
import { PRIORITY_DOT, STATUS_LABELS, isOverdue } from '../utils/helpers.js';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function DayCell({ date, items, clients, projects, today, isCurrentMonth }) {
  const [expanded, setExpanded] = useState(false);
  const isToday = date && today &&
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate();

  if (!date) return <div className="bg-gray-50/50 border border-gray-50 rounded-xl" />;

  const visible = expanded ? items : items.slice(0, 3);
  const overflow = items.length - 3;

  return (
    <div className={`border rounded-xl p-2 min-h-[100px] transition-colors ${
      isToday ? 'border-red-400 bg-red-50/30' : 'border-gray-100 bg-white hover:border-gray-200'
    } ${!isCurrentMonth ? 'opacity-40' : ''}`}>
      <div className={`text-xs font-semibold mb-1.5 w-6 h-6 flex items-center justify-center rounded-full ${
        isToday ? 'bg-red-600 text-white' : 'text-gray-500'
      }`}>
        {date.getDate()}
      </div>
      <div className="space-y-0.5">
        {visible.map((item, i) => {
          const client = clients.find((c) => c.id === item.clientId);
          const dotColor = PRIORITY_DOT[item.priority] || 'bg-gray-400';
          const over = item.dueDate && isOverdue(item.dueDate) && !(item.completed || item.status === 'done');
          return (
            <div key={item.id + i}
              className={`flex items-center gap-1.5 px-1.5 py-0.5 rounded text-xs cursor-default ${over ? 'bg-red-50' : 'bg-gray-50 hover:bg-gray-100'}`}
              title={`${item.title}${client ? ` — ${client.name}` : ''}`}>
              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dotColor}`} />
              <span className={`truncate ${item.completed ? 'line-through text-gray-300' : over ? 'text-red-700' : 'text-gray-700'}`}>
                {item.title}
              </span>
            </div>
          );
        })}
        {!expanded && overflow > 0 && (
          <button onClick={() => setExpanded(true)}
            className="text-xs text-gray-400 hover:text-red-600 pl-1 transition-colors">
            +{overflow} more
          </button>
        )}
        {expanded && overflow > 0 && (
          <button onClick={() => setExpanded(false)}
            className="text-xs text-gray-400 hover:text-red-600 pl-1 transition-colors">
            Show less
          </button>
        )}
      </div>
    </div>
  );
}

export default function CalendarView({ navigate }) {
  const { tasks, projects, clients } = useData();
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [showType, setShowType] = useState('tasks');

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  // Build calendar grid
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();

  const cells = [];
  // Leading cells from prev month
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ date: new Date(year, month - 1, daysInPrev - i), isCurrentMonth: false });
  }
  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: new Date(year, month, d), isCurrentMonth: true });
  }
  // Trailing cells
  const trailing = 42 - cells.length;
  for (let d = 1; d <= trailing; d++) {
    cells.push({ date: new Date(year, month + 1, d), isCurrentMonth: false });
  }

  const getItemsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    if (showType === 'tasks') {
      return tasks.filter((t) => t.dueDate === dateStr);
    } else {
      return projects.filter((p) => p.dueDate === dateStr);
    }
  };

  // Count overdue + today
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const overdueItems = tasks.filter((t) => t.dueDate && !t.completed && new Date(t.dueDate + 'T00:00:00') < today);
  const todayItems = tasks.filter((t) => {
    if (!t.dueDate) return false;
    const d = new Date(t.dueDate + 'T00:00:00');
    return d.getTime() === today.getTime();
  });

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {overdueItems.length > 0 && <span className="text-red-500 font-medium">{overdueItems.length} overdue · </span>}
            {todayItems.length} due today
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-gray-100 rounded-xl p-0.5">
            <button onClick={() => setShowType('tasks')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${showType === 'tasks' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}>
              Tasks
            </button>
            <button onClick={() => setShowType('projects')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${showType === 'projects' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}>
              Projects
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
              <ChevronLeft size={18} />
            </button>
            <h2 className="text-base font-semibold text-gray-900 w-40 text-center">
              {MONTHS[month]} {year}
            </h2>
            <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
          <button onClick={() => { setYear(now.getFullYear()); setMonth(now.getMonth()); }}
            className="px-3 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            Today
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500" /><span className="text-xs text-gray-500">High priority</span></div>
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-400" /><span className="text-xs text-gray-500">Medium priority</span></div>
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-gray-400" /><span className="text-xs text-gray-500">Low priority</span></div>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {DAYS.map((d) => (
          <div key={d} className="text-xs font-semibold text-gray-400 text-center py-1">{d}</div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {cells.map((cell, i) => (
          <DayCell
            key={i}
            date={cell.date}
            items={getItemsForDate(cell.date)}
            clients={clients}
            projects={projects}
            today={today}
            isCurrentMonth={cell.isCurrentMonth}
          />
        ))}
      </div>
    </div>
  );
}
