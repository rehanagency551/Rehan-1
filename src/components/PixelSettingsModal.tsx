import React, {useState} from 'react';
import {Check, X} from 'lucide-react';
import {
  PixelConversionEvent,
  initMetaPixel,
  savePixelSettings,
} from '../utils/pixel';

interface PixelSettingsModalProps {
  isOpen: boolean;
  currentPixelId: string;
  currentEvent: PixelConversionEvent;
  onClose: () => void;
  onSave: (pixelId: string, eventName: PixelConversionEvent) => void;
}

const EVENT_OPTIONS: {value: PixelConversionEvent; label: string; description: string}[] = [
  {
    value: 'Subscribe',
    label: 'Subscribe',
    description: 'Recommended for Telegram channel & group joins.',
  },
  {
    value: 'Lead',
    label: 'Lead',
    description: 'Standard conversion event for ad campaign optimization.',
  },
  {
    value: 'Contact',
    label: 'Contact',
    description: 'Tracks direct messaging and invite click intent.',
  },
  {
    value: 'CompleteRegistration',
    label: 'CompleteRegistration',
    description: 'Tracks completed community onboarding clicks.',
  },
];

export const PixelSettingsModal: React.FC<PixelSettingsModalProps> = ({
  isOpen,
  currentPixelId,
  currentEvent,
  onClose,
  onSave,
}) => {
  const [pixelInput, setPixelInput] = useState(currentPixelId);
  const [eventInput, setEventInput] = useState<PixelConversionEvent>(currentEvent);
  const [errorMessage, setErrorMessage] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pixelInput.trim();
    if (cleaned && !/^\d{8,20}$/.test(cleaned)) {
      setErrorMessage('Enter a valid numeric Meta Pixel ID (8–20 digits).');
      return;
    }

    setErrorMessage('');
    savePixelSettings(cleaned, eventInput);
    if (cleaned) {
      initMetaPixel(cleaned);
    }
    onSave(cleaned, eventInput);
    setSavedNotice(true);
    window.setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pixel-modal-title"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="pixel-modal-title"
              className="text-lg font-semibold tracking-tight text-slate-900"
            >
              Meta Pixel Configuration
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Attach your numeric Meta Pixel ID to fire PageView and Telegram join events.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close configuration modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0088CC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="meta-pixel-id"
              className="block text-sm font-medium text-slate-800"
            >
              Meta Pixel ID
            </label>
            <input
              id="meta-pixel-id"
              type="text"
              inputMode="numeric"
              value={pixelInput}
              onChange={(e) => setPixelInput(e.target.value)}
              placeholder="e.g. 123456789012345"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0088CC] focus:outline-none focus:ring-2 focus:ring-[#0088CC]/20"
            />
            {errorMessage ? (
              <p className="mt-1.5 text-xs font-medium text-red-600">{errorMessage}</p>
            ) : (
              <p className="mt-1.5 text-xs text-slate-500">
                You can also pass it via URL query string: <span className="font-mono">?pixel=YOUR_ID</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="meta-pixel-event"
              className="block text-sm font-medium text-slate-800"
            >
              Conversion Event on Telegram Click
            </label>
            <select
              id="meta-pixel-event"
              value={eventInput}
              onChange={(e) => setEventInput(e.target.value as PixelConversionEvent)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0088CC] focus:outline-none focus:ring-2 focus:ring-[#0088CC]/20"
            >
              {EVENT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-slate-500">
              {EVENT_OPTIONS.find((opt) => opt.value === eventInput)?.description}
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0088CC] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0077B5] whitespace-nowrap shrink-0"
            >
              {savedNotice ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Saved</span>
                </>
              ) : (
                <span>Save Pixel Settings</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
