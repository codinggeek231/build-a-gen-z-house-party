import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BatteryCharging, Check, Mic, RefreshCw, Sparkles, Wine, X } from 'lucide-react';
import { audioEngine } from '../lib/audio';
import { VibeResult } from '../types';

interface VibeScannerModalProps {
  open: boolean;
  onClose: () => void;
  onResult: (result: VibeResult) => void;
  onJumpToRoom: (roomId: string) => void;
  currentResult: VibeResult | null;
}

const VIBE_PRESETS: VibeResult[] = [
  {
    energyTier: 'Main Character',
    socialBattery: '2.4 hrs',
    drinkMatch: 'Spicy Yuzu',
    auraLabel: 'Coral Lime Flash',
    recommendedRoomId: 'living',
    recommendedRoomName: 'Living Room DJ',
    recommendedTrackId: 't3',
    summary: 'Peak aux energy detected. Skip small talk and head straight for the vinyl corner.',
  },
  {
    energyTier: 'Roof Romantic',
    socialBattery: '3.1 hrs',
    drinkMatch: 'Blood Orange',
    auraLabel: 'Sunset Lilac',
    recommendedRoomId: 'rooftop',
    recommendedRoomName: 'Rooftop Lights',
    recommendedTrackId: 't2',
    summary: 'Warm golden-hour yapper energy. String lights and deep tracks are calling.',
  },
  {
    energyTier: 'Kitchen Legend',
    socialBattery: '1.8 hrs',
    drinkMatch: 'Citrus Spritz',
    auraLabel: 'Electric Cobalt',
    recommendedRoomId: 'kitchen',
    recommendedRoomName: 'Kitchen Bar',
    recommendedTrackId: 't1',
    summary: 'Elite snack defender and top-tier storyteller. Claim a stool near the mocktails.',
  },
];

export const VibeScannerModal: React.FC<VibeScannerModalProps> = ({
  open,
  onClose,
  onResult,
  onJumpToRoom,
  currentResult,
}) => {
  const [phase, setPhase] = useState<'scanning' | 'done'>(currentResult ? 'done' : 'scanning');
  const [result, setResult] = useState<VibeResult>(currentResult || VIBE_PRESETS[0]);
  const [progress, setProgress] = useState(currentResult ? 100 : 12);

  const runScan = () => {
    setPhase('scanning');
    setProgress(10);
    audioEngine.playScanPulse();

    const start = Date.now();
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / 1900) * 100));
      setProgress(pct);
      if (elapsed >= 1900) {
        window.clearInterval(timer);
        const next = VIBE_PRESETS[Math.floor(Math.random() * VIBE_PRESETS.length)];
        setResult(next);
        onResult(next);
        setPhase('done');
      }
    }, 60);

    return () => window.clearInterval(timer);
  };

  useEffect(() => {
    if (!open) return;
    if (!currentResult) {
      return runScan();
    }
    setResult(currentResult);
    setPhase('done');
  }, [open]);

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0816]/90 backdrop-blur-xl p-0 sm:p-6"
      >
        <motion.div
          initial={{ scale: 0.94, y: 24 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.94, y: 24 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="relative w-full h-full sm:h-[750px] sm:max-w-[420px] sm:rounded-[40px] bg-[#161024] border border-white/10 shadow-2xl overflow-hidden flex flex-col justify-between p-6 text-white"
        >
          {/* Background glow */}
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-[#FF638A]/30 blur-3xl" />
          <div className="pointer-events-none absolute top-40 -right-12 w-56 h-56 rounded-full bg-[#7C5CFF]/30 blur-3xl" />

          {/* Header */}
          <div className="relative z-10 flex items-center justify-between">
            <button
              onClick={runScan}
              className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/15 px-3 py-2 text-xs font-bold transition-colors"
              title="Re-scan vibe"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${phase === 'scanning' ? 'animate-spin' : ''}`} />
              Rescan
            </button>
            <button
              onClick={onClose}
              className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              aria-label="Close scanner"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center title + glowing holographic orb directly referencing Image 1 right screen */}
          <div className="relative z-10 flex flex-col items-center text-center my-auto">
            <h2 className="font-display text-2xl font-bold tracking-tight">AI Vibe Scanning</h2>
            <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-semibold">
              {phase === 'done' ? (
                <>
                  <span className="h-4 w-4 rounded bg-white text-[#171124] flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  Completed
                </>
              ) : (
                <>
                  <span className="h-2 w-2 rounded-full bg-[#D9FF66] animate-pulse" />
                  Reading energy... {progress}%
                </>
              )}
            </div>

            <div className="relative mt-6 mb-4 h-56 w-56 flex items-center justify-center">
              <div
                className={`absolute inset-0 rounded-full bg-gradient-to-tr from-[#FF638A]/45 via-[#FFB86C]/30 to-[#70E4FF]/45 blur-2xl transition-transform duration-700 ${
                  phase === 'scanning' ? 'scale-125 animate-pulse' : 'scale-100'
                }`}
              />
              <motion.img
                src="./images/hero-orb.jpg"
                alt="Iridescent vibe orb"
                animate={
                  phase === 'scanning'
                    ? { scale: [1, 1.09, 0.97, 1.05], rotate: [0, 14, -10, 0] }
                    : { scale: 1, rotate: 0 }
                }
                transition={
                  phase === 'scanning'
                    ? { repeat: Infinity, duration: 1.8, ease: 'easeInOut' }
                    : { type: 'spring', stiffness: 200, damping: 20 }
                }
                className="relative z-10 h-52 w-52 rounded-full object-cover shadow-[0_0_60px_rgba(255,105,180,0.45)] border border-white/20"
              />
            </div>

            {/* Translucent shelf "Vibe resume" */}
            <div className="w-full -mt-10 relative z-20 rounded-t-[28px] bg-[#1F1733]/85 backdrop-blur-xl border border-white/10 pt-5 pb-4 px-2 shadow-2xl">
              <div className="text-sm font-bold text-white/95 mb-4">Vibe resume</div>

              {/* 3 tilted overlapping dark stat cards inspired by Image 1 */}
              <div className="flex items-stretch justify-center gap-2 px-1">
                <div className="flex-1 rounded-[22px] bg-[#151022] border border-white/12 p-3 text-left -rotate-6 shadow-xl">
                  <div className="h-7 w-7 rounded-full bg-white text-[#171124] flex items-center justify-center ml-auto mb-3">
                    <Mic className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-[10px] text-white/55 font-medium">Vibe tier</div>
                  <div className="text-xs font-extrabold leading-tight mt-0.5">
                    {phase === 'scanning' ? '...' : result.energyTier}
                  </div>
                </div>

                <div className="flex-1 rounded-[22px] bg-[#151022] border border-white/15 p-3 text-left -translate-y-2 shadow-2xl z-10">
                  <div className="h-7 w-7 rounded-full bg-[#D9FF66] text-[#171124] flex items-center justify-center ml-auto mb-3">
                    <BatteryCharging className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-[10px] text-white/55 font-medium">Social battery</div>
                  <div className="text-xs font-extrabold leading-tight mt-0.5">
                    {phase === 'scanning' ? '...' : result.socialBattery}
                  </div>
                </div>

                <div className="flex-1 rounded-[22px] bg-[#151022] border border-white/12 p-3 text-left rotate-6 shadow-xl">
                  <div className="h-7 w-7 rounded-full bg-[#FF638A] text-white flex items-center justify-center ml-auto mb-3">
                    <Wine className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-[10px] text-white/55 font-medium">Drink match</div>
                  <div className="text-xs font-extrabold leading-tight mt-0.5">
                    {phase === 'scanning' ? '...' : result.drinkMatch}
                  </div>
                </div>
              </div>

              {phase === 'done' && (
                <p className="mt-4 px-3 text-[11px] text-white/65 leading-relaxed">
                  {result.summary}
                </p>
              )}
            </div>
          </div>

          {/* Bottom iridescent CTA pill inspired by "Your voice, your playlist" */}
          <button
            disabled={phase === 'scanning'}
            onClick={() => {
              onJumpToRoom(result.recommendedRoomId);
              onClose();
            }}
            className="relative z-20 mt-4 w-full rounded-[26px] iridescent-surface text-[#171124] px-5 py-4 flex items-center justify-between text-left shadow-xl transition-transform active:scale-[0.98] disabled:opacity-60"
          >
            <div>
              <div className="font-display text-base font-extrabold leading-tight">
                Your vibe, your room
              </div>
              <div className="text-[11px] font-semibold text-[#171124]/70 mt-0.5">
                {phase === 'scanning'
                  ? 'Matching you to tonight’s crowd...'
                  : `Tap to pull up to ${result.recommendedRoomName}`}
              </div>
            </div>
            <div className="h-10 w-10 rounded-full bg-[#171124] text-[#D9FF66] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
