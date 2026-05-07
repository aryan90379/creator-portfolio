import { ReactNode } from 'react';

export function BentoGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto w-full">
      {children}
    </div>
  );
}

export function BentoCard({ 
  children, 
  className = "", 
  colSpan = 1 
}: { 
  children: ReactNode, 
  className?: string, 
  colSpan?: number 
}) {
  return (
    <div 
      className={`
        relative overflow-hidden rounded-3xl p-6 
        bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl
        hover:bg-white/[0.05] transition-colors duration-500
        ${colSpan === 2 ? 'md:col-span-2' : ''}
        ${colSpan === 3 ? 'md:col-span-3' : ''}
        ${className}
      `}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent pointer-events-none" />
      {children}
    </div>
  );
}