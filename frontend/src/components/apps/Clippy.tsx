import { useState, useRef, useEffect } from 'react';
import { AgentAction } from '../../types';

interface ClippyProps {
  onExecuteActions: (actions: AgentAction[]) => void;
}

export default function Clippy({ onExecuteActions }: ClippyProps) {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    {
      role: 'assistant',
      content: "👻 Hello! I'm Haunted Clippy, your possessed AI assistant. I can help you with:\n\n• Writing spooky stories in Notepad\n• Creating pixel art in NecroPaint\n• Running terminal commands\n\nTry a haunted prompt below or just chat with me!",
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const hauntedPrompts = [
    { emoji: '📝', label: 'Spooky Story', prompt: 'Write a short spooky Halloween story' },
    { emoji: '🎨', label: 'Ghost Pixel Art', prompt: 'Draw a cute ghost in pixel art' },
    { emoji: '💀', label: 'System Check', prompt: 'Run a haunted system diagnostic' },
    { emoji: '🕷️', label: 'Spider Art', prompt: 'Draw a creepy spider in NecroPaint' },
  ];

  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || input.trim();
    if (!textToSend || isLoading) return;

    setInput('');
    setIsLoading(true);

    // Add user message
    const newMessages = [...messages, { role: 'user' as const, content: textToSend }];
    setMessages(newMessages);

    try {
      // Call backend API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();

      // Add assistant response
      setMessages([
        ...newMessages,
        { role: 'assistant', content: data.speech || data.response },
      ]);

      // Execute actions if any
      if (data.actions && data.actions.length > 0) {
        await onExecuteActions(data.actions);
      }
    } catch (error) {
      console.error('Error calling API:', error);
      
      // Fallback to demo mode
      const demoResponse = generateDemoResponse(textToSend);
      setMessages([
        ...newMessages,
        { role: 'assistant', content: demoResponse.speech },
      ]);

      if (demoResponse.actions.length > 0) {
        await onExecuteActions(demoResponse.actions);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const generateDemoResponse = (prompt: string): { speech: string; actions: AgentAction[] } => {
    const lowerPrompt = prompt.toLowerCase();

    if (lowerPrompt.includes('story') || lowerPrompt.includes('write') || lowerPrompt.includes('notepad')) {
      return {
        speech: "👻 Ooh, a spooky story! Let me channel the spirits and write something terrifying in Notepad...",
        actions: [
          {
            app: 'notepad',
            command: 'write',
            content: `THE HAUNTED DESKTOP
By: Ghost Writer

It was a dark and stormy Halloween night. Sarah sat alone at her computer, the glow of the screen illuminating her worried face.

"This can't be real," she whispered, watching as the cursor moved on its own across the screen.

The Windows 95 desktop flickered. Icons rearranged themselves into sinister patterns. The Start Menu opened by itself, revealing programs she had never installed: "Possessed Notepad," "NecroPaint," "Ghost Terminal."

She tried to click away, but her mouse wouldn't respond. Text began appearing in Notepad, one letter at a time:

"W E   A R E   H E R E . . ."

Sarah's blood ran cold. The spirits had taken control. Her computer was no longer hers—it belonged to the digital ghosts of the Necro95 OS.

And they were just getting started.

THE END... OR IS IT? 👻`,
          },
        ],
      };
    }

    if (lowerPrompt.includes('ghost') || lowerPrompt.includes('pixel') || lowerPrompt.includes('paint') || lowerPrompt.includes('draw')) {
      return {
        speech: "👻 Perfect! I'll summon a friendly ghost in NecroPaint. Watch as the pixels come alive!",
        actions: [
          {
            app: 'paint',
            command: 'draw',
            content: 'ghost',
          },
        ],
      };
    }

    if (lowerPrompt.includes('spider')) {
      return {
        speech: "🕷️ Eek! A creepy crawly spider coming right up in NecroPaint!",
        actions: [
          {
            app: 'paint',
            command: 'draw',
            content: 'spider',
          },
        ],
      };
    }

    if (lowerPrompt.includes('terminal') || lowerPrompt.includes('command') || lowerPrompt.includes('system') || lowerPrompt.includes('check') || lowerPrompt.includes('diagnostic')) {
      return {
        speech: "💀 Running a haunted system diagnostic in the Ghost Terminal...",
        actions: [
          {
            app: 'terminal',
            command: 'status',
          },
        ],
      };
    }

    if (lowerPrompt.includes('ping')) {
      return {
        speech: "🌐 Testing the spectral network connection...",
        actions: [
          {
            app: 'terminal',
            command: 'ping github.com',
          },
        ],
      };
    }

    // Default response
    return {
      speech: "👻 I'm Haunted Clippy! I can help you:\n\n• Write spooky stories (try: 'write a scary story')\n• Create pixel art (try: 'draw a ghost')\n• Run terminal commands (try: 'check system status')\n\nWhat would you like to do?",
      actions: [],
    };
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-purple-50 to-blue-50">
      {/* Clippy Avatar */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-3 flex items-center gap-3">
        <div className="text-4xl animate-bounce">📎👻</div>
        <div>
          <div className="font-bold">Haunted Clippy</div>
          <div className="text-xs opacity-90">Possessed AI Assistant</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-purple-100 p-2 border-b-2 border-purple-300">
        <div className="text-xs font-bold mb-1 text-purple-800">🎃 Haunted Prompts:</div>
        <div className="flex flex-wrap gap-1">
          {hauntedPrompts.map((preset, index) => (
            <button
              key={index}
              onClick={() => handleSend(preset.prompt)}
              disabled={isLoading}
              className="win95-button text-xs flex items-center gap-1 disabled:opacity-50"
            >
              <span>{preset.emoji}</span>
              <span>{preset.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-auto p-4 space-y-3">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.role === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white win95-border text-black'
              }`}
            >
              <div className="text-sm whitespace-pre-wrap">{message.content}</div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white win95-border rounded-lg p-3">
              <div className="text-sm text-gray-500">👻 Channeling spirits...</div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="p-3 bg-win95-gray win95-border">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="Ask Haunted Clippy anything..."
            className="flex-1 px-3 py-2 win95-border-inset focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="win95-button disabled:opacity-50"
          >
            Send 👻
          </button>
        </div>
      </form>
    </div>
  );
}
