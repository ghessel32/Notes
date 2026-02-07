
import React, { useMemo } from 'react';
import { format, parseISO, startOfMonth } from 'date-fns';
import { Note } from '../types';
import NoteCard from './NoteCard';

interface GroupedViewProps {
  notes: Note[];
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

const GroupedView: React.FC<GroupedViewProps> = ({ notes, onEdit, onDelete }) => {
  const grouped = useMemo(() => {
    const groups: Record<string, Note[]> = {};
    notes.forEach(note => {
      const monthKey = format(startOfMonth(parseISO(note.date)), 'MMMM yyyy');
      if (!groups[monthKey]) groups[monthKey] = [];
      groups[monthKey].push(note);
    });
    return Object.entries(groups).sort((a, b) => {
      return new Date(b[1][0].date).getTime() - new Date(a[1][0].date).getTime();
    });
  }, [notes]);

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-left-4 duration-500">
      {grouped.map(([month, monthNotes]) => (
        <section key={month}>
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white whitespace-nowrap">{month}</h2>
            <div className="h-[1px] w-full bg-slate-100 dark:bg-slate-900"></div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">
              {monthNotes.length} Entries
            </span>
          </div>
          <div className="flex flex-col gap-4">
            {monthNotes.map(note => (
              <NoteCard 
                key={note.id} 
                note={note} 
                onClick={() => onEdit(note)} 
                onDelete={(e) => { e.stopPropagation(); onDelete(note.id); }} 
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default GroupedView;
