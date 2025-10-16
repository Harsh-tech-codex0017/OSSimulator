import XPWindow from '../XPWindow';
import CommandPrompt from '../CommandPrompt';
import cmdIcon from '@assets/generated_images/Command_Prompt_Icon_93320149.png';

export default function CommandPromptExample() {
  return (
    <div className="relative w-full h-screen bg-xp-desktop">
      <XPWindow
        title="C:\\WINDOWS\\system32\\cmd.exe"
        icon={cmdIcon}
        defaultWidth={650}
        defaultHeight={400}
      >
        <CommandPrompt />
      </XPWindow>
    </div>
  );
}
