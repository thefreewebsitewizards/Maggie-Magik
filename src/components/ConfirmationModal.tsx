import React from 'react';

interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'danger'
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onCancel}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-surface-dark border border-border-dark rounded-xl shadow-2xl max-w-md w-full p-6 animate-fade-in-up">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-full ${type === 'danger' ? 'bg-primary/10 text-primary' : 'bg-primary/10 text-primary'}`}>
              <span className="material-symbols-outlined text-xl">
                {type === 'danger' ? 'warning' : 'info'}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">{title}</h3>
          </div>
          
          <p className="text-text-muted text-sm leading-relaxed">
            {message}
          </p>

          <div className="flex items-center justify-end gap-3 mt-4">
            <button 
              onClick={onCancel}
              className="px-4 py-2 rounded-lg text-sm font-medium text-text-muted hover:text-white hover:bg-surface-dark-gallery transition-colors"
            >
              {cancelText}
            </button>
            <button 
              onClick={onConfirm}
              className={`px-4 py-2 rounded-lg text-sm font-bold text-white transition-colors shadow-lg ${
                type === 'danger' 
                  ? 'bg-primary hover:bg-primary/90 shadow-primary/20' 
                  : 'bg-primary hover:bg-primary/90 shadow-primary/20'
              }`}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
