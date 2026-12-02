import { useState, useCallback } from 'react';
import Desktop from './components/Desktop';
import Taskbar from './components/Taskbar';
import Window from './components/Window';
import Notepad from './components/apps/Notepad';
import NecroPaint from './components/apps/NecroPaint';
import Terminal from './components/apps/Terminal';
import Clippy from './components/apps/Clippy';
import { WindowState, AppType, AgentAction } from './types';

function App() {
  const [windows, setWindows] = useState<WindowState[]>([
    {
      id: 'clippy-1',
      title: 'Haunted Clippy',
      appType: 'clippy',
      isOpen: true,
      isMinimized: false,
      zIndex: 100,
      position: { x: 50, y: 50 },
      size: { width: 400, height: 500 },
    },
  ]);
  const [maxZIndex, setMaxZIndex] = useState(100);

  const openWindow = useCallback((appType: AppType, payload?: any) => {
    const id = `${appType}-${Date.now()}`;
    const titles: Record<AppType, string> = {
      notepad: 'Possessed Notepad',
      paint: 'NecroPaint',
      terminal: 'Ghost Terminal',
      clippy: 'Haunted Clippy',
    };

    const sizes: Record<AppType, { width: number; height: number }> = {
      notepad: { width: 500, height: 400 },
      paint: { width: 600, height: 500 },
      terminal: { width: 600, height: 400 },
      clippy: { width: 400, height: 500 },
    };

    const newZIndex = maxZIndex + 1;
    setMaxZIndex(newZIndex);

    const newWindow: WindowState = {
      id,
      title: titles[appType],
      appType,
      isOpen: true,
      isMinimized: false,
      zIndex: newZIndex,
      position: { x: 100 + windows.length * 30, y: 100 + windows.length * 30 },
      size: sizes[appType],
      payload,
    };

    setWindows((prev) => [...prev, newWindow]);
    return id;
  }, [windows.length, maxZIndex]);

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
  }, []);

  const restoreWindow = useCallback((id: string) => {
    const newZIndex = maxZIndex + 1;
    setMaxZIndex(newZIndex);
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, isMinimized: false, zIndex: newZIndex } : w
      )
    );
  }, [maxZIndex]);

  const focusWindow = useCallback((id: string) => {
    const newZIndex = maxZIndex + 1;
    setMaxZIndex(newZIndex);
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: newZIndex } : w))
    );
  }, [maxZIndex]);

  const updateWindowPosition = useCallback((id: string, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, position: { x, y } } : w))
    );
  }, []);

  const updateWindowPayload = useCallback((id: string, payload: any) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, payload } : w))
    );
  }, []);

  const executeAgentActions = useCallback(async (actions: AgentAction[]) => {
    for (const action of actions) {
      // Find existing window or create new one
      let targetWindow = windows.find(
        (w) => w.appType === action.app && !w.isMinimized
      );

      if (!targetWindow) {
        const windowId = openWindow(action.app, { content: action.content });
        targetWindow = windows.find((w) => w.id === windowId);
      } else {
        // Update existing window with new content
        updateWindowPayload(targetWindow.id, {
          ...targetWindow.payload,
          content: action.content,
          command: action.command,
        });
      }

      // Small delay between actions for visual effect
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }, [windows, openWindow, updateWindowPayload]);

  const renderApp = (window: WindowState) => {
    switch (window.appType) {
      case 'notepad':
        return <Notepad content={window.payload?.content || ''} />;
      case 'paint':
        return <NecroPaint initialPixels={window.payload?.pixels} />;
      case 'terminal':
        return <Terminal command={window.payload?.command} />;
      case 'clippy':
        return <Clippy onExecuteActions={executeAgentActions} />;
      default:
        return <div>Unknown app type</div>;
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-win95-teal overflow-hidden">
      <Desktop onOpenWindow={openWindow}>
        {windows
          .filter((w) => !w.isMinimized)
          .map((window) => (
            <Window
              key={window.id}
              window={window}
              onClose={closeWindow}
              onMinimize={minimizeWindow}
              onFocus={focusWindow}
              onUpdatePosition={updateWindowPosition}
            >
              {renderApp(window)}
            </Window>
          ))}
      </Desktop>
      <Taskbar
        windows={windows}
        onWindowClick={(id) => {
          const window = windows.find((w) => w.id === id);
          if (window?.isMinimized) {
            restoreWindow(id);
          } else {
            focusWindow(id);
          }
        }}
        onOpenWindow={openWindow}
      />
    </div>
  );
}

export default App;
