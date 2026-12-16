import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'motion/react';
import {
  Send,
  MessageCircle,
  Copy,
  Check,
  RotateCcw,
} from 'lucide-react';
import { InstagramIcon } from './BrandIcons';
import { toast } from 'sonner';
import { SERVICE_CATEGORIES, GARLAND_TYPES } from '../data/services';
import { BUSINESS_CONFIG } from '../config/business';
import {
  buildWhatsAppUrl,
  formatOrderEnquiryMessage,
  isWhatsAppConfigured,
} from '../utils/whatsapp';

export function ContactForm({ initialService = '' }) {
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      customerName: '',
      phoneNumber: '',
      serviceRequired: initialService || SERVICE_CATEGORIES[0].label,
      garlandType: GARLAND_TYPES[0],
      eventDate: '',
      quantity: '1 Pair (2 Garlands)',
      customRequirements: '',
    },
  });

  const onSubmit = (data) => {
    const formatted = formatOrderEnquiryMessage(data);
    setSubmittedMessage(formatted);

    if (isWhatsAppConfigured()) {
      const waUrl = buildWhatsAppUrl(formatted);
      toast.success('Opening WhatsApp with your pre-filled custom order enquiry!');
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } else {
      toast.success(
        'Enquiry prepared! Copy your formatted order message below or send via Instagram DM.'
      );
    }
  };

  const onInvalid = () => {
    toast.error('Please review the highlighted fields before submitting.');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      toast.success('Order enquiry copied to clipboard!');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error('Could not copy automatically — please select and copy the text.');
    }
  };

  const inputBase =
    'w-full rounded-xl border border-[#C9AE70]/40 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#173B38] placeholder:text-[#173B38]/40 focus:border-[#064E4A] focus:outline-none focus:ring-2 focus:ring-[#064E4A]/15 transition-all';

  return (
    <div className="card-ivory rounded-2xl p-6 sm:p-8">
      <h2 className="font-serif text-2xl sm:text-3xl text-[#064E4A]">
        Custom Garland Enquiry
      </h2>
      <p className="mt-1.5 text-sm text-[#173B38]/80">
        Share your occasion details and preferences — we&apos;ll craft a personalised
        WhatsApp or Instagram DM enquiry summary for you.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        noValidate
        className="mt-6 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Customer Name */}
          <div>
            <label
              htmlFor="customerName"
              className="block text-xs font-medium uppercase tracking-wider text-[#064E4A] mb-1.5"
            >
              Customer Name *
            </label>
            <input
              id="customerName"
              type="text"
              placeholder="e.g. Karthik Sundaram"
              className={inputBase}
              {...register('customerName', {
                required: 'Please enter your name',
                minLength: {
                  value: 2,
                  message: 'Name must be at least 2 characters',
                },
              })}
            />
            {errors.customerName && (
              <p className="mt-1 text-xs text-red-700">
                {errors.customerName.message}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="phoneNumber"
              className="block text-xs font-medium uppercase tracking-wider text-[#064E4A] mb-1.5"
            >
              Phone Number *
            </label>
            <input
              id="phoneNumber"
              type="tel"
              placeholder="e.g. +91 98XXX XXXXX"
              className={inputBase}
              {...register('phoneNumber', {
                required: 'Please enter a contact phone number',
                pattern: {
                  value: /^[+\d\s()-]{7,20}$/,
                  message: 'Please enter a valid phone number',
                },
              })}
            />
            {errors.phoneNumber && (
              <p className="mt-1 text-xs text-red-700">
                {errors.phoneNumber.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Service Required */}
          <div>
            <label
              htmlFor="serviceRequired"
              className="block text-xs font-medium uppercase tracking-wider text-[#064E4A] mb-1.5"
            >
              Service Required *
            </label>
            <select
              id="serviceRequired"
              className={inputBase}
              {...register('serviceRequired', {
                required: 'Please select a service',
              })}
            >
              {SERVICE_CATEGORIES.map((s) => (
                <option key={s.id} value={s.label}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          {/* Flower / Garland Type */}
          <div>
            <label
              htmlFor="garlandType"
              className="block text-xs font-medium uppercase tracking-wider text-[#064E4A] mb-1.5"
            >
              Flower / Garland Type *
            </label>
            <select
              id="garlandType"
              className={inputBase}
              {...register('garlandType', {
                required: 'Please select a garland or flower style',
              })}
            >
              {GARLAND_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Event Date */}
          <div>
            <label
              htmlFor="eventDate"
              className="block text-xs font-medium uppercase tracking-wider text-[#064E4A] mb-1.5"
            >
              Event Date *
            </label>
            <input
              id="eventDate"
              type="date"
              className={inputBase}
              {...register('eventDate', {
                required: 'Please select your event date',
              })}
            />
            {errors.eventDate && (
              <p className="mt-1 text-xs text-red-700">
                {errors.eventDate.message}
              </p>
            )}
          </div>

          {/* Quantity */}
          <div>
            <label
              htmlFor="quantity"
              className="block text-xs font-medium uppercase tracking-wider text-[#064E4A] mb-1.5"
            >
              Quantity *
            </label>
            <input
              id="quantity"
              type="text"
              placeholder="e.g. 2 Pairs, 10 Strings"
              className={inputBase}
              {...register('quantity', {
                required: 'Please specify approximate quantity',
              })}
            />
            {errors.quantity && (
              <p className="mt-1 text-xs text-red-700">
                {errors.quantity.message}
              </p>
            )}
          </div>
        </div>

        {/* Custom Requirements */}
        <div>
          <label
            htmlFor="customRequirements"
            className="block text-xs font-medium uppercase tracking-wider text-[#064E4A] mb-1.5"
          >
            Custom Requirements
          </label>
          <textarea
            id="customRequirements"
            rows={4}
            placeholder="Preferred colours, garland length, delivery timing, venue city, or outfit colour match..."
            className={inputBase}
            {...register('customRequirements')}
          />
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#064E4A] px-7 py-3 text-sm font-medium text-white shadow-md hover:bg-[#033B39] transition-colors cursor-pointer disabled:opacity-60"
          >
            <MessageCircle className="h-4 w-4" />
            <span>
              {isWhatsAppConfigured()
                ? 'Send Enquiry via WhatsApp'
                : 'Generate Order Enquiry'}
            </span>
          </motion.button>

          <button
            type="button"
            onClick={() => {
              reset();
              setSubmittedMessage('');
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#064E4A]/25 bg-white px-5 py-3 text-sm font-medium text-[#064E4A] hover:bg-[#E8EEE3] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </form>

      {/* Generated Formatted WhatsApp / DM Summary */}
      {submittedMessage && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 rounded-2xl bg-[#F8F1E5] border border-[#C9AE70]/45 p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#064E4A]">
              Formatted Order Summary
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#064E4A] border border-[#064E4A]/20 hover:bg-[#E8EEE3] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy Message
                </>
              )}
            </button>
          </div>

          <pre className="whitespace-pre-wrap font-sans text-xs text-[#173B38] leading-relaxed bg-white/75 rounded-xl p-3.5 border border-[#C9AE70]/25">
            {submittedMessage}
          </pre>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={BUSINESS_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#064E4A] px-5 py-2 text-xs font-medium text-white hover:bg-[#033B39] transition-colors"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              <span>DM {BUSINESS_CONFIG.instagramHandle} on Instagram</span>
              <Send className="h-3 w-3" />
            </a>
            {!isWhatsAppConfigured() && (
              <span className="text-[11px] text-[#7A6844]">
                Note: Add verified WhatsApp number in{' '}
                <code className="bg-white px-1 py-0.5 rounded">
                  src/config/business.js
                </code>{' '}
                to enable one-click WhatsApp launch.
              </span>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
