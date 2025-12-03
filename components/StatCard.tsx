import React, { memo } from 'react';
import { ChevronRight } from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  amount: string;
  subtitle: string;
  actionText: string;
  onAction: () => void;
}

const StatCard = memo(({ icon, title, amount, subtitle, actionText, onAction }: StatCardProps) => (
  <article className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
      {icon}
      <span>{title}</span>
    </div>
    <div className="text-3xl font-bold text-gray-900 mb-1">{amount}</div>
    <div className="text-sm text-gray-400 mb-4">{subtitle}</div>
    <button 
      onClick={onAction}
      className="flex items-center justify-between w-full text-sm text-gray-700 hover:text-gray-900 group"
      aria-label={actionText}
    >
      <span>{actionText}</span>
      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </button>
  </article>
));

StatCard.displayName = 'StatCard';

export default StatCard;