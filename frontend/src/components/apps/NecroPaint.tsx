import { useState, useEffect } from 'react';

interface NecroPaintProps {
  initialPixels?: string[][];
}

export default function NecroPaint({ initialPixels }: NecroPaintProps) {
  const canvasSize = 16;
  const [pixels, setPixels] = useState<string[][]>(
    initialPixels || Array(canvasSize).fill(null).map(() => Array(canvasSize).fill('#ffffff'))
  );
  const [selectedColor, setSelectedColor] = useState('#000000');
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<'brush' | 'eraser'>('brush');

  const palette = [
    '#000000', '#808080', '#c0c0c0', '#ffffff',
    '#800000', '#ff0000', '#808000', '#ffff00',
    '#008000', '#00ff00', '#008080', '#00ffff',
    '#000080', '#0000ff', '#800080', '#ff00ff',
  ];

  const handlePixelClick = (row: number, col: number) => {
    const newPixels = [...pixels];
    newPixels[row][col] = tool === 'brush' ? selectedColor : '#ffffff';
    setPixels(newPixels);
  };

  const handleMouseDown = (row: number, col: number) => {
    setIsDrawing(true);
    handlePixelClick(row, col);
  };

  const handleMouseEnter = (row: number, col: number) => {
    if (isDrawing) {
      handlePixelClick(row, col);
    }
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  useEffect(() => {
    document.addEventListener('mouseup', handleMouseUp);
    return () => document.removeEventListener('mouseup', handleMouseUp);
  }, []);

  const clearCanvas = () => {
    setPixels(Array(canvasSize).fill(null).map(() => Array(canvasSize).fill('#ffffff')));
  };

  return (
    <div className="h-full flex flex-col p-4 bg-win95-gray">
      {/* Toolbar */}
      <div className="mb-4 flex gap-2 items-center">
        <div className="flex gap-1">
          <button
            onClick={() => setTool('brush')}
            className={`win95-button ${tool === 'brush' ? 'win95-border-inset' : ''}`}
          >
            🖌️ Brush
          </button>
          <button
            onClick={() => setTool('eraser')}
            className={`win95-button ${tool === 'eraser' ? 'win95-border-inset' : ''}`}
          >
            🧹 Eraser
          </button>
        </div>
        <button onClick={clearCanvas} className="win95-button">
          🗑️ Clear
        </button>
      </div>

      <div className="flex gap-4">
        {/* Canvas */}
        <div className="win95-border-inset p-2 bg-white">
          <div className="inline-block" style={{ userSelect: 'none' }}>
            {pixels.map((row, rowIndex) => (
              <div key={rowIndex} className="flex">
                {row.map((color, colIndex) => (
                  <div
                    key={`${rowIndex}-${colIndex}`}
                    onMouseDown={() => handleMouseDown(rowIndex, colIndex)}
                    onMouseEnter={() => handleMouseEnter(rowIndex, colIndex)}
                    className="cursor-crosshair border border-gray-200 pixel-art"
                    style={{
                      width: '20px',
                      height: '20px',
                      backgroundColor: color,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Color Palette */}
        <div className="flex flex-col gap-2">
          <div className="win95-border-inset p-2 bg-white">
            <div className="text-xs mb-2 font-bold">Current Color:</div>
            <div
              className="w-16 h-16 border-2 border-black"
              style={{ backgroundColor: selectedColor }}
            />
          </div>
          
          <div className="win95-border-inset p-2 bg-white">
            <div className="text-xs mb-2 font-bold">Palette:</div>
            <div className="grid grid-cols-4 gap-1">
              {palette.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 cursor-pointer border-2 ${
                    selectedColor === color ? 'border-black' : 'border-gray-400'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="mt-4 win95-border-inset p-2 bg-white inline-block">
        <div className="text-xs mb-1 font-bold">Preview (Actual Size):</div>
        <div className="inline-block pixel-art">
          {pixels.map((row, rowIndex) => (
            <div key={rowIndex} className="flex">
              {row.map((color, colIndex) => (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  style={{
                    width: '2px',
                    height: '2px',
                    backgroundColor: color,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
