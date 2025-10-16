import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight, Folder, File, FolderPlus, Trash2 } from 'lucide-react';

interface FileItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  size?: string;
  dateModified?: string;
}

export default function FileExplorer() {
  const [currentPath, setCurrentPath] = useState('C:\\');
  const [items, setItems] = useState<FileItem[]>([
    { id: '1', name: 'Documents', type: 'folder', dateModified: '1/15/2025 10:30 AM' },
    { id: '2', name: 'Desktop', type: 'folder', dateModified: '1/15/2025 10:30 AM' },
    { id: '3', name: 'My Pictures', type: 'folder', dateModified: '1/10/2025 2:15 PM' },
    { id: '4', name: 'readme.txt', type: 'file', size: '1 KB', dateModified: '1/12/2025 3:45 PM' },
  ]);

  const handleNewFolder = () => {
    const newFolder: FileItem = {
      id: Date.now().toString(),
      name: 'New Folder',
      type: 'folder',
      dateModified: new Date().toLocaleString(),
    };
    setItems([...items, newFolder]);
  };

  const handleDelete = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="border-b border-gray-300 p-1 flex gap-1 bg-[#ECE9D8]">
        <Button size="sm" variant="secondary" className="h-6 px-2 text-xs" onClick={handleNewFolder} data-testid="button-new-folder">
          <FolderPlus className="w-3 h-3 mr-1" />
          New Folder
        </Button>
      </div>
      
      <div className="border-b border-gray-300 p-1 flex items-center bg-white">
        <span className="text-xs mr-2">Address</span>
        <div className="flex-1 bg-white border border-gray-400 px-2 py-1 text-xs flex items-center" data-testid="text-path">
          <Folder className="w-3 h-3 mr-1" />
          {currentPath}
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-48 border-r border-gray-300 bg-[#F0F0F0] p-2">
          <div className="text-xs font-bold text-[#0054E3] mb-2">File and Folder Tasks</div>
          <Button variant="ghost" className="w-full justify-start h-6 text-xs mb-1 hover:bg-[#E0E0E0]">
            Make a new folder
          </Button>
          <Button variant="ghost" className="w-full justify-start h-6 text-xs hover:bg-[#E0E0E0]">
            Publish to the Web
          </Button>
        </div>
        
        <div className="flex-1 overflow-auto">
          <div className="p-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-2 px-2 py-1 hover:bg-xp-selection group"
                data-testid={`file-${item.id}`}
              >
                {item.type === 'folder' ? (
                  <Folder className="w-4 h-4 text-yellow-500" />
                ) : (
                  <File className="w-4 h-4 text-gray-600" />
                )}
                <span className="flex-1 text-sm">{item.name}</span>
                <span className="text-xs text-muted-foreground">{item.size || ''}</span>
                <span className="text-xs text-muted-foreground">{item.dateModified}</span>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-5 w-5 opacity-0 group-hover:opacity-100"
                  onClick={() => handleDelete(item.id)}
                  data-testid={`button-delete-${item.id}`}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
