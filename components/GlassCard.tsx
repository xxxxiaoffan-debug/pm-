import React, { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-glass backdrop-blur-xl border border-glassBorder shadow-glass rounded-3xl p-6 ${className}`}>
      {children}
    </div>
  );
};
