import { useState, useRef, useEffect } from 'react';

export default function CommandPrompt() {
  const [history, setHistory] = useState<string[]>([
    'Microsoft Windows XP [Version 5.1.2600]',
    '(C) Copyright 1985-2001 Microsoft Corp.',
    '',
  ]);
  const [currentInput, setCurrentInput] = useState('');
  const [currentPath] = useState('C:\\Users\\User');
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (cmd: string) => {
    const parts = cmd.trim().toLowerCase().split(' ');
    const command = parts[0];
    const args = parts.slice(1);

    let output = '';

    switch (command) {
      case 'echo':
        output = args.join(' ');
        break;
      case 'dir':
        output = `Directory of ${currentPath}\n\n` +
                 '01/15/2025  10:30 AM    <DIR>          .\n' +
                 '01/15/2025  10:30 AM    <DIR>          ..\n' +
                 '01/10/2025  02:15 PM    <DIR>          Desktop\n' +
                 '01/10/2025  02:15 PM    <DIR>          Documents\n' +
                 '               0 File(s)              0 bytes\n' +
                 '               4 Dir(s)  15,234,567,890 bytes free';
        break;
      case 'cls':
        setHistory([]);
        return;
      case 'date':
        output = new Date().toLocaleDateString('en-US', { 
          weekday: 'short', 
          month: '2-digit', 
          day: '2-digit', 
          year: 'numeric' 
        });
        break;
      case 'time':
        output = new Date().toLocaleTimeString('en-US');
        break;
      case 'help':
        output = 'Available commands:\n' +
                 '  ECHO    - Display a message\n' +
                 '  DIR     - List directory contents\n' +
                 '  CLS     - Clear screen\n' +
                 '  DATE    - Display current date\n' +
                 '  TIME    - Display current time\n' +
                 '  HELP    - Display this help message';
        break;
      case '':
        break;
      default:
        output = `'${command}' is not recognized as an internal or external command,\noperable program or batch file.`;
    }

    setHistory((prev) => [...prev, `${currentPath}>${cmd}`, output]);
    setCurrentInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(currentInput);
    }
  };

  return (
    <div
      ref={containerRef}
      className="h-full bg-black text-[#C0C0C0] font-mono text-sm p-2 overflow-y-auto cursor-text"
      onClick={() => inputRef.current?.focus()}
      data-testid="cmd-container"
    >
      {history.map((line, i) => (
        <div key={i} className="whitespace-pre-wrap" data-testid={`cmd-line-${i}`}>
          {line}
        </div>
      ))}
      <div className="flex">
        <span>{currentPath}&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={currentInput}
          onChange={(e) => setCurrentInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none ml-0 text-[#C0C0C0] caret-[#C0C0C0]"
          autoFocus
          data-testid="input-cmd"
        />
        <span className="animate-blink">_</span>
      </div>
    </div>
  );
}
