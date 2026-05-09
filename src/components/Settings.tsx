import { User, Bell, Shield, Moon, CircleHelp, LogOut, ChevronRight, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { Tab } from '../types';

interface SettingsProps {
  onNavigate: (tab: Tab) => void;
}

export default function Settings({ onNavigate }: SettingsProps) {
  const sections = [
    {
      title: 'Plan',
      items: [
        { icon: Zap, label: 'Manage Subscription', color: 'text-yellow-500', tab: 'pricing' as Tab },
      ]
    },
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Profile Information', color: 'text-blue-500' },
        { icon: Shield, label: 'Privacy & Security', color: 'text-green-500' },
      ]
    },
    {
      title: 'App Settings',
      items: [
        { icon: Bell, label: 'Notifications', color: 'text-orange-500' },
        { icon: Moon, label: 'Appearance', color: 'text-purple-500', right: 'System' },
      ]
    },
    {
      title: 'Support',
      items: [
        { icon: CircleHelp, label: 'Help Center', color: 'text-gray-500' },
      ]
    }
  ];

  return (
    <div className="space-y-8 pb-24">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Settings</h1>
        <p className="text-gray-500">Manage your account and preferences.</p>
      </header>

      <div className="space-y-6">
        {sections.map((section, idx) => (
          <div key={section.title} className="space-y-3">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 px-4">
              {section.title}
            </h3>
            <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden">
              {section.items.map((item, i) => (
                <button
                  key={item.label}
                  onClick={() => 'tab' in item && typeof item.tab === 'string' && onNavigate(item.tab as Tab)}
                  className={`w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors border-b last:border-0 border-gray-50`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`${item.color} bg-opacity-10 p-2 rounded-xl`}>
                      <item.icon size={20} />
                    </div>
                    <span className="font-semibold text-gray-700">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.right && <span className="text-sm font-medium text-gray-400">{item.right}</span>}
                    <ChevronRight size={18} className="text-gray-300" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        <button className="w-full flex items-center justify-center gap-2 p-5 text-red-500 font-bold bg-red-50 rounded-[2rem] transition-colors hover:bg-red-100">
          <LogOut size={20} />
          Sign Out
        </button>
      </div>

      <div className="text-center pt-4">
        <p className="text-xs text-gray-400 font-medium tracking-widest uppercase">Version 1.0.0 (Build 2024)</p>
      </div>
    </div>
  );
}
