import XPWindow from '../XPWindow';
import FileExplorer from '../FileExplorer';
import myComputerIcon from '@assets/generated_images/My_Computer_Icon_519b2a7f.png';

export default function FileExplorerExample() {
  return (
    <div className="relative w-full h-screen bg-xp-desktop">
      <XPWindow
        title="My Computer"
        icon={myComputerIcon}
        defaultWidth={700}
        defaultHeight={500}
      >
        <FileExplorer />
      </XPWindow>
    </div>
  );
}
