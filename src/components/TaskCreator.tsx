import { X, Calendar, Flag, Tag, Folder, Plus, AlignLeft, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Task } from '../types';

interface TaskCreatorProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (task: Task) => void;
}

export default function TaskCreator({ isOpen, onClose, onAdd }: TaskCreatorProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Task['priority']>('medium');
  const [dueDate, setDueDate] = useState('');
  const [category, setCategory] = useState('');
  const [activeTag, setActiveTag] = useState('');
  const [tags, setTags] = useState<string[]>([]);

  const priorities: { value: Task['priority']; label: string; color: string }[] = [
    { value: 'low', label: 'Low', color: 'bg-blue-100 text-blue-600' },
    { value: 'medium', label: 'Medium', color: 'bg-orange-100 text-orange-600' },
    { value: 'high', label: 'High', color: 'bg-red-100 text-red-600' },
  ];

  const categories = ['Work', 'Personal', 'Shopping', 'Health', 'Ideas'];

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
    if (!title.trim()) return;

    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description,
      completed: false,
      priority,
      dueDate: dueDate || 'No Date',
      category: category || 'General',
      tags,
      createdAt: new Date().toISOString(),
    };

    onAdd(newTask);
    reset();
    onClose();
  };

  const reset = () => {
    setTitle('');
    setDescription('');
    setPriority('medium');
    setDueDate('');
    setCategory('');
    setTags([]);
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
            className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-white rounded-t-[3rem] z-[70] p-8 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
          >
            {/* Handlebar */}
            <div className="w-12 h-1.5 bg-gray-100 rounded-full mx-auto mb-6 shrink-0" />

            <div className="flex justify-between items-center mb-8 shrink-0">
              <h2 className="text-2xl font-bold text-gray-900">New Task</h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6 overflow-y-auto pb-6 pr-2 scrollbar-none">
              {/* Title Section */}
              <div className="space-y-2">
                <input
                  autoFocus
                  type="text"
                  placeholder="What needs to be done?"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full text-xl font-bold text-gray-900 placeholder:text-gray-300 border-none outline-none focus:ring-0 p-0"
                />
                <div className="flex items-center gap-2 text-gray-400 focus-within:text-gray-900 transition-colors border-b border-gray-50 pb-2">
                  <AlignLeft size={16} />
                  <input
                    type="text"
                    placeholder="Add notes or details..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="flex-1 text-sm bg-transparent border-none outline-none focus:ring-0 p-0"
                  />
                </div>
              </div>

              {/* Priority & Due Date */}
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[140px] space-y-2">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 flex items-center gap-1">
                    <Flag size={12} /> Priority
                  </label>
                  <div className="flex gap-2">
                    {priorities.map((p) => (
                      <button
                        key={p.value}
                        onClick={() => setPriority(p.value)}
                        className={`text-xs px-3 py-2 rounded-xl font-bold transition-all
                          ${priority === p.value ? p.color : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}
                        `}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 min-w-[140px] space-y-2">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 flex items-center gap-1">
                    <Calendar size={12} /> Due Date
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full bg-gray-50 border-none rounded-xl p-2 text-xs font-bold text-gray-700 outline-none focus:bg-gray-100 transition-all"
                  />
                </div>
              </div>

              {/* Category selector */}
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 flex items-center gap-1">
                  <Folder size={12} /> Folder / Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`text-xs px-4 py-2 rounded-2xl font-semibold border transition-all
                        ${category === cat 
                          ? 'bg-gray-900 border-gray-900 text-white' 
                          : 'bg-white border-gray-200 text-gray-500 hover:border-gray-900 hover:text-gray-900'}
                      `}
                    >
                      {cat}
                    </button>
                  ))}
                  <button className="text-xs px-3 py-2 rounded-2xl border border-dashed border-gray-300 text-gray-400 hover:text-gray-600 hover:border-gray-400 transition-all flex items-center gap-1">
                    <Plus size={14} /> New
                  </button>
                </div>
              </div>

              {/* Tags Section */}
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 flex items-center gap-1">
                  <Tag size={12} /> Tags
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => handleRemoveTag(tag)}
                      className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full font-bold flex items-center gap-1 hover:bg-gray-200"
                    >
                      #{tag} <X size={10} />
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a tag..."
                    value={activeTag}
                    onChange={(e) => setActiveTag(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                    className="flex-1 bg-gray-50 border-none rounded-xl p-3 text-sm font-medium text-gray-700 outline-none focus:bg-gray-100 transition-all placeholder:text-gray-300"
                  />
                  <button
                    onClick={handleAddTag}
                    className="bg-gray-100 p-3 rounded-xl text-gray-500 hover:bg-gray-900 hover:text-white transition-all shadow-sm"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="pt-6 border-t border-gray-50 shrink-0">
              <button
                onClick={handleSubmit}
                disabled={!title.trim()}
                className={`w-full py-5 rounded-[2rem] font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-xl
                  ${title.trim() 
                    ? 'bg-gray-900 text-white shadow-gray-200 hover:scale-[1.01] active:scale-[0.99]' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'}
                `}
              >
                <Check size={24} />
                Create Task
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
