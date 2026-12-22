import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, KeyRound, X } from 'lucide-react';
import { SparkleMark } from './SparkleMark';
import { PARTY_META } from '../data/partyData';

interface OnboardingOverlayProps {
  open: boolean;
  initialName: string;
  onComplete: (name: string, emoji: string) => void;
  onClose: () => void;
}

const VIBE_EMOJIS = ['🪩', '✨', '🎧', '🥂', '📸', '🔥'];

export const OnboardingOverlay: React.FC<OnboardingOverlayProps> = ({
  open,
  initialName,
  onComplete,
  onClose,
}) => {
  const [step, setStep] = useState(0);
  const [showRsvp, setShowRsvp] = useState(false);
  const [name, setName] = useState(initialName || 'Rory');
  const [doorCode, setDoorCode] = useState(PARTY_META.doorCode);
  const [emoji, setEmoji] = useState('🪩');

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(name.trim() || 'Guest', emoji);
    setShowRsvp(false);
    setStep(0);
  };

  if (!open) return null;

  const slideBg =
    step === 0
      ? 'bg-[#8CE61A] text-[#0E0B16]'
      : step === 1
      ? 'bg-[#0E0B16] text-white'
      : 'bg-[#FF5C8A] text-[#0E0B16]';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0814]/90 backdrop-blur-md p-0 sm:p-6"
      >
        <motion.div
          initial={{ scale: 0.94, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.94, y: 20 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className={`relative w-full h-full sm:h-[760px] sm:max-w-[430px] sm:rounded-[40px] overflow-hidden shadow-2xl flex flex-col justify-between transition-colors duration-500 ${slideBg}`}
        >
          {/* Top bar */}
          <div className="relative z-20 flex items-center justify-between px-6 pt-6">
            <div className="flex items-center gap-1.5 font-display font-extrabold text-lg tracking-tight">
              <SparkleMark size={18} />
              <span>afters</span>
            </div>
            <button
              onClick={onClose}
              className="rounded-full px-3 py-1.5 text-xs font-bold backdrop-blur-sm bg-black/10 hover:bg-black/20 transition-colors"
            >
              Skip
            </button>
          </div>

          {/* Slide Visuals */}
          <div className="relative flex-1 flex flex-col items-center justify-center px-6 py-4">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="s0"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center text-center w-full"
                >
                  {/* Polaroid fan inspired by Image 3 */}
                  <div className="relative w-64 h-64 mb-4">
                    <div className="absolute left-0 top-6 w-40 h-48 rounded-2xl overflow-hidden border-[3px] border-[#0E0B16] shadow-xl -rotate-12 bg-white">
                      <img
                        src="./images/party-kitchen.jpg"
                        alt="Party drinks"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute right-0 top-4 w-40 h-48 rounded-2xl overflow-hidden border-[3px] border-[#0E0B16] shadow-xl rotate-12 bg-white">
                      <img
                        src="./images/guest-chloe.jpg"
                        alt="Guest vibe"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute left-1/2 -translate-x-1/2 top-2 w-44 h-52 rounded-2xl overflow-hidden border-[3px] border-[#0E0B16] shadow-2xl rotate-[-2deg] bg-white z-10">
                      <img
                        src="./images/party-rooftop.jpg"
                        alt="Rooftop party"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Centered sparkle pill badge like Image 3 */}
                    <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 z-20 h-14 w-14 rounded-2xl bg-[#0E0B16] text-white flex items-center justify-center shadow-xl rotate-3">
                      <SparkleMark size={26} />
                    </div>
                  </div>

                  {/* Step dots */}
                  <div className="flex items-center gap-1.5 mt-6 mb-4">
                    <span className="h-1.5 w-6 rounded-full bg-[#0E0B16]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0E0B16]/30" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0E0B16]/30" />
                  </div>

                  <h1 className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight">
                    Start your night
                    <br />
                    at {PARTY_META.brand}
                  </h1>
                  <p className="mt-3 text-sm font-medium max-w-[260px] opacity-80">
                    Scan your vibe, hijack the aux, drop polaroids, and find who’s on the roof.
                  </p>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  key="s1"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center text-center w-full"
                >
                  {/* Floating tilted pass cards inspired by Image 3 dark slide */}
                  <div className="relative w-full max-w-[310px] h-64 flex flex-col justify-center gap-3 mb-4">
                    <div className="flex items-center justify-between gap-3 rounded-full p-2 pr-4 bg-gradient-to-r from-[#FF9F43] via-[#FF638A] to-[#FF4D73] -rotate-3 shadow-2xl">
                      <div className="flex items-center gap-2.5">
                        <img
                          src="./images/guest-maya.jpg"
                          alt="Maya"
                          className="h-11 w-11 rounded-full object-cover border-2 border-white/60"
                        />
                        <div className="text-left">
                          <div className="text-xs font-extrabold text-white">Rooftop Set</div>
                          <div className="text-[11px] font-medium text-white/85">9 guests • 86% vibe</div>
                        </div>
                      </div>
                      <span className="rounded-full bg-white/25 px-3 py-1 text-[11px] font-bold text-white">
                        Live
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-full p-2 pr-4 bg-gradient-to-r from-[#D9FF66] to-[#B8A3FF] rotate-2 shadow-2xl translate-x-2">
                      <div className="flex items-center gap-2.5">
                        <img
                          src="./images/guest-dev.jpg"
                          alt="Dev"
                          className="h-11 w-11 rounded-full object-cover border-2 border-black/10"
                        />
                        <div className="text-left">
                          <div className="text-xs font-extrabold text-[#0E0B16]">Vinyl Aux Queue</div>
                          <div className="text-[11px] font-medium text-[#0E0B16]/75">360 (Club Edit) #1</div>
                        </div>
                      </div>
                      <span className="rounded-full bg-[#0E0B16] px-3 py-1 text-[11px] font-bold text-[#D9FF66]">
                        ▲ 21
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-full p-2 pr-4 bg-gradient-to-r from-[#4958F2] to-[#70E4FF] -rotate-1 shadow-2xl">
                      <div className="flex items-center gap-2.5">
                        <img
                          src="./images/guest-leo.jpg"
                          alt="Leo"
                          className="h-11 w-11 rounded-full object-cover border-2 border-white/50"
                        />
                        <div className="text-left">
                          <div className="text-xs font-extrabold text-white">Kitchen Bar</div>
                          <div className="text-[11px] font-medium text-white/85">Spicy yuzu spritz</div>
                        </div>
                      </div>
                      <span className="rounded-full bg-white/25 px-3 py-1 text-[11px] font-bold text-white">
                        BYOB
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 mt-4 mb-4">
                    <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                    <span className="h-1.5 w-6 rounded-full bg-[#D9FF66]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                  </div>

                  <h1 className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight">
                    Every room has
                    <br />
                    its own pulse
                  </h1>
                  <p className="mt-3 text-sm font-medium max-w-[260px] text-white/65">
                    Real-time crowd check-ins, shared queue voting, and voice notes all in one feed.
                  </p>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="s2"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center text-center w-full"
                >
                  <div className="relative mb-6">
                    <div className="w-56 h-56 rounded-[36px] overflow-hidden border-[3px] border-[#0E0B16] shadow-2xl rotate-3 bg-[#171124]">
                      <img
                        src="./images/hero-orb.jpg"
                        alt="Holographic vibe orb"
                        className="w-full h-full object-cover scale-125"
                      />
                    </div>
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-[#D9FF66] border-2 border-[#0E0B16] px-4 py-1 text-xs font-extrabold text-[#0E0B16] whitespace-nowrap shadow-lg">
                      DOOR CODE • {PARTY_META.doorCode}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 mt-4 mb-4">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0E0B16]/30" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0E0B16]/30" />
                    <span className="h-1.5 w-6 rounded-full bg-[#0E0B16]" />
                  </div>

                  <h1 className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight">
                    Ready to pull up?
                    <br />
                    Let’s get social
                  </h1>
                  <p className="mt-3 text-sm font-medium max-w-[260px] opacity-80">
                    {PARTY_META.title} — drop your name so your friends see you walk in.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Actions */}
          <div className="relative z-20 px-6 pb-8 space-y-3">
            {step < 2 ? (
              <>
                <button
                  onClick={() => setStep((s) => s + 1)}
                  className={`w-full h-14 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-transform active:scale-[0.98] ${
                    step === 1
                      ? 'bg-[#D9FF66] text-[#0E0B16]'
                      : 'bg-[#0E0B16] text-white'
                  }`}
                >
                  {step === 0 ? 'Get Started' : 'Next'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setShowRsvp(true)}
                  className={`w-full h-12 rounded-full font-bold text-xs border transition-colors ${
                    step === 1
                      ? 'border-white/25 text-white/85 hover:bg-white/10'
                      : 'border-[#0E0B16]/30 text-[#0E0B16] hover:bg-black/5'
                  }`}
                >
                  I have a door code
                </button>
              </>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <button
                  onClick={() => setShowRsvp(true)}
                  className="w-full h-14 rounded-full bg-[#0E0B16] text-white font-bold text-sm flex items-center justify-center gap-2 transition-transform active:scale-[0.98] shadow-xl"
                >
                  Join Guestlist
                  <SparkleMark size={16} fill="#D9FF66" />
                </button>
                <button
                  onClick={() => onComplete(initialName || 'Rory', emoji)}
                  className="text-xs font-bold underline underline-offset-4 opacity-80 hover:opacity-100"
                >
                  Jump straight in
                </button>
              </div>
            )}
          </div>

          {/* Crisp White Auth / RSVP Sheet directly inspired by Image 3 */}
          <AnimatePresence>
            {showRsvp && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-30 bg-[#7B3FE4]/95 flex flex-col justify-end"
              >
                <div className="flex-1 flex flex-col items-center justify-center text-white px-6">
                  <div className="h-16 w-16 rounded-2xl bg-[#171124] flex items-center justify-center shadow-2xl border border-white/15 mb-3">
                    <SparkleMark size={30} fill="#D9FF66" />
                  </div>
                  <div className="font-display text-2xl font-extrabold">{PARTY_META.brand}</div>
                  <div className="text-xs text-white/75 mt-1">{PARTY_META.neighborhood}</div>
                </div>

                <motion.form
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  onSubmit={handleFinish}
                  className="bg-white text-[#171124] rounded-t-[36px] px-6 pt-6 pb-8 space-y-4 shadow-2xl"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-display text-2xl font-extrabold tracking-tight">
                        Check In
                      </h2>
                      <p className="text-xs text-[#171124]/60">No password — just your party name.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowRsvp(false)}
                      className="h-9 w-9 rounded-full bg-[#F3EEFF] flex items-center justify-center"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#171124]/55">
                      First name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rory"
                      maxLength={18}
                      className="mt-1 w-full h-12 rounded-2xl bg-[#F5F2FB] px-4 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#7B3FE4]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#171124]/55">
                      Door code
                    </label>
                    <div className="relative mt-1">
                      <KeyRound className="w-4 h-4 text-[#7B3FE4] absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={doorCode}
                        onChange={(e) => setDoorCode(e.target.value)}
                        placeholder="8429"
                        maxLength={8}
                        className="w-full h-12 rounded-2xl bg-[#F5F2FB] pl-11 pr-4 text-sm font-mono font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-[#7B3FE4]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#171124]/55">
                      Tonight’s mood icon
                    </label>
                    <div className="mt-2 flex items-center gap-2">
                      {VIBE_EMOJIS.map((em) => (
                        <button
                          key={em}
                          type="button"
                          onClick={() => setEmoji(em)}
                          className={`h-11 flex-1 rounded-2xl text-xl transition-transform ${
                            emoji === em
                              ? 'bg-[#D9FF66] scale-105 ring-2 ring-[#171124]'
                              : 'bg-[#F5F2FB] hover:bg-[#EAE2FF]'
                          }`}
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-14 rounded-full bg-[#171124] text-white font-bold text-sm hover:bg-[#2A2042] transition-colors shadow-lg"
                  >
                    Enter the Party
                  </button>
                </motion.form>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
