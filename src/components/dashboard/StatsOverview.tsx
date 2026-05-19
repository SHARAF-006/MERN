import React from 'react';
import { Users, CheckCircle, MessageSquare, AlertCircle, Percent } from 'lucide-react';
import { Lead } from '../../types';

interface StatsOverviewProps {
  leads: Lead[];
  totalRecordsFromBackend?: number;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({ leads, totalRecordsFromBackend }) => {
  const total = totalRecordsFromBackend ?? leads.length;
  const qualified = leads.filter(l => l.status === 'Qualified').length;
  const contacted = leads.filter(l => l.status === 'Contacted').length;
  const newLeads = leads.filter(l => l.status === 'New').length;
  const lost = leads.filter(l => l.status === 'Lost').length;

  const conversionRate = total > 0 ? ((qualified / (leads.length || 1)) * 100).toFixed(1) : '0';

  const cards = [
    {
      title: 'Total Active Leads',
      value: total,
      badge: '+12% this month',
      icon: <Users className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      bg: 'bg-indigo-50 dark:bg-indigo-950/50',
      border: 'border-indigo-100 dark:border-indigo-900',
    },
    {
      title: 'Qualified Leads',
      value: qualified,
      badge: 'High value',
      icon: <CheckCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
      bg: 'bg-emerald-50 dark:bg-emerald-950/50',
      border: 'border-emerald-100 dark:border-emerald-900',
    },
    {
      title: 'New & Contacted',
      value: newLeads + contacted,
      badge: 'Requires follow-up',
      icon: <MessageSquare className="w-6 h-6 text-amber-600 dark:text-amber-400" />,
      bg: 'bg-amber-50 dark:bg-amber-950/50',
      border: 'border-amber-100 dark:border-amber-900',
    },
    {
      title: 'Lost Leads',
      value: lost,
      badge: 'Archived',
      icon: <AlertCircle className="w-6 h-6 text-rose-600 dark:text-rose-400" />,
      bg: 'bg-rose-50 dark:bg-rose-950/50',
      border: 'border-rose-100 dark:border-rose-900',
    },
    {
      title: 'Conversion Rate',
      value: `${conversionRate}%`,
      badge: 'Target: 25%',
      icon: <Percent className="w-6 h-6 text-purple-600 dark:text-purple-400" />,
      bg: 'bg-purple-50 dark:bg-purple-950/50',
      border: 'border-purple-100 dark:border-purple-900',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 my-6">
      {cards.map((card, i) => (
        <div
          key={i}
          className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-xs border border-slate-100 dark:border-slate-700/80 transition-all duration-200 hover:shadow-md hover:border-slate-200 dark:hover:border-slate-600 relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {card.title}
            </span>
            <div className={`p-2.5 rounded-xl ${card.bg} border ${card.border}`}>
              {card.icon}
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {card.value}
            </span>
          </div>
          <div className="mt-2 text-xs font-medium text-slate-400 dark:text-slate-500">
            {card.badge}
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-indigo-500/10 to-transparent"></div>
        </div>
      ))}
    </div>
  );
};
