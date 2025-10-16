import { useState } from 'react';
import ContextMenu from '../ContextMenu';

export default function ContextMenuExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="relative w-full h-screen bg-xp-desktop">
      {isOpen && (
        <ContextMenu
          x={200}
          y={200}
          onClose={() => setIsOpen(false)}
          onAction={(action) => console.log('Action:', action)}
        />
      )}
    </div>
  );
}
