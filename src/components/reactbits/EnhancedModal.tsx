import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface ModalAction {
  href?: string;
  target?: string;
  text: string;
  icon?: string;
  className?: string;
  onClick?: () => void;
  isPrimary?: boolean;
}

interface ModalContent {
  imageUrl: string;
  title: string;
  description: string;
  actions: ModalAction[];
}

export default function EnhancedModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [content, setContent] = useState<ModalContent>({
    imageUrl: '',
    title: '',
    description: '',
    actions: [],
  });

  const hideModal = useCallback(() => {
    setIsOpen(false);
    setCopiedIndex(null);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }, []);

  const showModal = useCallback((imageUrl: string = '', title = '', description = '', actions: ModalAction[] = []) => {
    // 过滤掉无效动作（如无 href 也无 onClick 的空链接）
    const validActions = actions.filter((act) => act.onClick || (act.href && act.href !== '#'));
    setContent({ imageUrl, title, description, actions: validActions });
    setCopiedIndex(null);
    setIsOpen(true);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.showModal = showModal;
      window.hideModal = hideModal;

      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === 'Escape') hideModal();
      };
      window.addEventListener('keydown', handleEsc);
      return () => {
        window.removeEventListener('keydown', handleEsc);
        if (typeof document !== 'undefined') {
          document.body.style.overflow = '';
        }
      };
    }
  }, [showModal, hideModal]);

  const handleActionClick = (action: ModalAction, idx: number) => {
    if (action.onClick) {
      action.onClick();
      if (action.text.includes('复制') || action.icon?.includes('copy')) {
        setCopiedIndex(idx);
        setTimeout(() => setCopiedIndex(null), 2000);
      }
    }
  };

  const renderIcon = (icon?: string, isCopied = false) => {
    if (isCopied) {
      return (
        <svg
          className="w-4 h-4 text-emerald-500 mr-1.5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      );
    }
    if (!icon) return null;
    if (icon.includes('copy')) {
      return (
        <svg
          className="w-4 h-4 mr-1.5 shrink-0 opacity-80"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      );
    }
    if (icon.includes('download')) {
      return (
        <svg
          className="w-4 h-4 mr-1.5 shrink-0 opacity-80"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
      );
    }
    if (icon.includes('arrow') || icon.includes('link') || icon.includes('external')) {
      return (
        <svg
          className="w-4 h-4 mr-1.5 shrink-0 opacity-80"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
      );
    }
    return <i className={`${icon} mr-1.5 opacity-80`} />;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={content.title ? 'modal-title' : undefined}
          aria-label={content.title ? undefined : '提示'}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Apple-style backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 dark:bg-black/70 backdrop-blur-md"
            onClick={hideModal}
          />

          {/* Apple-style Squircle Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[420px] bg-white/95 dark:bg-[#1c1c1e]/95 backdrop-blur-2xl rounded-[28px] border border-black/[0.06] dark:border-white/[0.08] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.18)] dark:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.65)] p-6 sm:p-8 overflow-hidden z-10 flex flex-col items-center text-center"
          >
            {/* Top-Right Circular Close Button */}
            <button
              type="button"
              onClick={hideModal}
              aria-label="关闭弹窗"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/15 text-[#86868b] hover:text-[#1d1d1f] dark:text-[#a1a1a6] dark:hover:text-[#f5f5f7] flex items-center justify-center transition-all duration-150 cursor-pointer active:scale-90"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Title & Description */}
            {content.title && (
              <h3
                id="modal-title"
                className="text-xl sm:text-2xl font-bold text-[#1d1d1f] dark:text-[#f5f5f7] tracking-tight mb-1.5 px-6"
              >
                {content.title}
              </h3>
            )}
            {content.description && (
              <p className="text-xs sm:text-sm text-[#86868b] dark:text-[#a1a1a6] leading-relaxed max-w-xs mx-auto mb-5 px-2">
                {content.description}
              </p>
            )}

            {/* Stable High-Contrast QR Code Squircle Container */}
            {content.imageUrl && (
              <div className="relative mb-6 p-4 bg-white rounded-2xl shadow-sm border border-black/[0.05] flex items-center justify-center">
                <img
                  src={content.imageUrl}
                  alt={content.title || '二维码'}
                  className="w-52 h-52 sm:w-56 sm:h-56 object-contain rounded-xl select-none"
                  loading="eager"
                  decoding="async"
                />
              </div>
            )}

            {/* Apple Pill Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2.5 w-full justify-center">
              {content.actions.map((action, idx) => {
                const isCopied = copiedIndex === idx;
                const displayText = isCopied ? '已复制到剪贴板' : action.text;

                return action.onClick ? (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleActionClick(action, idx)}
                    className={`inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                      action.isPrimary !== false
                        ? 'bg-[#0071e3] hover:bg-[#0077ed] text-white shadow-sm hover:scale-[1.02]'
                        : 'bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/15 text-[#1d1d1f] dark:text-[#f5f5f7]'
                    } ${action.className || ''}`}
                  >
                    {renderIcon(action.icon, isCopied)}
                    <span>{displayText}</span>
                  </button>
                ) : (
                  <a
                    key={idx}
                    href={action.href || '#'}
                    target={action.target || '_self'}
                    rel={action.target === '_blank' ? 'noopener noreferrer' : undefined}
                    className={`inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 active:scale-[0.97] ${
                      action.isPrimary !== false
                        ? 'bg-[#0071e3] hover:bg-[#0077ed] text-white shadow-sm hover:scale-[1.02]'
                        : 'bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/15 text-[#1d1d1f] dark:text-[#f5f5f7]'
                    } ${action.className || ''}`}
                  >
                    {renderIcon(action.icon)}
                    <span>{displayText}</span>
                  </a>
                );
              })}

              <button
                type="button"
                onClick={hideModal}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/15 text-[#515154] dark:text-[#a1a1a6] text-xs sm:text-sm font-medium transition-all duration-200 active:scale-[0.97] cursor-pointer"
              >
                关闭
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
