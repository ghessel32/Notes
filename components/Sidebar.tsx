
import React from 'react';
import { 
  LayoutList, 
  Calendar, 
  Layers, 
  Download, 
  Upload, 
  Trash2
} from 'lucide-react';
import { ViewMode, Stats } from '../types';

interface SidebarProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  stats: Stats;
  onExport: () => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClearAll: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  viewMode,
  setViewMode,
  stats,
  onExport,
  onImport,
  onClearAll
}) => {
  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex flex-col hidden lg:flex">
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/30">
            C
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">Chronos</h1>
        </div>

        <nav className="space-y-1 mb-8">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 px-3">View Modes</p>
          <button 
            onClick={() => setViewMode('list')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${viewMode === 'list' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'}`}
          >
            <LayoutList className="w-4 h-4" />
            List View
          </button>
          <button 
            onClick={() => setViewMode('calendar')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${viewMode === 'calendar' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'}`}
          >
            <Calendar className="w-4 h-4" />
            Calendar
          </button>
          <button 
            onClick={() => setViewMode('grouped')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${viewMode === 'grouped' ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'}`}
          >
            <Layers className="w-4 h-4" />
            Grouping
          </button>
        </nav>

        <div className="mt-auto mb-8">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3 px-3">Quick Stats</p>
          <div className="space-y-3 px-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Total Entries</span>
              <span className="font-semibold text-slate-700 dark:text-slate-200">{stats.total}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">This Week</span>
              <span className="font-semibold text-slate-700 dark:text-slate-200">{stats.thisWeek}</span>
            </div>
          </div>
        </div>

        <div className="space-y-2 border-t border-slate-100 dark:border-slate-900 pt-6">
          <button 
            onClick={onExport}
            className="w-full flex items-center gap-3 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Export JSON
          </button>
          <label className="w-full flex items-center gap-3 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg cursor-pointer transition-colors">
            <Upload className="w-3.5 h-3.5" />
            Import JSON
            <input type="file" accept=".json" onChange={onImport} className="hidden" />
          </label>
          <button 
            onClick={onClearAll}
            className="w-full flex items-center gap-3 px-3 py-2 text-xs font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Storage
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
