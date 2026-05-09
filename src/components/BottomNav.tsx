import { motion } from 'motion/react';
import { Home, Calendar as CalendarIcon, FileText, Settings as SettingsIcon } from 'lucide-react';
import { Tab } from '../types';

interface BottomNavProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const tabs: { id: Tab; icon: any; label: string }[] = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'calendar', icon: CalendarIcon, label: 'Calendar' },
    { id: 'notes', icon: FileText, label: 'Notes' },
    { id: 'settings', icon: SettingsIcon, label: 'Settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 p-4 pb-8 sm:pb-4 flex justify-center pointer-events-none">
      <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 shadow-[0_8px_32px_rgba(0,0,0,0.08)] px-2 py-2 rounded-full flex items-center gap-1 pointer-events-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`nav-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`relative flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-300 outline-none
              ${activeTab === tab.id ? 'text-primary' : 'text-gray-500 hover:text-gray-900'}
            `}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTabBackground"
                className="absolute inset-0 bg-gray-100 rounded-full"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <div className="relative z-10 flex items-center gap-2">
              <tab.icon size={20} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
              <span className={`text-sm font-medium ${activeTab === tab.id ? 'block' : 'hidden sm:block'}`}>
                {tab.label}
              </span>
            </div>
          </button>
        ))}
      </div>
    </nav>
  );
}
