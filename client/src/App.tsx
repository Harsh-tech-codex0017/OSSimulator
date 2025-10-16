import { useState } from 'react';
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";
import Desktop from './components/Desktop';
import Taskbar from './components/Taskbar';
import XPWindow from './components/XPWindow';
import Notepad from './components/Notepad';
import Paint from './components/Paint';
import CommandPrompt from './components/CommandPrompt';
import Minesweeper from './components/Minesweeper';
import Solitaire from './components/Solitaire';
import FileExplorer from './components/FileExplorer';
import Clippy from './components/Clippy';
import BSOD from './components/BSOD';

import notepadIcon from '@assets/generated_images/Notepad_Application_Icon_c0dca939.png';
import paintIcon from '@assets/generated_images/MS_Paint_Icon_2cb3d49e.png';
import cmdIcon from '@assets/generated_images/Command_Prompt_Icon_93320149.png';
import minesweeperIcon from '@assets/generated_images/Minesweeper_Game_Icon_af02d13e.png';
import solitaireIcon from '@assets/generated_images/Solitaire_Game_Icon_f903b7eb.png';
import myComputerIcon from '@assets/generated_images/My_Computer_Icon_519b2a7f.png';

interface Window {
  id: string;
  title: string;
  icon?: string;
  app: string;
  isMinimized: boolean;
  isMaximized: boolean;
}

function App() {
  const [windows, setWindows] = useState<Window[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | undefined>();
  const [showBSOD, setShowBSOD] = useState(false);

  const openApp = (app: string) => {
    const appConfigs: Record<string, { title: string; icon?: string }> = {
      'notepad': { title: 'Notepad - Untitled', icon: notepadIcon },
      'paint': { title: 'untitled - Paint', icon: paintIcon },
      'cmd': { title: 'C:\\WINDOWS\\system32\\cmd.exe', icon: cmdIcon },
      'minesweeper': { title: 'Minesweeper', icon: minesweeperIcon },
      'solitaire': { title: 'Solitaire', icon: solitaireIcon },
      'my-computer': { title: 'My Computer', icon: myComputerIcon },
    };

    const config = appConfigs[app];
    if (!config) return;

    const newWindow: Window = {
      id: `${app}-${Date.now()}`,
      title: config.title,
      icon: config.icon,
      app,
      isMinimized: false,
      isMaximized: false,
    };

    setWindows([...windows, newWindow]);
    setActiveWindowId(newWindow.id);
  };

  const closeWindow = (id: string) => {
    setWindows(windows.filter((w) => w.id !== id));
    if (activeWindowId === id) {
      setActiveWindowId(windows.find((w) => w.id !== id)?.id);
    }
  };

  const toggleMaximize = (id: string) => {
    setWindows(
      windows.map((w) =>
        w.id === id ? { ...w, isMaximized: !w.isMaximized } : w
      )
    );
  };

  const minimizeWindow = (id: string) => {
    setWindows(
      windows.map((w) =>
        w.id === id ? { ...w, isMinimized: true } : w
      )
    );
    // Set active window to the next non-minimized window
    const nextWindow = windows.find((w) => w.id !== id && !w.isMinimized);
    setActiveWindowId(nextWindow?.id);
  };

  const renderApp = (app: string) => {
    switch (app) {
      case 'notepad':
        return <Notepad />;
      case 'paint':
        return <Paint />;
      case 'cmd':
        return <CommandPrompt />;
      case 'minesweeper':
        return <Minesweeper />;
      case 'solitaire':
        return <Solitaire />;
      case 'my-computer':
        return <FileExplorer />;
      default:
        return <div className="p-4">Application not found</div>;
    }
  };

  if (showBSOD) {
    return <BSOD />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="h-screen overflow-hidden">
          <Desktop onIconClick={openApp}>
            {windows.map((window, index) => (
              <XPWindow
                key={window.id}
                title={window.title}
                icon={window.icon}
                onClose={() => closeWindow(window.id)}
                defaultX={100 + index * 30}
                defaultY={100 + index * 30}
                isActive={activeWindowId === window.id}
                onFocus={() => setActiveWindowId(window.id)}
                isMaximized={window.isMaximized}
                onMaximize={() => toggleMaximize(window.id)}
                isMinimized={window.isMinimized}
                onMinimize={() => minimizeWindow(window.id)}
              >
                {renderApp(window.app)}
              </XPWindow>
            ))}
          </Desktop>
          <Taskbar
            openWindows={windows.map((w) => ({ id: w.id, title: w.title, icon: w.icon }))}
            activeWindow={activeWindowId}
            onWindowClick={(id) => {
              setActiveWindowId(id);
              setWindows(
                windows.map((w) =>
                  w.id === id ? { ...w, isMinimized: false } : w
                )
              );
            }}
          />
          <Clippy />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
