import { useState } from 'react';
import blissWallpaper from '@assets/generated_images/Windows_XP_Bliss_Wallpaper_92f7a6f1.png';
import myComputerIcon from '@assets/generated_images/My_Computer_Icon_519b2a7f.png';
import notepadIcon from '@assets/generated_images/Notepad_Application_Icon_c0dca939.png';
import paintIcon from '@assets/generated_images/MS_Paint_Icon_2cb3d49e.png';
import ContextMenu from './ContextMenu';

interface DesktopIcon {
  id: string;
  name: string;
  icon: string;
  onClick: () => void;
}

interface DesktopProps {
  onIconClick?: (id: string) => void;
  children?: React.ReactNode;
}

export default function Desktop({ onIconClick, children }: DesktopProps) {
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  const icons: DesktopIcon[] = [
    { id: 'my-computer', name: 'My Computer', icon: myComputerIcon, onClick: () => onIconClick?.('my-computer') },
    { id: 'notepad', name: 'Notepad', icon: notepadIcon, onClick: () => onIconClick?.('notepad') },
    { id: 'paint', name: 'Paint', icon: paintIcon, onClick: () => onIconClick?.('paint') },
  ];

  const handleRightClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handleIconClick = (id: string, callback: () => void) => {
    setSelectedIcon(id);
    callback();
  };

  return (
    <div
      className="relative w-full h-screen overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${blissWallpaper})` }}
      onContextMenu={handleRightClick}
      onClick={() => setSelectedIcon(null)}
    >
      <div className="absolute inset-0 grid grid-cols-5 gap-4 p-4 content-start" onClick={(e) => e.stopPropagation()}>
        {icons.map((icon) => (
          <button
            key={icon.id}
            className={`flex flex-col items-center gap-1 p-2 rounded group ${
              selectedIcon === icon.id ? 'bg-[#3166D5]/50 border border-dotted border-white' : ''
            }`}
            onClick={(e) => {
              e.stopPropagation();
              handleIconClick(icon.id, icon.onClick);
            }}
            onDoubleClick={icon.onClick}
            data-testid={`icon-${icon.id}`}
          >
            <img src={icon.icon} alt={icon.name} className="w-8 h-8" />
            <span
              className="text-xs font-bold text-white text-center"
              style={{
                textShadow: '1px 1px 2px black, -1px -1px 2px black, 1px -1px 2px black, -1px 1px 2px black',
              }}
            >
              {icon.name}
            </span>
          </button>
        ))}
      </div>
      
      {children}
      
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onClose={() => setContextMenu(null)}
        />
      )}
    </div>
  );
}
