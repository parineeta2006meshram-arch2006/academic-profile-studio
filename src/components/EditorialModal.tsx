import { useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface EditorialModalProps {
  isOpen: boolean;
  onClose: () => void;
  kicker?: string;
  title: string;
  children: ReactNode;
}

export default function EditorialModal({
  isOpen,
  onClose,
  kicker,
  title,
  children,
}: EditorialModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="editorial-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#121110]/70 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#FBF9F5] dark:bg-[#1A1816] text-[#1C1917] dark:text-[#F5F2EB] border border-[#DFD8CC] dark:border-[#2E2A26] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-6 px-6 py-5 sm:px-8 bg-[#FBF9F5]/95 dark:bg-[#1A1816]/95 backdrop-blur-sm border-b border-[#DFD8CC] dark:border-[#2E2A26]">
              <div>
                {kicker && (
                  <p className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A] mb-1.5">
                    {kicker}
                  </p>
                )}
                <h3
                  id="editorial-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-semibold leading-tight text-[#1C1917] dark:text-[#F5F2EB]"
                >
                  {title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="shrink-0 inline-flex items-center justify-center w-10 h-10 border border-[#DFD8CC] dark:border-[#2E2A26] text-[#57534E] dark:text-[#B8B1A6] hover:text-[#1C1917] dark:hover:text-[#F5F2EB] hover:border-[#6E1E2B] dark:hover:border-[#D4AF6A] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-6 py-6 sm:px-8 sm:py-7">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
