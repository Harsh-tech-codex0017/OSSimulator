import XPWindow from '../XPWindow';
import Minesweeper from '../Minesweeper';
import minesweeperIcon from '@assets/generated_images/Minesweeper_Game_Icon_af02d13e.png';

export default function MinesweeperExample() {
  return (
    <div className="relative w-full h-screen bg-xp-desktop">
      <XPWindow
        title="Minesweeper"
        icon={minesweeperIcon}
        defaultWidth={320}
        defaultHeight={400}
      >
        <Minesweeper />
      </XPWindow>
    </div>
  );
}
