import { X, Tag, Check, Plus, AlignLeft, Type, Pin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Note } from '../types';

interface NoteCreatorProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (note: Note) => void;
}

export default function NoteCreator({ isOpen, onClose, onAdd }: NoteCreatorProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [activeTag, setActiveTag] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [color, setColor] = useState('bg-white');
  const [isPinned, setIsPinned] = useState(false);

  const colors = [
    { name: 'White', class: 'bg-white' },
    { name: 'Yellow', class: 'bg-yellow-50' },
    { name: 'Blue', class: 'bg-blue-50' },
    { name: 'Green', class: 'bg-green-50' },
    { name: 'Pink', class: 'bg-pink-50' },
    { name: 'Purple', class: 'bg-purple-50' },
  ];

  const handleAddTag = () => {
    if (activeTag && !tags.includes(activeTag)) {
      setTags([...tags, activeTag]);
      setActiveTag('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };

  const handleSubmit = () => {
    if (!title.trim() && !content.trim()) return;

    const newNote: Note = {
      id: Math.random().toString(36).substr(2, 9),
      title: title || 'Untitled Note',
      content,
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      tags,
      color,
      isPinned,
    };

    onAdd(newNote);
    reset();
    onClose();
  };

  const reset = () => {
    setTitle('');
    setContent('');
    setTags([]);
    setActiveTag('');
    setColor('bg-white');
    setIsPinned(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed bottom-0 left-0 right-0 max-w-lg mx-auto ${color === 'bg-white' ? 'bg-white' : color} rounded-t-[3rem] z-[70] p-8 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden transition-colors duration-500`}
          >
            <div className="w-12 h-1.5 bg-gray-900/5 rounded-full mx-auto mb-6 shrink-0" />

            <div className="flex justify-between items-center mb-8 shrink-0">
              <h2 className="text-2xl font-bold text-gray-900">New Note</h2>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsPinned(!isPinned)}
                  className={`p-2.5 rounded-2xl transition-all ${isPinned ? 'bg-gray-900 text-white shadow-lg' : 'bg-gray-900/5 text-gray-400'}`}
                >
                  <Pin size={20} fill={isPinned ? 'currentColor' : 'none'} />
                </button>
                <button onClick={onClose} className="p-2.5 hover:bg-gray-900/5 rounded-full transition-colors text-gray-400">
                  <X size={24} />
                </button>
              </div>
            </div>

            <div className="space-y-6 overflow-y-auto pb-6 pr-2 scrollbar-none">
              <div className="space-y-4">
                <input
                  autoFocus
                  type="text"
                  placeholder="Note Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full text-2xl font-bold text-gray-900 placeholder:text-gray-300 border-none outline-none focus:ring-0 bg-transparent p-0"
                />
                <textarea
                  placeholder="Start typing your thoughts..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={6}
                  className="w-full text-lg text-gray-600 placeholder:text-gray-300 border-none outline-none focus:ring-0 bg-transparent p-0 leading-relaxed resize-none"
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 flex items-center gap-1">
                   Background Color
                </label>
                <div className="flex gap-3">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setColor(c.class)}
                      className={`w-10 h-10 rounded-[1.25rem] border-2 transition-all ${c.class} ${color === c.class ? 'border-gray-900 scale-110 shadow-lg' : 'border-gray-100'}`}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 flex items-center gap-1">
                  <Tag size={12} /> Tags
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => handleRemoveTag(tag)}
                      className="text-xs bg-gray-900/5 text-gray-700 px-3 py-1.5 rounded-full font-bold flex items-center gap-1 hover:bg-red-50 hover:text-red-500 group transition-colors shadow-sm"
                    >
                      #{tag} <X size={10} className="opacity-50 group-hover:opacity-100" />
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add tag (e.g. Work, Ideas)"
                    value={activeTag}
                    onChange={(e) => setActiveTag(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                    className="flex-1 bg-gray-900/5 border-none rounded-2xl p-4 text-sm font-bold text-gray-700 outline-none focus:bg-gray-100 transition-all placeholder:text-gray-400"
                  />
                  <button
                    onClick={handleAddTag}
                    className="bg-gray-900/5 p-4 rounded-2xl text-gray-400 hover:bg-gray-900 hover:text-white transition-all shadow-sm"
                  >
                    <Plus size={24} />
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-900/5 shrink-0">
              <button
                onClick={handleSubmit}
                disabled={!title.trim() && !content.trim()}
                className={`w-full py-5 rounded-[2.5rem] font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-xl
                  ${(title.trim() || content.trim()) 
                    ? 'bg-gray-900 text-white shadow-gray-200 hover:scale-[1.01] active:scale-[0.99]' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'}
                `}
              >
                <Check size={24} />
                Save Note
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
