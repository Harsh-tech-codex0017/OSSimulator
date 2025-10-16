import XPWindow from '../XPWindow';

export default function XPWindowExample() {
  return (
    <div className="relative w-full h-screen bg-xp-desktop">
      <XPWindow
        title="Example Window"
        defaultWidth={500}
        defaultHeight={300}
        defaultX={50}
        defaultY={50}
      >
        <div className="p-4">
          <p className="text-sm">This is an example Windows XP window.</p>
          <p className="text-sm mt-2">You can drag it around by the title bar.</p>
        </div>
      </XPWindow>
    </div>
  );
}
