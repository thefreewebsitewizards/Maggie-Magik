import React, { useEffect } from 'react';

interface ToastProps {
  message: string;
  subMessage?: string;
  type?: 'success' | 'loading' | 'error';
  onClose?: () => void;
  duration?: number;
}

const Toast: React.FC<ToastProps> = ({ message, subMessage, type = 'success', onClose, duration = 3000 }) => {
  useEffect(() => {
    if (duration && onClose && type !== 'loading') {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose, type]);

  return (
    <div className="fixed bottom-6 right-8 flex flex-col gap-2 pointer-events-none z-50 animate-fade-in-up">
      <div className={`bg-surface-dark border-l-4 ${
        type === 'success' ? 'border-green-500' : 
        type === 'error' ? 'border-primary' : 
        'border-primary'
      } text-white p-4 rounded-lg shadow-2xl flex items-center gap-3 pointer-events-auto min-w-[300px]`}>
        {type === 'loading' && (
          <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white shrink-0"></span>
        )}
        {type === 'success' && (
          <span className="material-symbols-outlined text-green-500 shrink-0">check_circle</span>
        )}
        {type === 'error' && (
          <span className="material-symbols-outlined text-primary shrink-0">error</span>
        )}
        
        <div>
          <p className="text-sm font-medium">{message}</p>
          {subMessage && <p className="text-xs text-text-muted">{subMessage}</p>}
        </div>
        
        {onClose && type !== 'loading' && (
           <button onClick={onClose} className="ml-auto text-text-muted hover:text-white">
             <span className="material-symbols-outlined text-sm">close</span>
           </button>
        )}
      </div>
    </div>
  );
};

export default Toast;
