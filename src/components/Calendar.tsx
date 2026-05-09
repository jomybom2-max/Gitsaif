import { ChevronLeft, ChevronRight, Clock, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function Calendar() {
  const [selectedDate, setSelectedDate] = useState(12);
  
  const days = [
    { name: 'Mon', date: 10 },
    { name: 'Tue', date: 11 },
    { name: 'Wed', date: 12, active: true },
    { name: 'Thu', date: 13 },
    { name: 'Fri', date: 14 },
    { name: 'Sat', date: 15 },
    { name: 'Sun', date: 16 },
  ];

  const events = [
    { id: 1, time: '09:00 AM', title: 'Product Review', type: 'Work', color: 'bg-blue-500' },
    { id: 2, time: '12:30 PM', title: 'Lunch with Team', type: 'Social', color: 'bg-green-500' },
    { id: 3, time: '03:00 PM', title: 'Design Sync', type: 'Work', color: 'bg-purple-500' },
    { id: 4, time: '06:00 PM', title: 'Gym Session', type: 'Personal', color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-8 pb-24">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Calendar</h1>
          <p className="text-gray-500">May 2024</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
            <ChevronLeft size={24} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
            <ChevronRight size={24} />
          </button>
        </div>
      </header>

      {/* Week Selector */}
      <section className="bg-white p-4 rounded-[2.5rem] border border-gray-100 shadow-sm flex justify-between">
        {days.map((day) => (
          <button
            key={day.date}
            onClick={() => setSelectedDate(day.date)}
            className="flex flex-col items-center gap-2 px-3 py-4 rounded-2xl transition-all duration-300 relative"
          >
            <span className={`text-[10px] font-bold uppercase tracking-wider ${selectedDate === day.date ? 'text-gray-900' : 'text-gray-400'}`}>
              {day.name}
            </span>
            <span className={`text-sm font-bold w-10 h-10 flex items-center justify-center rounded-xl transition-all
              ${selectedDate === day.date ? 'bg-gray-900 text-white shadow-lg shadow-gray-200' : 'text-gray-600 hover:bg-gray-50'}
            `}>
              {day.date}
            </span>
            {day.date === 12 && selectedDate !== 12 && (
              <div className="absolute bottom-2 w-1 h-1 bg-gray-900 rounded-full" />
            )}
          </button>
        ))}
      </section>

      {/* Agenda */}
      <section className="space-y-6">
        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 px-1">
          Agenda <span className="text-gray-300 font-medium">— {selectedDate} May</span>
        </h2>
        
        <div className="space-y-4 relative">
          {/* Time Line */}
          <div className="absolute left-[3.25rem] top-0 bottom-0 w-px bg-gray-100" />
          
          {events.map((event, i) => (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              key={event.id}
              className="flex gap-6 items-start group"
            >
              <div className="text-[10px] font-bold text-gray-400 w-12 pt-4 text-right tabular-nums">
                {event.time.split(' ')[0]}
                <span className="block opacity-50 uppercase">{event.time.split(' ')[1]}</span>
              </div>
              
              <div className="flex-1 relative">
                 <div className="absolute -left-[3.1rem] top-5 w-2.5 h-2.5 rounded-full border-2 border-white bg-gray-200 group-hover:bg-gray-900 transition-colors z-10" />
                 
                 <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all cursor-pointer">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-gray-900">{event.title}</h3>
                      <div className={`w-2 h-2 rounded-full ${event.color}`} />
                    </div>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="text-xs font-semibold text-gray-400 flex items-center gap-1">
                        <Clock size={12} />
                        1 hour
                      </div>
                      <div className="text-[10px] uppercase tracking-wider font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md">
                        {event.type}
                      </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="fixed right-6 bottom-28 bg-gray-900 text-white p-5 rounded-3xl shadow-2xl z-40"
      >
        <Plus size={24} />
      </motion.button>
    </div>
  );
}
