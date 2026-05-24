import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal.jsx';
import { useData } from '../../context/DataContext.jsx';

const DEFAULTS = {
  name: '', status: 'active', priority: 'medium',
  notes: '', brandVoice: '', postingSchedule: '',
  contentIdeas: '', driveLink: '', canvaLink: '',
  meetingNotes: '', pendingApprovals: '',
};

export function ClientModal({ isOpen, onClose, client }) {
  const { addClient, updateClient } = useData();
  const [form, setForm] = useState(DEFAULTS);

  useEffect(() => {
    setForm(client ? { ...DEFAULTS, ...client } : DEFAULTS);
  }, [client, isOpen]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const field = (label, key, type = 'text', placeholder = '') => (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => set(key, e.target.value)}
        placeholder={placeholder}
        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
      />
    </div>
  );
  const textarea = (label, key, placeholder = '') => (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
      <textarea
        value={form[key]}
        onChange={(e) => set(key, e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
      />
    </div>
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (client) updateClient(client.id, form);
    else addClient(form);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={client ? 'Edit Client' : 'Add Client'} size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {field('Client Name *', 'name', 'text', 'e.g. PHC360')}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Status</label>
            <select value={form.status} onChange={(e) => set('status', e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500">
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Priority</label>
          <div className="flex gap-2">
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
        {textarea('General Notes', 'notes', 'Key info, goals, context...')}
        {textarea('Brand Voice', 'brandVoice', 'Professional, approachable, energetic...')}
        {field('Posting Schedule', 'postingSchedule', 'text', 'e.g. Mon, Wed, Fri')}
        {textarea('Content Ideas', 'contentIdeas', 'Ideas, themes, recurring series...')}
        <div className="grid grid-cols-2 gap-4">
          {field('Google Drive Link', 'driveLink', 'url', 'https://drive.google.com/...')}
          {field('Canva Link', 'canvaLink', 'url', 'https://canva.com/...')}
        </div>
        {textarea('Meeting Notes', 'meetingNotes', 'Notes from client calls/meetings...')}
        {textarea('Pending Approvals', 'pendingApprovals', 'Items waiting on client sign-off...')}
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose}
            className="flex-1 border border-gray-200 text-gray-600 rounded-lg py-2.5 text-sm font-medium hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button type="submit"
            className="flex-1 bg-red-600 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-red-700 transition-colors">
            {client ? 'Save Changes' : 'Add Client'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
