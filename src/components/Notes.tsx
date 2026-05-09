import { Search, Plus, MoreVertical, Calendar, Pin, Tag } from 'lucide-react';
import { motion } from 'motion/react';
import { Note } from '../types';

interface NotesProps {
  notes: Note[];
  onOpenCreator: () => void;
}

export default function Notes({ notes, onOpenCreator }: NotesProps) {
  const pinnedNotes = notes.filter(n => n.isPinned);
  const otherNotes = notes.filter(n => !n.isPinned);

  return (
    <div className="space-y-6 pb-24">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Notes</h1>
          <p className="text-gray-500">Capture your thoughts effortlessly.</p>
        </div>
        <button className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm text-gray-500 hover:text-gray-900 transition-colors">
          <Search size={20} />
        </button>
      </header>

      {pinnedNotes.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-[10px] uppercase tracking-widest font-bold text-gray-400 flex items-center gap-2 px-2">
            <Pin size={10} fill="currentColor" /> Pinned
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pinnedNotes.map((note, i) => (
              <NoteCard key={note.id} note={note} index={i} />
            ))}
          </div>
        </section>
      )}

      <section className="space-y-4">
        {pinnedNotes.length > 0 && (
          <h2 className="text-[10px] uppercase tracking-widest font-bold text-gray-400 px-2">Others</h2>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {otherNotes.map((note, i) => (
            <NoteCard key={note.id} note={note} index={i + pinnedNotes.length} />
          ))}
        </div>
      </section>

      {notes.length === 0 && (
        <div className="text-center py-20 bg-white rounded-[3rem] border border-gray-100 italic text-gray-400">
          Your thoughts are waiting to be captured.
        </div>
      )}

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onOpenCreator}
        className="fixed right-6 bottom-28 bg-gray-900 text-white p-5 rounded-[2rem] shadow-2xl z-40"
      >
        <Plus size={24} />
      </motion.button>
    </div>
  );
}

interface NoteCardProps {
  note: Note;
  index: number;
  key?: string | number;
}

function NoteCard({ note, index }: NoteCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`${note.color || 'bg-white'} p-6 rounded-[2.5rem] border border-gray-100 space-y-4 cursor-pointer hover:border-gray-300 transition-all group relative shadow-sm hover:shadow-md`}
    >
      <div className="flex justify-between items-start">
        <h3 className="font-bold text-lg text-gray-900 pr-8 line-clamp-1">
          {note.title}
        </h3>
        <button className="text-gray-300 hover:text-gray-500 absolute top-6 right-6 p-1">
          <MoreVertical size={18} />
        </button>
      </div>
      
      <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed min-h-[3rem]">
        {note.content}
      </p>

      <div className="flex flex-wrap gap-2">
        {note.tags.map(tag => (
          <span key={tag} className="text-[9px] font-bold text-gray-400 bg-gray-900/5 px-2 py-0.5 rounded-full uppercase tracking-tighter flex items-center gap-0.5">
            <Tag size={8} /> {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-300 uppercase tracking-widest pt-2">
        <Calendar size={10} />
        {note.createdAt}
      </div>
    </motion.div>
  );
}
