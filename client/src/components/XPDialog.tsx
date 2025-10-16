import { Button } from '@/components/ui/button';

interface XPDialogProps {
  title: string;
  message: string;
  icon?: 'error' | 'info' | 'warning' | 'success';
  onClose: () => void;
}

export default function XPDialog({ title, message, icon = 'info', onClose }: XPDialogProps) {
  const getIcon = () => {
    switch (icon) {
      case 'error':
        return '❌';
      case 'warning':
        return '⚠️';
      case 'success':
        return '✅';
      default:
        return 'ℹ️';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-[100]" onClick={onClose} data-testid="xp-dialog">
      <div 
        className="bg-[#ECE9D8] border-2 border-[#0831D9] rounded-t-lg shadow-2xl w-80" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-7 bg-gradient-to-r from-[#0054E3] to-[#3F8CF3] rounded-t flex items-center justify-between px-2">
          <span className="text-white font-bold text-[11px]">{title}</span>
          <button 
            onClick={onClose}
            className="text-white hover:bg-[#1E61D5] active:bg-[#1850B5] rounded-sm w-5 h-5 flex items-center justify-center"
            data-testid="button-dialog-close"
          >
            ×
          </button>
        </div>
        <div className="p-4 flex gap-3">
          <div className="text-3xl">{getIcon()}</div>
          <div className="flex-1">
            <p className="text-sm">{message}</p>
          </div>
        </div>
        <div className="p-3 flex justify-end gap-2 border-t border-gray-400">
          <Button 
            onClick={onClose}
            className="bg-[#D4D0C8] text-black hover:bg-[#E9E5DE] border-2 border-white border-t-white border-l-white border-b-[#808080] border-r-[#808080] h-6 px-4 rounded-sm"
            data-testid="button-ok"
          >
            OK
          </Button>
        </div>
      </div>
    </div>
  );
}
