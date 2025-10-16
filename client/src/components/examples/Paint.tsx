import XPWindow from '../XPWindow';
import Paint from '../Paint';
import paintIcon from '@assets/generated_images/MS_Paint_Icon_2cb3d49e.png';

export default function PaintExample() {
  return (
    <div className="relative w-full h-screen bg-xp-desktop">
      <XPWindow
        title="untitled - Paint"
        icon={paintIcon}
        defaultWidth={900}
        defaultHeight={700}
      >
        <Paint />
      </XPWindow>
    </div>
  );
}
