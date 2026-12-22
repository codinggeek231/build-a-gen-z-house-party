import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Flame, LayoutGrid, MessageCircle, Music2 } from 'lucide-react';
import { TabId } from '../types';

interface FloatingDockProps {
  activeTab: TabId;
  onChange: (tab: TabId) => void;
  unreadChat: number;
  isPlaying: boolean;
}

const ITEMS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Tonight', icon: LayoutGrid },
  { id: 'aux', label: 'Aux', icon: Music2 },
  { id: 'crowd', label: 'Crowd', icon: Flame },
  { id: 'chat', label: 'Chat', icon: MessageCircle },
  { id: 'dump', label: 'Dump', icon: Camera },
];

export const FloatingDock: React.FC<FloatingDockProps> = ({
  activeTab,
  onChange,
  unreadChat,
  isPlaying,
}) => {
  return (
    <div className="fixed bottom-4 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none pb-safe">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-[#1C142B]/90 backdrop-blur-xl px-2 py-2 border border-white/15 shadow-[0_18px_45px_-8px_rgba(12,7,22,0.75)]"
      >
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className="relative flex items-center justify-center h-12 w-12 sm:w-auto sm:px-4 rounded-full transition-colors focus:outline-none"
              aria-label={item.label}
              aria-current={active ? 'page' : undefined}
            >
              {active && (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-white via-[#F1E8FF] to-[#D9FF66] shadow-[0_0_24px_rgba(217,255,102,0.45)]"
                />
              )}
              <span
                className={`relative z-10 flex items-center gap-2 ${
                  active ? 'text-[#171124]' : 'text-white/70 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden sm:inline text-xs font-bold tracking-tight">
                  {item.label}
                </span>
              </span>

              {item.id === 'chat' && unreadChat > 0 && !active && (
                <span className="absolute top-1.5 right-1.5 sm:right-2 z-20 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D9FF66] px-1 text-[10px] font-extrabold text-[#171124]">
                  {unreadChat}
                </span>
              )}

              {item.id === 'aux' && isPlaying && !active && (
                <span className="absolute top-2 right-2 z-20 h-2 w-2 rounded-full bg-[#FF4D73] animate-pulse" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
