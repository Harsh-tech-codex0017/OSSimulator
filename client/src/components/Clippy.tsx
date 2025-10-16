import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import clippyImage from '@assets/generated_images/Clippy_Assistant_Character_d500a784.png';

const TIPS = [
  "It looks like you're trying to use Windows XP. Would you like help?",
  "Did you know? You can right-click the desktop for more options!",
  "I see you're having fun. That's wonderful!",
  "Tip: Press Windows key to open the Start menu!",
  "I'm here to help... whether you want it or not! 😊",
];

export default function Clippy() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTip, setCurrentTip] = useState('');

  useEffect(() => {
    const showClippy = () => {
      setCurrentTip(TIPS[Math.floor(Math.random() * TIPS.length)]);
      setIsVisible(true);
      
      setTimeout(() => {
        setIsVisible(false);
      }, 10000);
    };

    const interval = setInterval(showClippy, 30000);
    setTimeout(showClippy, 5000);

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="fixed bottom-16 right-4 bg-[#FFFFD8] border-2 border-black rounded-lg p-3 shadow-xl z-50 max-w-[280px]"
      data-testid="clippy-assistant"
    >
      <Button
        size="icon"
        variant="ghost"
        className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-white border border-black hover:bg-gray-100"
        onClick={() => setIsVisible(false)}
        data-testid="button-close-clippy"
      >
        <X className="h-3 w-3" />
      </Button>
      <div className="flex gap-3">
        <img src={clippyImage} alt="Clippy" className="w-16 h-16 flex-shrink-0" />
        <p className="text-sm" data-testid="text-clippy-tip">{currentTip}</p>
      </div>
    </div>
  );
}
