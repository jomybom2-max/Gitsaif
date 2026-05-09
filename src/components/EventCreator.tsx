import { X, Calendar, MapPin, Clock, Tag, AlignLeft, Check, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Event } from '../types';

interface EventCreatorProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (event: Event) => void;
}

export default function EventCreator({ isOpen, onClose, onAdd }: EventCreatorProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [activeTag, setActiveTag] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [color, setColor] = useState('bg-blue-500');

  const colors = [
    { name: 'Blue', class: 'bg-blue-500' },
    { name: 'Green', class: 'bg-green-500' },
    { name: 'Purple', class: 'bg-purple-500' },
    { name: 'Orange', class: 'bg-orange-500' },
    { name: 'Red', class: 'bg-red-500' },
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
    if (!title.trim() || !date || !startTime) return;

    const newEvent: Event = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description,
      location,
      date,
      startTime,
      endTime: endTime || undefined,
      tags,
      color,
    };

    onAdd(newEvent);
    reset();
    onClose();
  };

  const reset = () => {
    setTitle('');
    setDescription('');
    setLocation('');
    setDate('');
    setStartTime('');
    setEndTime('');
    setTags([]);
    setColor('bg-blue-500');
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
            <div className="w-12 h-1.5 bg-gray-100 rounded-full mx-auto mb-6 shrink-0" />

            <div className="flex justify-between items-center mb-8 shrink-0">
              <h2 className="text-2xl font-bold text-gray-900">Add Event</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6 overflow-y-auto pb-6 pr-2 scrollbar-none">
              <div className="space-y-2">
                <input
                  autoFocus
                  type="text"
                  placeholder="Event Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full text-xl font-bold text-gray-900 placeholder:text-gray-300 border-none outline-none focus:ring-0 p-0"
                />
                <div className="flex items-center gap-2 text-gray-400 border-b border-gray-50 pb-2">
                  <AlignLeft size={16} />
                  <input
                    type="text"
                    placeholder="Small description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="flex-1 text-sm bg-transparent border-none outline-none focus:ring-0 p-0"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 flex items-center gap-1">
                  <MapPin size={12} /> Location
                </label>
                <input
                  type="text"
                  placeholder="Where is it?"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-gray-50 border-none rounded-xl p-3 text-sm font-bold text-gray-700 outline-none focus:bg-gray-100 transition-all placeholder:text-gray-300"
                />
              </div>

              <div className="flex gap-4">
                <div className="flex-1 space-y-2">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 flex items-center gap-1">
                    <Calendar size={12} /> Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-gray-50 border-none rounded-xl p-2.5 text-xs font-bold text-gray-700 outline-none focus:bg-gray-100 transition-all"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 flex items-center gap-1">
                    <Clock size={12} /> Start Time
                  </label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full bg-gray-50 border-none rounded-xl p-2.5 text-xs font-bold text-gray-700 outline-none focus:bg-gray-100 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 flex items-center gap-1">
                   Theme Color
                </label>
                <div className="flex gap-3">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setColor(c.class)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${c.class} ${color === c.class ? 'border-gray-900 scale-110 shadow-lg' : 'border-white'}`}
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
                      className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full font-bold flex items-center gap-1 hover:bg-red-50 hover:text-red-500 group transition-colors"
                    >
                      #{tag} <X size={10} className="opacity-50 group-hover:opacity-100" />
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Press enter to add tag"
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

            <div className="pt-6 border-t border-gray-50 shrink-0">
              <button
                onClick={handleSubmit}
                disabled={!title.trim() || !date || !startTime}
                className={`w-full py-5 rounded-[2rem] font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-xl
                  ${title.trim() && date && startTime 
                    ? 'bg-gray-900 text-white shadow-gray-200 hover:scale-[1.01] active:scale-[0.99]' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'}
                `}
              >
                <Check size={24} />
                Save Event
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
