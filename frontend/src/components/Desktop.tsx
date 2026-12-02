import { ReactNode } from 'react';
import { AppType } from '../types';

interface DesktopProps {
  children: ReactNode;
  onOpenWindow: (appType: AppType) => void;
}

export default function Desktop({ children, onOpenWindow }: DesktopProps) {
  const desktopIcons = [
    { name: 'Possessed\nNotepad', icon: '📝', appType: 'notepad' as AppType },
    { name: 'NecroPaint', icon: '🎨', appType: 'paint' as AppType },
    { name: 'Ghost\nTerminal', icon: '👻', appType: 'terminal' as AppType },
  ];

  return (
    <div className="flex-1 relative overflow-hidden p-4">
      {/* Desktop Icons */}
      <div className="flex flex-col gap-6">
        {desktopIcons.map((icon) => (
          <button
            key={icon.name}
            onDoubleClick={() => onOpenWindow(icon.appType)}
            className="flex flex-col items-center w-20 cursor-pointer hover:bg-win95-title hover:bg-opacity-30 rounded p-2"
          >
            <div className="text-4xl mb-1">{icon.icon}</div>
            <div className="text-white text-xs text-center whitespace-pre-line leading-tight font-bold"
              style={{ textShadow: '1px 1px 2px black' }}>
              {icon.name}
            </div>
          </button>
        ))}
      </div>

      {/* Windows */}
      {children}
    </div>
  );
}
