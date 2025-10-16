import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import StartMenu from './StartMenu';

interface TaskbarProps {
  openWindows: Array<{ id: string; title: string; icon?: string }>;
  activeWindow?: string;
  onWindowClick?: (id: string) => void;
}

export default function Taskbar({ openWindows, activeWindow, onWindowClick }: TaskbarProps) {
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes} ${period}`;
  };

  return (
    <>
      {isStartMenuOpen && (
        <StartMenu onClose={() => setIsStartMenuOpen(false)} />
      )}
      <div className="fixed bottom-0 left-0 right-0 h-10 bg-gradient-to-r from-[#245EDC] to-[#3F8CF3] border-t-2 border-[#0831D9] flex items-center px-1 gap-1 z-50">
        <Button
          className="h-8 px-3 bg-gradient-to-b from-[#4CB05B] to-[#3D9E4E] hover:from-[#5CC06B] hover:to-[#4DAE5E] text-white font-bold text-sm rounded-r-lg rounded-l-3xl border-2 border-[#2E7D3C] shadow-md"
          onClick={() => setIsStartMenuOpen(!isStartMenuOpen)}
          data-testid="button-start"
        >
          <span className="mr-1">⊞</span> start
        </Button>
        
        <div className="h-8 w-px bg-[#0831D9]" />
        
        <div className="flex-1 flex gap-1 overflow-x-auto">
          {openWindows.map((window) => (
            <Button
              key={window.id}
              variant={activeWindow === window.id ? "default" : "secondary"}
              className={`h-8 px-3 max-w-[160px] text-xs font-normal justify-start ${
                activeWindow === window.id
                  ? 'bg-[#1A4BA8] hover:bg-[#1A4BA8]'
                  : 'bg-[#245EDC] hover:bg-[#3F8CF3]'
              }`}
              onClick={() => onWindowClick?.(window.id)}
              data-testid={`taskbar-window-${window.id}`}
            >
              {window.icon && (
                <img src={window.icon} alt="" className="w-4 h-4 mr-1 flex-shrink-0" />
              )}
              <span className="truncate text-white">{window.title}</span>
            </Button>
          ))}
        </div>
        
        <div className="h-8 w-px bg-[#0831D9]" />
        
        <div className="h-8 px-3 flex items-center bg-[#0FA9EA] text-white text-xs font-bold min-w-[80px] justify-center" data-testid="text-clock">
          {formatTime(currentTime)}
        </div>
      </div>
    </>
  );
}
