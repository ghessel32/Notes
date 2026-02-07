
import React, { useState, useEffect } from 'react';
import { X, Save, Calendar as CalendarIcon, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { Note } from '../types';

interface NoteEditorProps {
  note: Note;
  onSave: (note: Note) => void;
  onClose: () => void;
}

const NoteEditor: React.FC<NoteEditorProps> = ({ note, onSave, onClose }) => {
  const [content, setContent] = useState(note.content);
  const [date, setDate] = useState(note.date);

  useEffect(() => {
    setContent(note.content);
    setDate(note.date);
  }, [note]);

  const handleSave = () => {
    onSave({
      ...note,
      content,
      date
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300 p-0 md:p-4">
      <div className="bg-white dark:bg-slate-950 w-full max-w-4xl h-full md:max-h-[90vh] md:rounded-2xl shadow-2xl flex flex-col border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Editor Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-900 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Edited: {format(note.updatedAt, 'MMM dd, HH:mm')}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Scrollable Form Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-12">
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 dark:border-slate-900 pb-8">
              <div className="space-y-1">
                <h2 className="text-3xl font-bold text-slate-800 dark:text-white">
                  Entry for {format(new Date(date), 'MMMM do')}
                </h2>
                <p className="text-slate-400 dark:text-slate-500 text-sm">{format(new Date(date), 'EEEE, yyyy')}</p>
              </div>
              
              <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-900 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
                <CalendarIcon className="w-4 h-4 text-indigo-500" />
                <input 
                  type="date" 
                  className="bg-transparent border-none outline-none text-sm font-bold text-slate-700 dark:text-slate-200"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>

            <textarea 
              placeholder="What's on your mind today?"
              className="w-full min-h-[450px] bg-transparent border-none outline-none text-xl leading-relaxed text-slate-700 dark:text-slate-300 placeholder:text-slate-300 dark:placeholder:text-slate-800 resize-none font-medium"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              autoFocus
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-5 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900 flex justify-end">
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-3 rounded-xl font-bold shadow-xl shadow-indigo-500/25 transition-all active:scale-95 text-base"
          >
            <Save className="w-5 h-5" />
            Finish Entry
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteEditor;
