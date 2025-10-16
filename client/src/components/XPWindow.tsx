import { useState, useEffect } from 'react';
import { X, Minus, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface XPWindowProps {
  title: string;
  icon?: string;
  children: React.ReactNode;
  onClose?: () => void;
  defaultWidth?: number;
  defaultHeight?: number;
  defaultX?: number;
  defaultY?: number;
  isActive?: boolean;
  onFocus?: () => void;
  isMaximized?: boolean;
  onMaximize?: () => void;
  isMinimized?: boolean;
  onMinimize?: () => void;
}

export default function XPWindow({
  title,
  icon,
  children,
  onClose,
  defaultWidth = 600,
  defaultHeight = 400,
  defaultX = 100,
  defaultY = 100,
  isActive = true,
  onFocus,
  isMaximized = false,
  onMaximize,
  isMinimized = false,
  onMinimize,
}: XPWindowProps) {
  const [position, setPosition] = useState({ x: defaultX, y: defaultY });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState({ width: defaultWidth, height: defaultHeight });

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.window-controls')) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    onFocus?.();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging && !isMaximized) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: Math.max(0, e.clientY - dragStart.y),
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  const windowStyle = isMaximized
    ? { left: 0, top: 0, width: '100%', height: 'calc(100% - 40px)' }
    : { left: position.x, top: position.y, width: size.width, height: size.height };

  return (
    <div
      className={`absolute bg-xp-window border-2 rounded-t-lg shadow-xl animate-window-open ${
        isActive ? 'border-xp-border z-50' : 'border-gray-400 z-40'
      } ${isMinimized ? 'hidden' : ''}`}
      style={windowStyle}
      onClick={onFocus}
      data-testid={`window-${title.toLowerCase().replace(/\s/g, '-')}`}
    >
      <div
        className={`h-7 rounded-t-md flex items-center justify-between px-1 cursor-move select-none ${
          isActive
            ? 'bg-gradient-to-r from-[#0054E3] to-[#3F8CF3]'
            : 'bg-gradient-to-r from-gray-400 to-gray-500'
        }`}
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-1">
          {icon && <img src={icon} alt="" className="w-4 h-4" />}
          <span className="text-white font-bold text-[11px]">{title}</span>
        </div>
        <div className="window-controls flex items-center gap-0.5">
          <Button
            size="icon"
            variant="ghost"
            className="h-5 w-5 hover:bg-[#1E61D5] active:bg-[#1850B5] rounded-sm"
            onClick={onMinimize}
            data-testid="button-minimize"
          >
            <Minus className="h-3 w-3 text-white" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-5 w-5 hover:bg-[#1E61D5] active:bg-[#1850B5] rounded-sm"
            onClick={onMaximize}
            data-testid="button-maximize"
          >
            <Square className="h-3 w-3 text-white" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-5 w-5 hover:bg-destructive active:bg-destructive/90 rounded-sm"
            onClick={onClose}
            data-testid="button-close"
          >
            <X className="h-3 w-3 text-white" />
          </Button>
        </div>
      </div>
      <div className="bg-xp-window h-[calc(100%-28px)] overflow-auto">{children}</div>
    </div>
  );
}
