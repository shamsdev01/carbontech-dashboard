import React, { memo } from 'react';
import { ArrowRight } from 'lucide-react';

interface ChartCardProps {
  title: string;
  actionText?: string;
  children: React.ReactNode;
}

const ChartCard = memo(({ title, actionText, children }: ChartCardProps) => (
  <section className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
    <div className="flex items-center justify-between mb-6">
      {title && <h2 className="text-base font-semibold text-gray-900">{title}</h2>}
      {actionText && (
        <button 
          className="flex items-center gap-2 text-sm text-gray-900 hover:text-gray-700 transition-colors border border-gray-300 rounded-lg px-3 py-1.5"
          aria-label={actionText}
        >
          {actionText}
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
    {children}
  </section>
));


export default ChartCard;
