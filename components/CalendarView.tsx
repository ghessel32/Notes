
import React, { useMemo } from 'react';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameDay, 
  parseISO, 
  addMonths, 
  subMonths,
  isToday
} from 'date-fns';
import { ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { Note } from '../types';

interface CalendarViewProps {
  notes: Note[];
  onEdit: (note: Note) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ notes, onEdit }) => {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth));
    const end = endOfWeek(endOfMonth(currentMonth));
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  const getNotesForDay = (day: Date) => {
    return notes.filter(n => isSameDay(parseISO(n.date), day));
  };

  return (
    <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm animate-in fade-in zoom-in-95 duration-500">
      <div className="p-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-900">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <div className="flex gap-2">
          <button onClick={prevMonth} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={() => setCurrentMonth(new Date())} className="px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors">
            Today
          </button>
          <button onClick={nextMonth} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 border-b border-slate-100 dark:border-slate-900">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="py-3 text-center text-xs font-bold uppercase tracking-widest text-slate-400">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {days.map((day, i) => {
          const dayNotes = getNotesForDay(day);
          const isCurrentMonth = format(day, 'MM') === format(currentMonth, 'MM');
          const isTodayDate = isToday(day);

          return (
            <div 
              key={day.toString()} 
              className={`min-h-[120px] p-2 border-r border-b border-slate-100 dark:border-slate-900 last:border-r-0 flex flex-col gap-1 ${!isCurrentMonth ? 'bg-slate-50/50 dark:bg-slate-900/20' : ''}`}
            >
              <span className={`text-xs font-semibold w-7 h-7 flex items-center justify-center rounded-full mb-1 ${isTodayDate ? 'bg-indigo-600 text-white' : isCurrentMonth ? 'text-slate-600 dark:text-slate-300' : 'text-slate-300 dark:text-slate-700'}`}>
                {format(day, 'd')}
              </span>
              <div className="flex flex-col gap-1 overflow-hidden">
                {dayNotes.map(note => (
                  <button
                    key={note.id}
                    onClick={() => onEdit(note)}
                    className="text-[10px] text-left truncate px-1.5 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded hover:bg-indigo-100 dark:hover:bg-indigo-800/50 transition-colors flex items-center gap-1"
                  >
                    <FileText className="w-2.5 h-2.5 flex-shrink-0" />
                    {note.title || 'Untitled'}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarView;
