import { ReactNode, useRef, useEffect, useState } from 'react';
import { WindowState } from '../types';

interface WindowProps {
  window: WindowState;
  children: ReactNode;
  onClose: (id: string) => void;
  onMinimize: (id: string) => void;
  onFocus: (id: string) => void;
  onUpdatePosition: (id: string, x: number, y: number) => void;
}

export default function Window({
  window,
  children,
  onClose,
  onMinimize,
  onFocus,
  onUpdatePosition,
}: WindowProps) {
  const windowRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains('title-bar')) {
      onFocus(window.id);
      setIsDragging(true);
      setDragOffset({
        x: e.clientX - window.position.x,
        y: e.clientY - window.position.y,
      });
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newX = Math.max(0, Math.min(e.clientX - dragOffset.x, globalThis.window.innerWidth - 200));
        const newY = Math.max(0, Math.min(e.clientY - dragOffset.y, globalThis.window.innerHeight - 150));
        onUpdatePosition(window.id, newX, newY);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset, window.id, onUpdatePosition]);

  return (
    <div
      ref={windowRef}
      className="win95-window absolute"
      style={{
        left: window.position.x,
        top: window.position.y,
        width: window.size.width,
        height: window.size.height,
        zIndex: window.zIndex,
        cursor: isDragging ? 'grabbing' : 'default',
      }}
      onMouseDown={() => onFocus(window.id)}
    >
      {/* Title Bar */}
      <div
        className="win95-title-bar title-bar cursor-grab"
        onMouseDown={handleMouseDown}
      >
        <span>{window.title}</span>
        <div className="flex gap-1">
          <button
            onClick={() => onMinimize(window.id)}
            className="bg-win95-gray text-black px-2 win95-border hover:win95-border-inset text-xs font-bold"
          >
            _
          </button>
          <button
            onClick={() => onClose(window.id)}
            className="bg-win95-gray text-black px-2 win95-border hover:win95-border-inset text-xs font-bold"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white h-[calc(100%-24px)] overflow-auto">
        {children}
      </div>
    </div>
  );
}
