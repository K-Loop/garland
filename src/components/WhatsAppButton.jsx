import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageCircle,
  Copy,
  Check,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { InstagramIcon } from './BrandIcons';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { BUSINESS_CONFIG } from '../config/business';
import { buildWhatsAppUrl } from '../utils/whatsapp';

/**
 * Reusable WhatsApp action button.
 * Opens wa.me directly when BUSINESS_CONFIG.whatsappNumber is configured.
 * When unconfigured, opens a helpful enquiry helper modal with copy-ready message,
 * direct Instagram DM (@um_flowers), and Custom Order Form shortcut without inventing a phone number.
 */
export function WhatsAppButton({
  message = BUSINESS_CONFIG.defaultWhatsAppMessage,
  variant = 'teal',
  className = '',
  children,
  onClickBefore,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleAction = () => {
    if (onClickBefore) onClickBefore();
    const url = buildWhatsAppUrl(message);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setModalOpen(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      toast.success('Enquiry message copied to clipboard!');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error('Unable to copy automatically — please copy the message text.');
    }
  };

  const variantClasses =
    variant === 'white'
      ? 'bg-white text-[#064E4A] hover:bg-[#FFF9EF] shadow-md hover:shadow-lg'
      : 'bg-[#064E4A] text-white hover:bg-[#033B39] shadow-sm hover:shadow-md';

  return (
    <>
      <motion.button
        type="button"
        onClick={handleAction}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors cursor-pointer ${variantClasses} ${className}`}
      >
        {children}
      </motion.button>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#033B39]/60 backdrop-blur-xs p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl bg-[#FFF9EF] border border-[#C9AE70]/40 p-6 shadow-2xl text-[#173B38]"
              role="dialog"
              aria-modal="true"
              aria-labelledby="wa-modal-title"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close order helper"
                className="absolute top-4 right-4 rounded-full p-1.5 text-[#173B38]/70 hover:bg-[#E8EEE3] hover:text-[#064E4A] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#064E4A] text-white">
                  <MessageCircle className="w-5 h-5" />
                </span>
                <div>
                  <h3 id="wa-modal-title" className="font-serif text-xl text-[#064E4A]">
                    Order with UM Flowers
                  </h3>
                  <p className="text-xs text-[#173B38]/70">
                    Instagram DM or Custom Order Form
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#173B38]/85 leading-relaxed mb-4">
                Direct WhatsApp launching activates once the verified business WhatsApp
                number is added in <code className="text-xs bg-[#E8EEE3] px-1.5 py-0.5 rounded">src/config/business.js</code>.
                Meanwhile, copy your order note below and send us a DM or submit an enquiry!
              </p>

              <div className="rounded-xl bg-[#F8F1E5] border border-[#C9AE70]/35 p-3.5 mb-4">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#064E4A]/80">
                    Ready-to-Send Order Message
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#064E4A] hover:text-[#033B39] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-[#173B38] whitespace-pre-line leading-relaxed">
                  {message}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={BUSINESS_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#064E4A] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#033B39] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  DM {BUSINESS_CONFIG.instagramHandle}
                </a>
                <Link
                  to="/contact"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#064E4A]/30 bg-white px-4 py-2.5 text-sm font-medium text-[#064E4A] hover:bg-[#E8EEE3] transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  Order Form
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
