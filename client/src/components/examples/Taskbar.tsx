import Taskbar from '../Taskbar';

export default function TaskbarExample() {
  const windows = [
    { id: '1', title: 'My Computer', icon: '' },
    { id: '2', title: 'Notepad - Untitled', icon: '' },
  ];

  return (
    <div className="relative w-full h-screen bg-xp-desktop">
      <Taskbar openWindows={windows} activeWindow="1" />
    </div>
  );
}
