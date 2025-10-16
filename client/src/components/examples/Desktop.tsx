import Desktop from '../Desktop';

export default function DesktopExample() {
  return (
    <Desktop onIconClick={(id) => console.log('Icon clicked:', id)} />
  );
}
