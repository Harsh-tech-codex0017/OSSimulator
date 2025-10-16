import { Button } from '@/components/ui/button';
import { FolderPlus, Image } from 'lucide-react';

interface ContextMenuProps {
  x: number;
  y: number;
  onClose: () => void;
  onAction?: (action: string) => void;
}

export default function ContextMenu({ x, y, onClose, onAction }: ContextMenuProps) {
  const handleAction = (action: string) => {
    onAction?.(action);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div
        className="fixed z-50 bg-[#F0F0F0] border border-[#8A867A] shadow-lg min-w-[180px] py-1"
        style={{ left: x, top: y }}
        data-testid="context-menu"
      >
        <Button
          variant="ghost"
          className="w-full h-6 justify-start px-3 hover:bg-[#0A246A] hover:text-white rounded-none text-sm"
          onClick={() => handleAction('new-folder')}
          data-testid="context-new-folder"
        >
          <FolderPlus className="w-4 h-4 mr-2" />
          Create New Folder
        </Button>
        <div className="h-px bg-[#C6C3BD] my-1 mx-2" />
        <Button
          variant="ghost"
          className="w-full h-6 justify-start px-3 hover:bg-[#0A246A] hover:text-white rounded-none text-sm"
          onClick={() => handleAction('change-wallpaper')}
          data-testid="context-wallpaper"
        >
          <Image className="w-4 h-4 mr-2" />
          Change Wallpaper
        </Button>
      </div>
    </>
  );
}
