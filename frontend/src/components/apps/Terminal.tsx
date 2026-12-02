import { useState, useEffect, useRef } from 'react';

interface TerminalProps {
  command?: string;
}

interface LogEntry {
  text: string;
  type: 'command' | 'output' | 'error' | 'success';
}

export default function Terminal({ command }: TerminalProps) {
  const [logs, setLogs] = useState<LogEntry[]>([
    { text: 'Ghost Terminal v1.0.95', type: 'success' },
    { text: 'Type "help" for available commands', type: 'output' },
    { text: '', type: 'output' },
  ]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const logsEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  useEffect(() => {
    if (command) {
      executeCommand(command);
    }
  }, [command]);

  const simulateCommandOutput = (cmd: string): LogEntry[] => {
    const lowerCmd = cmd.toLowerCase().trim();

    if (lowerCmd === 'help') {
      return [
        { text: 'Available commands:', type: 'success' },
        { text: '  help     - Show this help message', type: 'output' },
        { text: '  dir      - List directory contents', type: 'output' },
        { text: '  ping     - Test network connectivity', type: 'output' },
        { text: '  status   - Show system status', type: 'output' },
        { text: '  clear    - Clear the terminal', type: 'output' },
        { text: '  ghost    - Summon a ghost', type: 'output' },
      ];
    }

    if (lowerCmd === 'dir') {
      return [
        { text: ' Volume in drive C is NECRO95', type: 'output' },
        { text: ' Directory of C:\\WINDOWS\\DESKTOP', type: 'output' },
        { text: '', type: 'output' },
        { text: '📝 NOTEPAD.EXE    24,576  10-31-95  11:59p', type: 'output' },
        { text: '🎨 PAINT.EXE      32,768  10-31-95  11:59p', type: 'output' },
        { text: '👻 CLIPPY.EXE     16,384  10-31-95  11:59p', type: 'output' },
        { text: '        3 file(s)     73,728 bytes', type: 'output' },
      ];
    }

    if (lowerCmd.startsWith('ping')) {
      return [
        { text: 'Pinging github.com [140.82.121.4]...', type: 'output' },
        { text: 'Reply from 140.82.121.4: bytes=32 time=23ms TTL=128 👻', type: 'success' },
        { text: 'Reply from 140.82.121.4: bytes=32 time=24ms TTL=128 👻', type: 'success' },
        { text: 'Reply from 140.82.121.4: bytes=32 time=22ms TTL=128 👻', type: 'success' },
        { text: 'Ping statistics: Packets: Sent = 3, Received = 3, Lost = 0', type: 'output' },
      ];
    }

    if (lowerCmd === 'status') {
      return [
        { text: '=== System Status ===', type: 'success' },
        { text: 'OS: Necro95 OS v1.0', type: 'output' },
        { text: 'Memory: 666 MB available', type: 'output' },
        { text: 'Spirits: 3 active', type: 'output' },
        { text: 'Haunted Processes: 13', type: 'output' },
        { text: 'Status: POSSESSED 👻', type: 'success' },
      ];
    }

    if (lowerCmd === 'clear') {
      return [];
    }

    if (lowerCmd === 'ghost') {
      return [
        { text: '👻 BOO! A wild ghost appears!', type: 'success' },
        { text: '💀 The terminal is now extra haunted...', type: 'output' },
      ];
    }

    return [
      { text: `Bad command or file name: ${cmd}`, type: 'error' },
      { text: 'Type "help" for available commands', type: 'output' },
    ];
  };

  const executeCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim();
    if (!trimmedCmd) return;

    // Add command to logs
    const newLogs: LogEntry[] = [
      ...logs,
      { text: `C:\\> ${trimmedCmd}`, type: 'command' },
    ];

    // Execute command
    const output = simulateCommandOutput(trimmedCmd);
    
    if (trimmedCmd.toLowerCase() === 'clear') {
      setLogs([
        { text: 'Ghost Terminal v1.0.95', type: 'success' },
        { text: '', type: 'output' },
      ]);
    } else {
      setLogs([...newLogs, ...output, { text: '', type: 'output' }]);
    }

    // Update history
    setCommandHistory([...commandHistory, trimmedCmd]);
    setHistoryIndex(-1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      executeCommand(input);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 
          ? commandHistory.length - 1 
          : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    }
  };

  return (
    <div 
      className="h-full flex flex-col bg-black text-green-400 font-mono text-sm p-4 overflow-hidden"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex-1 overflow-auto mb-2">
        {logs.map((log, index) => (
          <div
            key={index}
            className={`${
              log.type === 'command' 
                ? 'text-yellow-400 font-bold' 
                : log.type === 'error'
                ? 'text-red-500'
                : log.type === 'success'
                ? 'text-green-300'
                : 'text-green-400'
            }`}
          >
            {log.text || '\u00A0'}
          </div>
        ))}
        <div ref={logsEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="flex items-center">
        <span className="text-yellow-400 mr-2">C:\&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none text-green-400 font-mono"
          autoFocus
        />
        <span className="animate-pulse">█</span>
      </form>
    </div>
  );
}
