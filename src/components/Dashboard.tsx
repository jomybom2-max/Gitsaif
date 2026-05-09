import { CheckCircle2, Circle, Clock, Plus, Zap, Tag, Folder, MapPin, Calendar as CalendarIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { Task, Event } from '../types';

interface DashboardProps {
  tasks: Task[];
  events: Event[];
  onToggleTask: (id: string) => void;
  onOpenCreator: () => void;
  onOpenEventCreator: () => void;
}

export default function Dashboard({ tasks, events, onToggleTask, onOpenCreator, onOpenEventCreator }: DashboardProps) {
  const completedCount = tasks.filter(t => t.completed).length;
  const efficiency = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const stats = [
    { label: 'Total Tasks', value: tasks.length.toString(), icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Completed', value: completedCount.toString(), icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Efficiency', value: `${efficiency}%`, icon: Zap, color: 'text-orange-500', bg: 'bg-orange-50' },
  ];

  return (
    <div className="space-y-8 pb-24">
      <header className="flex justify-between items-start">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold tracking-tight text-gray-900"
          >
            Good Afternoon, <span className="text-gray-500 font-medium font-serif italic">Alex</span>
          </motion.h1>
          <p className="text-gray-500 mt-1">Review your day and get things done.</p>
        </div>
        <button 
          onClick={onOpenEventCreator}
          className="bg-white p-2.5 rounded-2xl border border-gray-100 shadow-sm text-gray-500 hover:text-gray-900 transition-colors"
          title="Add Event"
        >
          <CalendarIcon size={20} />
        </button>
      </header>

      <section className="grid grid-cols-3 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label}
            className={`${stat.bg} p-4 rounded-3xl flex flex-col items-start gap-2 border border-white/20`}
          >
            <stat.icon className={stat.color} size={20} />
            <div>
              <div className="text-2xl font-bold text-gray-900 leading-none">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-wider font-semibold text-gray-500 mt-1">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Upcoming Events Widget */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Upcoming Events</h2>
          <button className="text-sm font-medium text-gray-500 hover:text-gray-900">May</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none -mx-1 px-1">
          {events.length > 0 ? events.map((event, i) => (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              key={event.id}
              className={`min-w-[200px] p-5 rounded-[2.5rem] bg-white border border-gray-100 shadow-sm space-y-4 cursor-pointer hover:border-gray-300 transition-all`}
            >
              <div className="flex justify-between items-start">
                <div className={`w-8 h-8 rounded-xl ${event.color} bg-opacity-10 flex items-center justify-center text-primary`}>
                  <div className={`w-2 h-2 rounded-full ${event.color}`} />
                </div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{event.startTime}</div>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 line-clamp-1">{event.title}</h3>
                {event.location && (
                  <div className="flex items-center gap-1 text-[10px] font-semibold text-gray-400 mt-1 uppercase tracking-tight">
                    <MapPin size={10} />
                    {event.location}
                  </div>
                )}
              </div>
              <div className="flex gap-1">
                {event.tags.slice(0, 2).map(tag => (
                   <span key={tag} className="text-[8px] font-bold bg-gray-50 text-gray-400 px-1.5 py-0.5 rounded uppercase tracking-tighter">#{tag}</span>
                ))}
              </div>
            </motion.div>
          )) : (
            <div className="w-full py-8 text-center bg-gray-50/50 rounded-[2.5rem] border-2 border-dashed border-gray-100">
               <p className="text-xs text-gray-400 font-medium italic">No events scheduled.</p>
            </div>
          )}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Recent Tasks</h2>
          <button className="text-sm font-medium text-gray-500 hover:text-gray-900 underline underline-offset-4">View All</button>
        </div>
        <div className="space-y-3">
          {tasks.slice(0, 4).map((task, i) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              key={task.id}
              onClick={() => onToggleTask(task.id)}
              className="bg-white p-4 rounded-[2rem] border border-gray-100 flex flex-col gap-3 group cursor-pointer hover:border-gray-300 transition-colors shadow-sm hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button className="text-gray-400 group-hover:text-gray-900 transition-colors">
                    {task.completed ? <CheckCircle2 className="text-green-500" size={24} /> : <Circle size={24} />}
                  </button>
                  <div>
                    <div className={`font-bold ${task.completed ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                      {task.title}
                    </div>
                    {task.description && (
                      <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{task.description}</p>
                    )}
                  </div>
                </div>
                <div className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-widest
                  ${task.priority === 'high' ? 'bg-red-50 text-red-500' : 
                    task.priority === 'medium' ? 'bg-orange-50 text-orange-500' : 
                    'bg-gray-50 text-gray-500'}
                `}>
                  {task.priority}
                </div>
              </div>

              <div className="flex items-center justify-between mt-1 pl-9">
                <div className="flex items-center gap-3">
                  {task.category && (
                    <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      <Folder size={10} />
                      {task.category}
                    </div>
                  )}
                  {task.tags.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      {task.tags.map(tag => (
                        <div key={tag} className="flex items-center gap-0.5 text-[9px] font-bold text-primary bg-primary/5 px-1.5 py-0.5 rounded-md">
                          <Tag size={8} />
                          {tag}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="text-[10px] text-gray-400 flex items-center gap-1 font-bold uppercase tracking-tight">
                  <Clock size={10} />
                  {task.dueDate}
                </div>
              </div>
            </motion.div>
          ))}
          {tasks.length === 0 && (
            <div className="text-center py-12 bg-gray-50/50 rounded-[2rem] border-2 border-dashed border-gray-100">
               <p className="text-gray-400 font-medium">No tasks yet. Start by creating one!</p>
            </div>
          )}
        </div>
      </section>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onOpenCreator}
        className="w-full bg-gray-900 text-white rounded-[2rem] py-5 flex items-center justify-center gap-2 font-bold shadow-xl shadow-gray-200"
      >
        <Plus size={20} />
        Add New Task
      </motion.button>
    </div>
  );
}
