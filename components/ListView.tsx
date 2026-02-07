
import React from 'react';
import { Note } from '../types';
import NoteCard from './NoteCard';

interface ListViewProps {
  notes: Note[];
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

const ListView: React.FC<ListViewProps> = ({ notes, onEdit, onDelete }) => {
  return (
    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {notes.map(note => (
        <NoteCard 
          key={note.id} 
          note={note} 
          onClick={() => onEdit(note)} 
          onDelete={(e) => { e.stopPropagation(); onDelete(note.id); }} 
        />
      ))}
    </div>
  );
};

export default ListView;
