import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronRight, Folder, File, FolderPlus, FilePlus, Trash2, Edit2, ArrowLeft } from 'lucide-react';

interface FileItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  size?: string;
  dateModified: string;
  parentId?: string;
  children?: FileItem[];
}

const initialFileSystem: FileItem[] = [
  { 
    id: 'root', 
    name: 'C:', 
    type: 'folder', 
    dateModified: new Date().toLocaleString(),
    children: [
      { 
        id: '1', 
        name: 'Documents', 
        type: 'folder', 
        dateModified: '1/15/2025 10:30 AM',
        parentId: 'root',
        children: [
          { id: '1-1', name: 'Work Report.txt', type: 'file', size: '3 KB', dateModified: '1/15/2025 10:30 AM', parentId: '1' },
          { id: '1-2', name: 'Meeting Notes.txt', type: 'file', size: '1 KB', dateModified: '1/14/2025 2:00 PM', parentId: '1' },
        ]
      },
      { 
        id: '2', 
        name: 'Desktop', 
        type: 'folder', 
        dateModified: '1/15/2025 10:30 AM',
        parentId: 'root',
        children: []
      },
      { 
        id: '3', 
        name: 'My Pictures', 
        type: 'folder', 
        dateModified: '1/10/2025 2:15 PM',
        parentId: 'root',
        children: [
          { id: '3-1', name: 'vacation.jpg', type: 'file', size: '234 KB', dateModified: '1/10/2025 2:15 PM', parentId: '3' },
        ]
      },
      { id: '4', name: 'readme.txt', type: 'file', size: '1 KB', dateModified: '1/12/2025 3:45 PM', parentId: 'root' },
    ]
  },
];

export default function FileExplorer() {
  const [fileSystem, setFileSystem] = useState<FileItem[]>(initialFileSystem);
  const [currentFolderId, setCurrentFolderId] = useState('root');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newName, setNewName] = useState('');

  const getCurrentFolder = (): FileItem | undefined => {
    const findFolder = (items: FileItem[], id: string): FileItem | undefined => {
      for (const item of items) {
        if (item.id === id) return item;
        if (item.children) {
          const found = findFolder(item.children, id);
          if (found) return found;
        }
      }
    };
    return findFolder(fileSystem, currentFolderId);
  };

  const getCurrentPath = (): string => {
    const path: string[] = [];
    let currentId = currentFolderId;
    
    const findPath = (items: FileItem[], targetId: string, currentPath: string[]): boolean => {
      for (const item of items) {
        const newPath = [...currentPath, item.name];
        if (item.id === targetId) {
          path.push(...newPath);
          return true;
        }
        if (item.children && findPath(item.children, targetId, newPath)) {
          return true;
        }
      }
      return false;
    };
    
    findPath(fileSystem, currentId, []);
    return path.join('\\') || 'C:';
  };

  const currentFolder = getCurrentFolder();
  const currentItems = currentFolder?.children || [];

  const handleNewFolder = () => {
    if (!currentFolder) return;
    
    const newFolder: FileItem = {
      id: `folder-${Date.now()}`,
      name: 'New Folder',
      type: 'folder',
      dateModified: new Date().toLocaleString(),
      parentId: currentFolderId,
      children: [],
    };
    
    updateFileSystem((folder) => {
      if (folder.id === currentFolderId) {
        folder.children = [...(folder.children || []), newFolder];
      }
    });
  };

  const handleNewFile = () => {
    if (!currentFolder) return;
    
    const newFile: FileItem = {
      id: `file-${Date.now()}`,
      name: 'New File.txt',
      type: 'file',
      size: '0 KB',
      dateModified: new Date().toLocaleString(),
      parentId: currentFolderId,
    };
    
    updateFileSystem((folder) => {
      if (folder.id === currentFolderId) {
        folder.children = [...(folder.children || []), newFile];
      }
    });
  };

  const handleDelete = (id: string) => {
    updateFileSystem((folder) => {
      if (folder.children) {
        folder.children = folder.children.filter((item) => item.id !== id);
      }
    });
  };

  const handleRename = (id: string, name: string) => {
    updateFileSystem((folder) => {
      if (folder.id === id) {
        folder.name = name;
      }
    });
    setEditingId(null);
    setNewName('');
  };

  const updateFileSystem = (updateFn: (item: FileItem) => void) => {
    const updateRecursive = (items: FileItem[]): FileItem[] => {
      return items.map((item) => {
        const updatedItem = { ...item };
        updateFn(updatedItem);
        if (updatedItem.children) {
          updatedItem.children = updateRecursive(updatedItem.children);
        }
        return updatedItem;
      });
    };
    setFileSystem(updateRecursive(fileSystem));
  };

  const handleItemDoubleClick = (item: FileItem) => {
    if (item.type === 'folder') {
      setCurrentFolderId(item.id);
    }
  };

  const handleGoBack = () => {
    if (currentFolder?.parentId) {
      setCurrentFolderId(currentFolder.parentId);
    }
  };

  const startEdit = (item: FileItem) => {
    setEditingId(item.id);
    setNewName(item.name);
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="border-b border-gray-300 p-1 flex gap-1 bg-[#ECE9D8]">
        <Button 
          size="sm" 
          variant="secondary" 
          className="h-6 px-2 text-xs" 
          onClick={handleGoBack}
          disabled={currentFolderId === 'root'}
          data-testid="button-back"
        >
          <ArrowLeft className="w-3 h-3 mr-1" />
          Back
        </Button>
        <div className="w-px bg-gray-400 mx-1" />
        <Button size="sm" variant="secondary" className="h-6 px-2 text-xs" onClick={handleNewFolder} data-testid="button-new-folder">
          <FolderPlus className="w-3 h-3 mr-1" />
          Folder
        </Button>
        <Button size="sm" variant="secondary" className="h-6 px-2 text-xs" onClick={handleNewFile} data-testid="button-new-file">
          <FilePlus className="w-3 h-3 mr-1" />
          File
        </Button>
      </div>
      
      <div className="border-b border-gray-300 p-1 flex items-center bg-white">
        <span className="text-xs mr-2">Address</span>
        <div className="flex-1 bg-white border border-gray-400 px-2 py-1 text-xs flex items-center" data-testid="text-path">
          <Folder className="w-3 h-3 mr-1" />
          {getCurrentPath()}
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-48 border-r border-gray-300 bg-[#F0F0F0] p-2">
          <div className="text-xs font-bold text-[#0054E3] mb-2">File and Folder Tasks</div>
          <Button variant="ghost" className="w-full justify-start h-6 text-xs mb-1 hover:bg-[#E0E0E0]" onClick={handleNewFolder}>
            Make a new folder
          </Button>
          <Button variant="ghost" className="w-full justify-start h-6 text-xs hover:bg-[#E0E0E0]" onClick={handleNewFile}>
            Create a new file
          </Button>
        </div>
        
        <div className="flex-1 overflow-auto">
          <div className="p-2">
            {currentItems.length === 0 ? (
              <div className="text-sm text-muted-foreground text-center py-8">
                This folder is empty
              </div>
            ) : (
              currentItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2 px-2 py-1 hover:bg-xp-selection group rounded"
                  onDoubleClick={() => handleItemDoubleClick(item)}
                  data-testid={`file-${item.id}`}
                >
                  {item.type === 'folder' ? (
                    <Folder className="w-4 h-4 text-yellow-500" />
                  ) : (
                    <File className="w-4 h-4 text-gray-600" />
                  )}
                  {editingId === item.id ? (
                    <Input
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      onBlur={() => handleRename(item.id, newName)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleRename(item.id, newName);
                        if (e.key === 'Escape') {
                          setEditingId(null);
                          setNewName('');
                        }
                      }}
                      className="h-6 text-sm flex-1"
                      autoFocus
                      data-testid={`input-rename-${item.id}`}
                    />
                  ) : (
                    <span className="flex-1 text-sm">{item.name}</span>
                  )}
                  <span className="text-xs text-muted-foreground w-16 text-right">{item.size || ''}</span>
                  <span className="text-xs text-muted-foreground w-32">{item.dateModified}</span>
                  <div className="opacity-0 group-hover:opacity-100 flex gap-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-5 w-5"
                      onClick={() => startEdit(item)}
                      data-testid={`button-rename-${item.id}`}
                    >
                      <Edit2 className="h-3 w-3" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-5 w-5"
                      onClick={() => handleDelete(item.id)}
                      data-testid={`button-delete-${item.id}`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
