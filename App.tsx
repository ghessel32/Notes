import React, { useState, useEffect, useMemo } from "react";
import { Plus, Search, Moon, Sun, FileText } from "lucide-react";
import { format, isSameWeek, parseISO, startOfToday } from "date-fns";
import { Note, ViewMode, AppSettings } from "./types";
import ListView from "./components/ListView";
import CalendarView from "./components/CalendarView";
import GroupedView from "./components/GroupedView";
import NoteEditor from "./components/NoteEditor";
import Sidebar from "./components/Sidebar";

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  useEffect(() => {
    const savedNotes = localStorage.getItem("chronos_notes");
    const savedSettings = localStorage.getItem("chronos_settings");

    if (savedNotes) {
      try {
        const parsed = JSON.parse(savedNotes);
        if (parsed.length > 0) setNotes(parsed);
      } catch (e) {
        console.error("Failed to parse saved notes", e);
      }
    }

    if (savedSettings) {
      try {
        const settings: AppSettings = JSON.parse(savedSettings);
        setIsDarkMode(settings.darkMode);
        setViewMode(settings.viewMode);
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }
  }, []);

  useEffect(() => {
    if (notes.length > 0) {
      localStorage.setItem("chronos_notes", JSON.stringify(notes));
    }
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(
      "chronos_settings",
      JSON.stringify({
        darkMode: isDarkMode,
        viewMode,
      })
    );
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode, viewMode]);

  const filteredNotes = useMemo(() => {
    return notes
      .filter((note) => {
        return note.content.toLowerCase().includes(searchQuery.toLowerCase());
      })
      .sort(
        (a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime() ||
          b.updatedAt - a.updatedAt
      );
  }, [notes, searchQuery]);

  const handleCreateNote = () => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      content: "",
      date: format(new Date(), "yyyy-MM-dd"),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setEditingNote(newNote);
    setIsEditorOpen(true);
  };

  const handleSaveNote = (updatedNote: Note) => {
    setNotes((prev) => {
      const index = prev.findIndex((n) => n.id === updatedNote.id);
      if (index >= 0) {
        const newNotes = [...prev];
        newNotes[index] = { ...updatedNote, updatedAt: Date.now() };
        return newNotes;
      }
      return [...prev, { ...updatedNote, updatedAt: Date.now() }];
    });
    setIsEditorOpen(false);
    setEditingNote(null);
  };

  const handleDeleteNote = (id: string) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      setNotes((prev) => prev.filter((n) => n.id !== id));
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(notes, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `chronos_notes_backup_${format(
      new Date(),
      "yyyy-MM-dd"
    )}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (Array.isArray(data)) {
          setNotes((prev) => [...prev, ...data]);
          alert("Import successful!");
        }
      } catch (err) {
        alert("Invalid backup file.");
      }
    };
    reader.readAsText(file);
  };

  const clearAllData = () => {
    if (window.confirm("DANGER: This will delete ALL notes. Continue?")) {
      setNotes([]);
      localStorage.removeItem("chronos_notes");
    }
  };

  const stats = useMemo(() => {
    const today = startOfToday();
    return {
      total: notes.length,
      thisWeek: notes.filter((n) => isSameWeek(parseISO(n.date), today)).length,
    };
  }, [notes]);

  return (
    <div className="flex h-screen overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300">
      <Sidebar
        viewMode={viewMode}
        setViewMode={setViewMode}
        stats={stats}
        onExport={handleExport}
        onImport={handleImport}
        onClearAll={clearAllData}
      />

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 lg:px-8 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search notes..."
                className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-900 border-transparent focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg text-sm transition-all outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-slate-600 dark:text-slate-400"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
            <button
              onClick={handleCreateNote}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>New Note</span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          {filteredNotes.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
              <FileText className="w-16 h-16 mb-4 text-slate-300 dark:text-slate-700" />
              <p className="text-xl font-medium text-slate-400">
                No entries yet
              </p>
              <p className="text-sm text-slate-400 mt-1">
                Start writing your daily notes.
              </p>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              {viewMode === "list" && (
                <ListView
                  notes={filteredNotes}
                  onEdit={(n) => {
                    setEditingNote(n);
                    setIsEditorOpen(true);
                  }}
                  onDelete={handleDeleteNote}
                />
              )}
              {viewMode === "calendar" && (
                <CalendarView
                  notes={filteredNotes}
                  onEdit={(n) => {
                    setEditingNote(n);
                    setIsEditorOpen(true);
                  }}
                />
              )}
              {viewMode === "grouped" && (
                <GroupedView
                  notes={filteredNotes}
                  onEdit={(n) => {
                    setEditingNote(n);
                    setIsEditorOpen(true);
                  }}
                  onDelete={handleDeleteNote}
                />
              )}
            </div>
          )}
        </div>
      </main>

      {isEditorOpen && (
        <NoteEditor
          note={editingNote!}
          onSave={handleSaveNote}
          onClose={() => {
            setIsEditorOpen(false);
            setEditingNote(null);
          }}
        />
      )}
    </div>
  );
};

export default App;
