import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import BottomNav from './components/BottomNav';
import Dashboard from './components/Dashboard';
import Calendar from './components/Calendar';
import Notes from './components/Notes';
import Settings from './components/Settings';
import TaskCreator from './components/TaskCreator';
import EventCreator from './components/EventCreator';
import NoteCreator from './components/NoteCreator';
import Pricing from './components/Pricing';
import { Tab, Task, Event, Note } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isCreatorOpen, setIsCreatorOpen] = useState(false);
  const [isEventCreatorOpen, setIsEventCreatorOpen] = useState(false);
  const [isNoteCreatorOpen, setIsNoteCreatorOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Design mobile navigation', completed: false, priority: 'high', dueDate: 'Today', category: 'Design', tags: ['ui', 'ux'], createdAt: new Date().toISOString() },
    { id: '2', title: 'Prepare for meeting', completed: true, priority: 'medium', dueDate: 'Yesterday', category: 'Work', tags: ['team'], createdAt: new Date().toISOString() },
    { id: '3', title: 'Refine UI layout', completed: false, priority: 'medium', dueDate: 'Tomorrow', category: 'Design', tags: ['layout'], createdAt: new Date().toISOString() },
    { id: '4', title: 'Update documentation', completed: false, priority: 'low', dueDate: 'May 12', category: 'Work', tags: ['docs'], createdAt: new Date().toISOString() },
  ]);

  const [events, setEvents] = useState<Event[]>([
    { id: '1', title: 'Product Review', location: 'Tech Hub', startTime: '09:00 AM', date: '2024-05-12', tags: ['work', 'review'], color: 'bg-blue-500' },
    { id: '2', title: 'Design Sync', location: 'Remote', startTime: '02:00 PM', date: '2024-05-12', tags: ['design'], color: 'bg-purple-500' },
  ]);

  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      title: 'Idea for new feature',
      content: 'Consider adding a voice-to-text option for quick note taking while on the go.',
      createdAt: 'May 8, 2024',
      tags: ['feature', 'ideas'],
      color: 'bg-yellow-50',
      isPinned: true
    },
    {
      id: '2',
      title: 'Grocery List',
      content: 'Milk, Eggs, Bread, Avocados, Coffee Beans, Sparkling Water.',
      createdAt: 'May 7, 2024',
      tags: ['shopping'],
      color: 'bg-white'
    }
  ]);

  const handleAddTask = (newTask: Task) => {
    setTasks([newTask, ...tasks]);
  };

  const handleAddEvent = (newEvent: Event) => {
    setEvents([newEvent, ...events]);
  };

  const handleAddNote = (newNote: Note) => {
    setNotes([newNote, ...notes]);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            tasks={tasks} 
            events={events}
            onToggleTask={toggleTask} 
            onOpenCreator={() => setIsCreatorOpen(true)} 
            onOpenEventCreator={() => setIsEventCreatorOpen(true)}
          />
        );
      case 'calendar':
        return <Calendar />;
      case 'notes':
        return <Notes notes={notes} onOpenCreator={() => setIsNoteCreatorOpen(true)} />;
      case 'settings':
        return <Settings onNavigate={setActiveTab} />;
      case 'pricing':
        return <Pricing onBack={() => setActiveTab('settings')} />;
      default:
        return (
          <Dashboard 
            tasks={tasks} 
            events={events}
            onToggleTask={toggleTask} 
            onOpenCreator={() => setIsCreatorOpen(true)} 
            onOpenEventCreator={() => setIsEventCreatorOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FBFBFB] font-sans selection:bg-gray-900 selection:text-white">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50/50 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-50/50 blur-[120px] rounded-full" />
      </div>

      <main className="relative max-w-lg mx-auto px-6 pt-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <TaskCreator 
        isOpen={isCreatorOpen} 
        onClose={() => setIsCreatorOpen(false)} 
        onAdd={handleAddTask} 
      />

      <EventCreator
        isOpen={isEventCreatorOpen}
        onClose={() => setIsEventCreatorOpen(false)}
        onAdd={handleAddEvent}
      />

      <NoteCreator
        isOpen={isNoteCreatorOpen}
        onClose={() => setIsNoteCreatorOpen(false)}
        onAdd={handleAddNote}
      />
    </div>
  );
}
