import { useState, useEffect } from 'react';
import { WindowState, AppType } from '../types';
import StartMenu from './StartMenu';

interface TaskbarProps {
  windows: WindowState[];
  onWindowClick: (id: string) => void;
  onOpenWindow: (appType: AppType) => void;
}

export default function Taskbar({ windows, onWindowClick, onOpenWindow }: TaskbarProps) {
  const [showStartMenu, setShowStartMenu] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    const hours = date.getHours() % 12 || 12;
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = date.getHours() >= 12 ? 'PM' : 'AM';
    return `${hours}:${minutes} ${ampm}`;
  };

  return (
    <>
      {showStartMenu && (
        <StartMenu 
          onClose={() => setShowStartMenu(false)} 
          onOpenWindow={onOpenWindow}
        />
      )}
      
      <div className="h-10 bg-win95-gray win95-border flex items-center px-1 gap-1 relative z-50">
        {/* Start Button */}
        <button
          onClick={() => setShowStartMenu(!showStartMenu)}
          className="win95-button flex items-center gap-2 font-bold"
        >
          <span className="text-lg">🪟</span>
          <span>Start</span>
        </button>

        {/* Window Buttons */}
        <div className="flex-1 flex gap-1 overflow-x-auto">
          {windows.map((window) => (
            <button
              key={window.id}
              onClick={() => onWindowClick(window.id)}
              className={`win95-button text-xs min-w-[120px] max-w-[150px] truncate ${
                !window.isMinimized ? 'win95-border-inset' : ''
              }`}
            >
              {window.title}
            </button>
          ))}
        </div>

        {/* System Tray */}
        <div className="win95-border-inset px-2 py-1 text-sm">
          {formatTime(time)}
        </div>
      </div>
    </>
  );
}
