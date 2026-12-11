import React, {useEffect, useState} from 'react';
import {Send, SlidersHorizontal} from 'lucide-react';
import {PixelSettingsModal} from './components/PixelSettingsModal';
import {
  PixelConversionEvent,
  TELEGRAM_INVITE_URL,
  getConfiguredPixelEvent,
  getConfiguredPixelId,
  initMetaPixel,
  trackTelegramConversion,
} from './utils/pixel';

const AVATAR_IMAGE = '/assets/rehan_avatar.png';
const INITIAL_COUNTDOWN_SECONDS = 5 * 60 + 49; // 05:49 matching reference timer

function padTwo(num: number): string {
  return String(num).padStart(2, '0');
}

export default function App() {
  const [pixelId, setPixelId] = useState<string>(() => getConfiguredPixelId());
  const [pixelEvent, setPixelEvent] = useState<PixelConversionEvent>(() =>
    getConfiguredPixelEvent()
  );
  const [isPixelModalOpen, setIsPixelModalOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_COUNTDOWN_SECONDS);

  useEffect(() => {
    if (pixelId) {
      initMetaPixel(pixelId);
    }
  }, [pixelId]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? INITIAL_COUNTDOWN_SECONDS : prev - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const handleJoinClick = () => {
    trackTelegramConversion(pixelId, pixelEvent, 'rehan_dubai_primary_cta');
  };

  return (
    <div className="min-h-screen w-full bg-[#09090B] px-3 py-5 sm:px-6 sm:py-8 flex flex-col items-center justify-center">
      <main className="w-full max-w-[430px] rounded-[28px] bg-white px-6 py-10 sm:px-8 sm:py-12 shadow-[0_24px_64px_rgba(0,0,0,0.45)] flex flex-col items-center text-center">
        {/* Circular Profile Avatar */}
        <div className="h-40 w-40 sm:h-44 sm:w-44 overflow-hidden rounded-full bg-slate-900 ring-1 ring-slate-200/80 shadow-sm">
          {!avatarFailed ? (
            <img
              src={AVATAR_IMAGE}
              alt="REHAN DUBAI official Telegram channel profile"
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 to-[#3B0726] text-3xl font-bold text-white">
              RD
            </div>
          )}
        </div>

        {/* Channel Title */}
        <h1 className="mt-6 font-display text-[30px] sm:text-[34px] font-extrabold tracking-tight text-[#3B0726] leading-tight">
          REHAN DUBAI
        </h1>

        {/* Primary Telegram Subscribe CTA */}
        <a
          href={TELEGRAM_INVITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleJoinClick}
          className="mt-5 inline-flex min-h-[54px] w-full max-w-[356px] items-center justify-center gap-3 rounded-full bg-[#007EC6] px-6 py-3.5 text-[16px] sm:text-[17px] font-medium tracking-wide text-white shadow-sm transition-all duration-150 hover:bg-[#006BA8] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007EC6] whitespace-nowrap shrink-0"
        >
          <Send className="h-5 w-5 -rotate-6 shrink-0" aria-hidden="true" />
          <span>JOIN FREE TELEGRAM</span>
        </a>

        {/* Channel Description (Bengali Copy) */}
        <div className="mt-7 space-y-1.5 text-[16px] sm:text-[17px] font-medium leading-[1.6] text-[#1E1E24]">
          <p>ফুটবলের দুনিয়ায় স্বাগতম 🎯 ⚽</p>
          <p>ম্যাচ অ্যানালাইসিস ও ফুটবল টিপস..!</p>
          <p>📊 প্রতিটি ম্যাচে সঠিক বিশ্লেষণের</p>
          <p>চেষ্টা 💎 প্রিমিয়াম আপডেট পেতে সঙ্গে</p>
          <p>থাকুন 🤝 বিশ্বাস • ধৈর্য • শৃঙ্খলা 🥇</p>
        </div>

        {/* Live Countdown Timer */}
        <div
          aria-label="Offer countdown timer"
          className="mt-7 w-full max-w-[340px] flex items-start justify-between gap-1"
        >
          <div className="flex flex-col items-center min-w-[54px]">
            <span className="font-mono text-[26px] sm:text-[28px] font-bold leading-none text-[#B91C1C] tabular-nums">
              {padTwo(days)}
            </span>
            <span className="mt-2 text-[10px] font-semibold tracking-[0.14em] text-[#991B1B]">
              DAYS
            </span>
          </div>

          <span
            aria-hidden="true"
            className="font-mono text-[24px] font-bold leading-none text-[#B91C1C] pt-0.5"
          >
            :
          </span>

          <div className="flex flex-col items-center min-w-[54px]">
            <span className="font-mono text-[26px] sm:text-[28px] font-bold leading-none text-[#B91C1C] tabular-nums">
              {padTwo(hours)}
            </span>
            <span className="mt-2 text-[10px] font-semibold tracking-[0.14em] text-[#991B1B]">
              HOURS
            </span>
          </div>

          <span
            aria-hidden="true"
            className="font-mono text-[24px] font-bold leading-none text-[#B91C1C] pt-0.5"
          >
            :
          </span>

          <div className="flex flex-col items-center min-w-[58px]">
            <span className="font-mono text-[26px] sm:text-[28px] font-bold leading-none text-[#B91C1C] tabular-nums">
              {padTwo(minutes)}
            </span>
            <span className="mt-2 text-[10px] font-semibold tracking-[0.14em] text-[#991B1B]">
              MINUTES
            </span>
          </div>

          <span
            aria-hidden="true"
            className="font-mono text-[24px] font-bold leading-none text-[#B91C1C] pt-0.5"
          >
            :
          </span>

          <div className="flex flex-col items-center min-w-[58px]">
            <span className="font-mono text-[26px] sm:text-[28px] font-bold leading-none text-[#B91C1C] tabular-nums">
              {padTwo(seconds)}
            </span>
            <span className="mt-2 text-[10px] font-semibold tracking-[0.14em] text-[#991B1B]">
              SECONDS
            </span>
          </div>
        </div>
      </main>

      {/* Discreet Meta Pixel Setup Control below the card */}
      <footer className="mt-4 flex items-center justify-center">
        <button
          type="button"
          onClick={() => setIsPixelModalOpen(true)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007EC6] whitespace-nowrap shrink-0"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{pixelId ? `Meta Pixel Active (${pixelId})` : 'Configure Meta Pixel'}</span>
        </button>
      </footer>

      <PixelSettingsModal
        isOpen={isPixelModalOpen}
        currentPixelId={pixelId}
        currentEvent={pixelEvent}
        onClose={() => setIsPixelModalOpen(false)}
        onSave={(newId, newEvent) => {
          setPixelId(newId);
          setPixelEvent(newEvent);
        }}
      />
    </div>
  );
}
