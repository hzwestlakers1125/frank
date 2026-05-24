export const generateId = () =>
  Math.random().toString(36).substr(2, 9) + Date.now().toString(36);

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const formatDateShort = (dateStr) => {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });
};

export const isOverdue = (dateStr) => {
  if (!dateStr) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(dateStr + 'T00:00:00') < today;
};

export const isToday = (dateStr) => {
  if (!dateStr) return false;
  const today = new Date();
  const d = new Date(dateStr + 'T00:00:00');
  return (
    today.getFullYear() === d.getFullYear() &&
    today.getMonth() === d.getMonth() &&
    today.getDate() === d.getDate()
  );
};

export const todayStr = () => new Date().toISOString().split('T')[0];

export const addDays = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().split('T')[0];
};

export const PRIORITY_COLORS = {
  high: 'bg-red-100 text-red-700 border-red-200',
  medium: 'bg-amber-100 text-amber-700 border-amber-200',
  low: 'bg-gray-100 text-gray-600 border-gray-200',
};

export const PRIORITY_DOT = {
  high: 'bg-red-500',
  medium: 'bg-amber-400',
  low: 'bg-gray-400',
};

export const STATUS_COLORS = {
  'not-started': 'bg-gray-100 text-gray-600',
  'in-progress': 'bg-blue-100 text-blue-700',
  'waiting-client': 'bg-amber-100 text-amber-700',
  'needs-review': 'bg-purple-100 text-purple-700',
  approved: 'bg-green-100 text-green-700',
  completed: 'bg-green-100 text-green-700',
  backlog: 'bg-gray-100 text-gray-500',
  todo: 'bg-sky-100 text-sky-700',
  done: 'bg-green-100 text-green-700',
};

export const STATUS_LABELS = {
  'not-started': 'Not Started',
  'in-progress': 'In Progress',
  'waiting-client': 'Waiting on Client',
  'needs-review': 'Needs Review',
  approved: 'Approved',
  completed: 'Completed',
  backlog: 'Backlog',
  todo: 'To Do',
  done: 'Done',
};

export const TASK_TYPES = [
  'Research', 'Script writing', 'Filming', 'Editing',
  'Caption writing', 'Graphic design', 'Posting', 'Ads',
  'Reporting', 'Client communication', 'Strategy',
];

export const PROJECT_TYPES = [
  'Monthly content calendar', 'Short-form video batch', 'Carousel posts',
  'Static graphics', 'Google Ads', 'Meta Ads', 'Website updates',
  'Email newsletter', 'Landing page', 'Strategy deck', 'Event coverage',
];

export const PROJECT_STATUSES = [
  'not-started', 'in-progress', 'waiting-client', 'needs-review', 'approved', 'completed',
];

export const TASK_COLUMNS = [
  { id: 'backlog', label: 'Backlog', color: 'border-gray-300' },
  { id: 'todo', label: 'To Do', color: 'border-sky-400' },
  { id: 'in-progress', label: 'In Progress', color: 'border-blue-500' },
  { id: 'waiting-client', label: 'Waiting on Client', color: 'border-amber-400' },
  { id: 'needs-review', label: 'Needs Review', color: 'border-purple-500' },
  { id: 'done', label: 'Done', color: 'border-green-500' },
];

export const exportToCSV = (tasks, clients, projects) => {
  const headers = ['Title', 'Client', 'Project', 'Type', 'Status', 'Priority', 'Due Date', 'Completed'];
  const rows = tasks.map((t) => {
    const client = clients.find((c) => c.id === t.clientId);
    const project = projects.find((p) => p.id === t.projectId);
    return [
      t.title,
      client?.name || '',
      project?.name || '',
      t.type || '',
      STATUS_LABELS[t.status] || t.status,
      t.priority,
      t.dueDate || '',
      t.completed ? 'Yes' : 'No',
    ];
  });
  const csv = [headers, ...rows]
    .map((r) => r.map((f) => `"${String(f).replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `frankly-tasks-${todayStr()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};
