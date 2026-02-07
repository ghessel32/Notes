
import React from 'react';
import { format, parseISO } from 'date-fns';
import { Trash2, Calendar } from 'lucide-react';
import { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onClick: () => void;
  onDelete: (e: React.MouseEvent) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onClick, onDelete }) => {
  const preview = note.content.length > 200 ? note.content.substring(0, 200) + '...' : note.content;
  const parsedDate = parseISO(note.date);
  
  return (
    <div 
      onClick={onClick}
      className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 hover:border-indigo-500 dark:hover:border-indigo-400 hover:shadow-md transition-all cursor-pointer flex flex-col md:flex-row gap-4 items-start md:items-center"
    >
      {/* Date Indicator */}
      <div className="flex flex-row md:flex-col items-center justify-center md:min-w-[80px] text-center gap-2 md:gap-0">
        <span className="text-2xl font-bold text-slate-800 dark:text-white leading-none">
          {format(parsedDate, 'dd')}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          {format(parsedDate, 'MMM yy')}
        </span>
      </div>

      <div className="h-[1px] md:h-12 w-full md:w-[1px] bg-slate-100 dark:bg-slate-800 hidden md:block"></div>

      {/* Content Preview */}
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-semibold text-slate-400 dark:text-slate-500 mb-1 flex items-center gap-2">
          <Calendar className="w-3 h-3" />
          {format(parsedDate, 'EEEE, MMMM do')}
        </h3>
        <p className="text-slate-700 dark:text-slate-300 line-clamp-2 leading-relaxed text-base">
          {preview || <span className="italic opacity-40">No content entered...</span>}
        </p>
      </div>

      <button 
        onClick={onDelete}
        className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg md:opacity-0 group-hover:opacity-100 transition-all flex-shrink-0"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
};

export default NoteCard;
