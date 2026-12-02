import { useState, useEffect, useRef } from 'react';

interface NotepadProps {
  content: string;
}

export default function Notepad({ content }: NotepadProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (content && content !== displayedText) {
      setIsTyping(true);
      setDisplayedText('');
      
      let currentIndex = 0;
      const typingInterval = setInterval(() => {
        if (currentIndex < content.length) {
          setDisplayedText(content.slice(0, currentIndex + 1));
          currentIndex++;
          
          // Auto-scroll to bottom
          if (textareaRef.current) {
            textareaRef.current.scrollTop = textareaRef.current.scrollHeight;
          }
        } else {
          clearInterval(typingInterval);
          setIsTyping(false);
        }
      }, 30); // Typewriter speed: 30ms per character

      return () => clearInterval(typingInterval);
    }
  }, [content]);

  return (
    <div className="h-full flex flex-col">
      {/* Menu Bar */}
      <div className="bg-win95-gray win95-border-inset px-2 py-1 text-sm flex gap-4">
        <span className="cursor-pointer hover:bg-win95-title hover:text-white px-2">File</span>
        <span className="cursor-pointer hover:bg-win95-title hover:text-white px-2">Edit</span>
        <span className="cursor-pointer hover:bg-win95-title hover:text-white px-2">Help</span>
      </div>

      {/* Text Area */}
      <textarea
        ref={textareaRef}
        value={displayedText}
        readOnly={isTyping}
        onChange={(e) => !isTyping && setDisplayedText(e.target.value)}
        className="flex-1 p-2 font-mono text-sm resize-none focus:outline-none border-2 border-gray-300"
        placeholder={isTyping ? "👻 The ghost is typing..." : "Start typing..."}
        style={{
          fontFamily: 'Courier New, monospace',
        }}
      />

      {/* Status Bar */}
      <div className="bg-win95-gray win95-border-inset px-2 py-1 text-xs flex justify-between">
        <span>{isTyping ? '👻 Possessed...' : 'Ready'}</span>
        <span>Characters: {displayedText.length}</span>
      </div>
    </div>
  );
}
