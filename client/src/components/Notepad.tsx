import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Save, FolderOpen } from 'lucide-react';

export default function Notepad() {
  const [content, setContent] = useState('');

  const handleSave = () => {
    localStorage.setItem('notepad-content', content);
    alert('File saved successfully!');
  };

  const handleOpen = () => {
    const saved = localStorage.getItem('notepad-content');
    if (saved) {
      setContent(saved);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="border-b border-gray-300 p-1 flex gap-1 bg-[#ECE9D8]">
        <Button
          size="sm"
          variant="secondary"
          className="h-6 px-2 text-xs"
          onClick={handleSave}
          data-testid="button-save"
        >
          <Save className="w-3 h-3 mr-1" />
          Save
        </Button>
        <Button
          size="sm"
          variant="secondary"
          className="h-6 px-2 text-xs"
          onClick={handleOpen}
          data-testid="button-open"
        >
          <FolderOpen className="w-3 h-3 mr-1" />
          Open
        </Button>
      </div>
      <textarea
        className="flex-1 p-2 font-mono text-sm resize-none focus:outline-none"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type your text here..."
        data-testid="input-notepad"
      />
      <div className="border-t border-gray-300 px-2 py-1 text-xs bg-[#ECE9D8]" data-testid="text-status">
        {content.length} characters
      </div>
    </div>
  );
}
