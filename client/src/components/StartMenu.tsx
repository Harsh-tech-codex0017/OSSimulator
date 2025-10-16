import { Button } from '@/components/ui/button';
import myComputerIcon from '@assets/generated_images/My_Computer_Icon_519b2a7f.png';
import notepadIcon from '@assets/generated_images/Notepad_Application_Icon_c0dca939.png';
import paintIcon from '@assets/generated_images/MS_Paint_Icon_2cb3d49e.png';
import cmdIcon from '@assets/generated_images/Command_Prompt_Icon_93320149.png';
import minesweeperIcon from '@assets/generated_images/Minesweeper_Game_Icon_af02d13e.png';
import solitaireIcon from '@assets/generated_images/Solitaire_Game_Icon_f903b7eb.png';
import { LogOut, Settings } from 'lucide-react';

interface StartMenuProps {
  onClose: () => void;
  onAppClick?: (app: string) => void;
}

export default function StartMenu({ onClose, onAppClick }: StartMenuProps) {
  const handleAppClick = (app: string) => {
    onAppClick?.(app);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="fixed bottom-10 left-0 w-[380px] h-[480px] bg-white border-2 border-[#0831D9] rounded-tr-lg shadow-2xl z-50 flex" data-testid="start-menu">
        <div className="w-[60px] bg-gradient-to-b from-[#245EDC] to-[#0831D9] rounded-bl flex flex-col justify-end p-2">
          <div className="text-white font-bold text-xl transform -rotate-90 origin-bottom-left translate-y-12 translate-x-2 whitespace-nowrap">
            Windows XP
          </div>
        </div>
        
        <div className="flex-1 flex flex-col">
          <div className="bg-gradient-to-b from-[#5A8DEE] to-[#245EDC] p-2 flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-xl">
              👤
            </div>
            <span className="text-white font-bold">User</span>
          </div>
          
          <div className="flex-1 overflow-y-auto py-1">
            <Button
              variant="ghost"
              className="w-full h-8 justify-start px-3 hover:bg-xp-menuhover rounded-none text-foreground"
              onClick={() => handleAppClick('my-computer')}
              data-testid="menu-my-computer"
            >
              <img src={myComputerIcon} alt="" className="w-6 h-6 mr-2" />
              <span className="text-sm font-bold">My Computer</span>
            </Button>
            
            <div className="h-px bg-gray-300 my-1 mx-2" />
            
            <div className="px-2 py-1">
              <p className="text-xs font-bold text-gray-600 mb-1">Programs</p>
              
              <Button
                variant="ghost"
                className="w-full h-8 justify-start px-2 hover:bg-xp-menuhover rounded-none"
                onClick={() => handleAppClick('notepad')}
                data-testid="menu-notepad"
              >
                <img src={notepadIcon} alt="" className="w-5 h-5 mr-2" />
                <span className="text-sm">Notepad</span>
              </Button>
              
              <Button
                variant="ghost"
                className="w-full h-8 justify-start px-2 hover:bg-xp-menuhover rounded-none"
                onClick={() => handleAppClick('paint')}
                data-testid="menu-paint"
              >
                <img src={paintIcon} alt="" className="w-5 h-5 mr-2" />
                <span className="text-sm">Paint</span>
              </Button>
              
              <Button
                variant="ghost"
                className="w-full h-8 justify-start px-2 hover:bg-xp-menuhover rounded-none"
                onClick={() => handleAppClick('cmd')}
                data-testid="menu-cmd"
              >
                <img src={cmdIcon} alt="" className="w-5 h-5 mr-2" />
                <span className="text-sm">Command Prompt</span>
              </Button>
            </div>
            
            <div className="h-px bg-gray-300 my-1 mx-2" />
            
            <div className="px-2 py-1">
              <p className="text-xs font-bold text-gray-600 mb-1">Games</p>
              
              <Button
                variant="ghost"
                className="w-full h-8 justify-start px-2 hover:bg-xp-menuhover rounded-none"
                onClick={() => handleAppClick('minesweeper')}
                data-testid="menu-minesweeper"
              >
                <img src={minesweeperIcon} alt="" className="w-5 h-5 mr-2" />
                <span className="text-sm">Minesweeper</span>
              </Button>
              
              <Button
                variant="ghost"
                className="w-full h-8 justify-start px-2 hover:bg-xp-menuhover rounded-none"
                onClick={() => handleAppClick('solitaire')}
                data-testid="menu-solitaire"
              >
                <img src={solitaireIcon} alt="" className="w-5 h-5 mr-2" />
                <span className="text-sm">Solitaire</span>
              </Button>
            </div>
          </div>
          
          <div className="border-t border-gray-300 p-1 bg-[#5A8DEE] flex gap-1">
            <Button
              variant="ghost"
              className="flex-1 h-8 justify-start px-2 hover:bg-xp-menuhover text-white rounded-sm"
              data-testid="menu-settings"
            >
              <Settings className="w-4 h-4 mr-2" />
              <span className="text-xs">Settings</span>
            </Button>
            <Button
              variant="ghost"
              className="flex-1 h-8 justify-start px-2 hover:bg-xp-menuhover text-white rounded-sm"
              data-testid="menu-shutdown"
            >
              <LogOut className="w-4 h-4 mr-2" />
              <span className="text-xs">Turn Off</span>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
