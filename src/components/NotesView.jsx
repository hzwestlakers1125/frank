import React, { useState, useEffect } from 'react';
import { ExternalLink, Save, Check } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';
import { PriorityBadge } from './ui/Badge.jsx';

export default function NotesView({ navigate, params }) {
  const { clients, updateClient } = useData();
  const [selectedId, setSelectedId] = useState(params?.clientId || clients[0]?.id || null);
  const [form, setForm] = useState({});
  const [saved, setSaved] = useState(false);

  const selected = clients.find((c) => c.id === selectedId);

  useEffect(() => {
    if (selected) {
      setForm({
        notes: selected.notes || '',
        brandVoice: selected.brandVoice || '',
        postingSchedule: selected.postingSchedule || '',
        contentIdeas: selected.contentIdeas || '',
        driveLink: selected.driveLink || '',
        canvaLink: selected.canvaLink || '',
        meetingNotes: selected.meetingNotes || '',
        pendingApprovals: selected.pendingApprovals || '',
      });
    }
  }, [selectedId, clients]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!selected) return;
    updateClient(selected.id, form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const Textarea = ({ label, k, placeholder, rows = 4 }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{label}</label>
      <textarea
        value={form[k] || ''}
        onChange={(e) => set(k, e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 resize-y bg-white placeholder-gray-300"
      />
    </div>
  );

  const LinkField = ({ label, k, placeholder }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          value={form[k] || ''}
          onChange={(e) => set(k, e.target.value)}
          placeholder={placeholder}
          className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 bg-white placeholder-gray-300"
        />
        {form[k] && (
          <a href={form[k]} target="_blank" rel="noreferrer"
            className="px-3 py-2.5 bg-gray-100 border border-gray-200 rounded-xl text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-colors flex items-center">
            <ExternalLink size={15} />
          </a>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-64 border-r border-gray-100 bg-white flex flex-col flex-shrink-0">
        <div className="px-4 py-4 border-b border-gray-100">
          <h1 className="text-base font-bold text-gray-900">Client Notes</h1>
          <p className="text-xs text-gray-400 mt-0.5">Select a client to view and edit</p>
        </div>
        <div className="flex-1 overflow-y-auto">
          {clients.map((c) => {
            const statusColor = { active: 'bg-green-400', paused: 'bg-amber-400', completed: 'bg-gray-400' };
            return (
              <button
                key={c.id}
                onClick={() => { setSelectedId(c.id); setSaved(false); }}
                className={`w-full text-left px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors ${
                  selectedId === c.id ? 'bg-red-50 border-l-2 border-l-red-600' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${statusColor[c.status] || 'bg-gray-400'}`} />
                  <span className="font-medium text-sm text-gray-900 truncate">{c.name}</span>
                </div>
                <div className="mt-1 ml-4">
                  <PriorityBadge priority={c.priority} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Notes editor */}
      {selected ? (
        <div className="flex-1 overflow-auto">
          <div className="px-8 py-6 border-b border-gray-100 bg-white sticky top-0 z-10 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{selected.name}</h2>
              <p className="text-sm text-gray-400 mt-0.5">Notes & client information</p>
            </div>
            <button
              onClick={handleSave}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-sm ${
                saved ? 'bg-green-600 text-white' : 'bg-red-600 text-white hover:bg-red-700'
              }`}
            >
              {saved ? <Check size={15} /> : <Save size={15} />}
              {saved ? 'Saved!' : 'Save Notes'}
            </button>
          </div>

          <div className="px-8 py-6 max-w-3xl space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <Textarea label="General Notes" k="notes" placeholder="Key context, goals, pain points, anything important..." rows={5} />
              <Textarea label="Brand Voice" k="brandVoice" placeholder="Tone, personality, words to use or avoid..." rows={5} />
            </div>

            <Textarea label="Content Ideas" k="contentIdeas" placeholder="Series ideas, upcoming campaigns, recurring themes, specific requests..." rows={4} />

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Posting Schedule</label>
              <input
                type="text"
                value={form.postingSchedule || ''}
                onChange={(e) => set('postingSchedule', e.target.value)}
                placeholder="e.g. Mon, Wed, Fri — 3x per week"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <LinkField label="Google Drive" k="driveLink" placeholder="https://drive.google.com/..." />
              <LinkField label="Canva" k="canvaLink" placeholder="https://canva.com/..." />
            </div>

            <Textarea label="Meeting Notes" k="meetingNotes" placeholder="Notes from client calls, meetings, and check-ins..." rows={5} />
            <Textarea label="Pending Approvals" k="pendingApprovals" placeholder="Items waiting on client feedback or sign-off..." rows={3} />

            <div className="pb-8">
              <button
                onClick={handleSave}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-colors ${
                  saved ? 'bg-green-600 text-white' : 'bg-red-600 text-white hover:bg-red-700'
                }`}
              >
                {saved ? <Check size={15} /> : <Save size={15} />}
                {saved ? 'Saved!' : 'Save Notes'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-gray-400">
          <div className="text-center">
            <p className="text-4xl mb-3">📝</p>
            <p className="text-sm">Select a client to view their notes</p>
          </div>
        </div>
      )}
    </div>
  );
}
