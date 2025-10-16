import { useRef, useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Pencil, Paintbrush, Eraser } from 'lucide-react';

const COLORS = [
  '#000000', '#FFFFFF', '#FF0000', '#00FF00', '#0000FF', '#FFFF00',
  '#FF00FF', '#00FFFF', '#800000', '#008000', '#000080', '#808000',
];

export default function Paint() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#000000');
  const [tool, setTool] = useState<'pencil' | 'brush' | 'eraser'>('pencil');
  const [lineWidth, setLineWidth] = useState(2);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.strokeStyle = tool === 'eraser' ? '#FFFFFF' : color;
    ctx.lineWidth = tool === 'brush' ? lineWidth * 2 : lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  return (
    <div className="h-full flex flex-col bg-[#ECE9D8]">
      <div className="border-b border-gray-400 p-1 flex gap-2">
        <div className="flex gap-1">
          <Button
            size="sm"
            variant={tool === 'pencil' ? 'default' : 'secondary'}
            className="h-8 w-8"
            onClick={() => setTool('pencil')}
            data-testid="button-pencil"
          >
            <Pencil className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant={tool === 'brush' ? 'default' : 'secondary'}
            className="h-8 w-8"
            onClick={() => setTool('brush')}
            data-testid="button-brush"
          >
            <Paintbrush className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant={tool === 'eraser' ? 'default' : 'secondary'}
            className="h-8 w-8"
            onClick={() => setTool('eraser')}
            data-testid="button-eraser"
          >
            <Eraser className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex gap-1 flex-wrap">
          {COLORS.map((c) => (
            <button
              key={c}
              className={`w-6 h-6 border-2 ${color === c ? 'border-black' : 'border-gray-400'}`}
              style={{ backgroundColor: c }}
              onClick={() => setColor(c)}
              data-testid={`color-${c}`}
            />
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-auto p-2 bg-gray-400">
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          className="bg-white border-2 border-gray-600 cursor-crosshair"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          data-testid="canvas-paint"
        />
      </div>
    </div>
  );
}
