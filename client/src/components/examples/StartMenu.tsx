import { useState } from 'react';
import StartMenu from '../StartMenu';
import { Button } from '@/components/ui/button';

export default function StartMenuExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="relative w-full h-screen bg-xp-desktop">
      <div className="fixed bottom-0 left-0 right-0 h-10 bg-gradient-to-r from-[#245EDC] to-[#3F8CF3] border-t-2 border-[#0831D9] flex items-center px-1">
        <Button
          className="h-8 px-3 bg-gradient-to-b from-[#4CB05B] to-[#3D9E4E] text-white font-bold"
          onClick={() => setIsOpen(!isOpen)}
        >
          start
        </Button>
      </div>
      {isOpen && <StartMenu onClose={() => setIsOpen(false)} />}
    </div>
  );
}
