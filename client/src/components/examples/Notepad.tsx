import XPWindow from '../XPWindow';
import Notepad from '../Notepad';
import notepadIcon from '@assets/generated_images/Notepad_Application_Icon_c0dca939.png';

export default function NotepadExample() {
  return (
    <div className="relative w-full h-screen bg-xp-desktop">
      <XPWindow
        title="Notepad - Untitled"
        icon={notepadIcon}
        defaultWidth={600}
        defaultHeight={400}
      >
        <Notepad />
      </XPWindow>
    </div>
  );
}
