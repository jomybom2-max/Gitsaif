import { Check, Zap, Rocket, Building2, ChevronLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { Tab } from '../types';

interface PricingProps {
  onBack: () => void;
}

export default function Pricing({ onBack }: PricingProps) {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for getting started',
      icon: Zap,
      features: ['Up to 15 active tasks', 'Basic note taking', 'Calendar view', 'Priority levels'],
      buttonText: 'Current Plan',
      isCurrent: true,
      color: 'bg-gray-100 text-gray-500',
    },
    {
      name: 'Pro',
      price: '$9.99',
      description: 'For power users needing more',
      icon: Rocket,
      features: ['Unlimited tasks', 'Advanced note customization', 'Location-based reminders', 'Cloud sync across devices', 'Custom folders'],
      buttonText: 'Upgrade to Pro',
      highlight: true,
      color: 'bg-gray-900 text-white',
    },
    {
      name: 'Business',
      price: '$24.99',
      description: 'Built for teams and scale',
      icon: Building2,
      features: ['Everything in Pro', 'Shared team folders', 'Admin controls', 'Priority support', 'Detailed productivity analytics'],
      buttonText: 'Go Business',
      color: 'bg-blue-600 text-white',
    },
  ];

  return (
    <div className="space-y-8 pb-24">
      <header className="flex items-center gap-4">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400"
        >
          <ChevronLeft size={24} />
        </button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Subscription</h1>
          <p className="text-gray-500 font-medium">Choose the plan that fits your flow.</p>
        </div>
      </header>

      <div className="space-y-6">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`relative overflow-hidden bg-white rounded-[3rem] border ${plan.highlight ? 'border-gray-900 shadow-2xl shadow-gray-200 ring-1 ring-gray-900' : 'border-gray-100'} p-8 space-y-6`}
          >
            {plan.highlight && (
              <div className="absolute top-6 right-8 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                Most Popular
              </div>
            )}
            
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-2xl ${plan.highlight ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-500'}`}>
                <plan.icon size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                <p className="text-sm text-gray-400 font-medium">{plan.description}</p>
              </div>
            </div>

            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-gray-900 tracking-tight">{plan.price}</span>
              <span className="text-gray-400 font-bold uppercase text-xs tracking-widest">/ month</span>
            </div>

            <ul className="space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm font-medium text-gray-600">
                  <div className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${plan.highlight ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-400'}`}>
                    <Check size={12} strokeWidth={3} />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>

            <button
              disabled={plan.isCurrent}
              className={`w-full py-5 rounded-[2rem] font-bold text-lg transition-all shadow-xl
                ${plan.isCurrent 
                  ? 'bg-gray-50 text-gray-400 cursor-not-allowed' 
                  : `${plan.color} hover:scale-[1.01] active:scale-[0.99] shadow-gray-200`}
              `}
            >
              {plan.buttonText}
            </button>
          </motion.div>
        ))}
      </div>

      <div className="text-center space-y-2 pt-4">
        <p className="text-xs text-gray-400 font-medium italic">Secure payments powered by Stripe</p>
        <div className="flex justify-center gap-6">
          <button className="text-[10px] uppercase font-bold tracking-widest text-gray-400 hover:text-gray-900">Privacy Policy</button>
          <button className="text-[10px] uppercase font-bold tracking-widest text-gray-400 hover:text-gray-900">Terms of Service</button>
        </div>
      </div>
    </div>
  );
}
