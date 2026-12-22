import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, MapPin, Pause, Play, X } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/partyData';
import { audioEngine } from '../lib/audio';
import { Guest, VibeTag } from '../types';
import { EqBars } from './SparkleMark';

interface CrowdViewProps {
  guests: Guest[];
  selectedTags: VibeTag[];
  quizAnswers: Record<string, number>;
  onAnswerQuiz: (qId: string, value: number) => void;
  onWaveGuest: (guest: Guest) => void;
}

export const CrowdView: React.FC<CrowdViewProps> = ({
  guests,
  selectedTags,
  quizAnswers,
  onAnswerQuiz,
  onWaveGuest,
}) => {
  const [index, setIndex] = useState(0);
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);
  const [quizIdx, setQuizIdx] = useState(0);
  const [heartBurst, setHeartBurst] = useState(false);

  const computeMatch = (guest: Guest) => {
    const overlap = guest.vibeTags.filter((t) => selectedTags.includes(t)).length;
    const answers = Object.values(quizAnswers);
    const avgQuiz = answers.length ? answers.reduce((a, b) => a + b, 0) / answers.length : 4;
    const diff = Math.abs(avgQuiz - guest.energyScore);
    return Math.min(99, Math.max(72, Math.round(guest.baseMatch + overlap * 2 - diff * 3)));
  };

  const guest = guests[index % guests.length];
  const matchScore = computeMatch(guest);
  const currentQ = QUIZ_QUESTIONS[quizIdx];
  const answeredVal = quizAnswers[currentQ.id];

  const handleNext = () => {
    audioEngine.stop();
    setPlayingVoiceId(null);
    setIndex((i) => (i + 1) % guests.length);
  };

  const handleHeart = () => {
    setHeartBurst(true);
    audioEngine.playChime(659.25);
    onWaveGuest(guest);
    window.setTimeout(() => {
      setHeartBurst(false);
      handleNext();
    }, 520);
  };

  const toggleVoice = () => {
    if (playingVoiceId === guest.id) {
      audioEngine.stop();
      setPlayingVoiceId(null);
      return;
    }
    setPlayingVoiceId(guest.id);
    audioEngine.playVoicePreview(`guest-${guest.id}`, guest.voiceFreq, () => {
      setPlayingVoiceId(null);
    });
  };

  return (
    <div className="space-y-6 pb-28">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Crowd & Match
          </h1>
          <p className="text-xs sm:text-sm text-white/65 mt-0.5">
            Hear who’s here, compare vibe scores, and send a wave before saying hi.
          </p>
        </div>
        <span className="rounded-full bg-[#D9FF66] text-[#171124] px-3 py-1.5 text-xs font-extrabold">
          {guests.length} nearby
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* SWIPEABLE / LAYERED GUEST CARD directly modeled on Image 2 left card */}
        <section className="lg:col-span-6 flex flex-col items-center">
          <div className="relative w-full max-w-[400px] h-[510px] rounded-[36px] bg-[#2D1C6B] p-3 shadow-soft border border-white/15">
            <AnimatePresence mode="wait">
              <motion.div
                key={guest.id}
                initial={{ opacity: 0, scale: 0.96, x: 30 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.94, x: -30 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                className="relative w-full h-full rounded-[28px] overflow-hidden"
              >
                <img
                  src={guest.photo}
                  alt={guest.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A103B] via-[#1A103B]/20 to-transparent" />

                {/* Top progress bars like Image 2 */}
                <div className="absolute top-3 left-3 right-3 flex gap-1.5">
                  {guests.map((g, i) => (
                    <span
                      key={g.id}
                      className={`h-1 flex-1 rounded-full ${
                        i === index % guests.length ? 'bg-white' : 'bg-white/35'
                      }`}
                    />
                  ))}
                </div>

                {/* Acid-lime 94% match pill */}
                <div className="absolute top-7 right-4 rounded-full bg-[#D9FF66] text-[#171124] px-3 py-1 text-xs font-extrabold flex items-center gap-1 shadow-lime">
                  <Heart className="w-3 h-3 fill-[#171124]" />
                  {matchScore}%
                </div>

                {guest.role && (
                  <div className="absolute top-7 left-4 rounded-full bg-[#171124]/70 backdrop-blur-md text-white px-3 py-1 text-[11px] font-bold">
                    {guest.statusEmoji} {guest.role}
                  </div>
                )}

                {/* Heart burst feedback */}
                <AnimatePresence>
                  {heartBurst && (
                    <motion.div
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1.5, opacity: 1 }}
                      exit={{ scale: 2, opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                      <Heart className="w-24 h-24 fill-[#FF4D73] text-[#FF4D73] drop-shadow-2xl" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <div className="font-display text-3xl font-extrabold leading-tight">
                    {guest.name}, {guest.age}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-white/85 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#D9FF66]" />
                    {guest.roomLabel} • {guest.distanceLabel}
                  </div>
                  <p className="mt-2 text-xs text-white/80 leading-relaxed line-clamp-2">
                    {guest.bio}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {guest.vibeTags.map((tag) => {
                      const shared = selectedTags.includes(tag);
                      return (
                        <span
                          key={tag}
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                            shared
                              ? 'bg-[#D9FF66] text-[#171124]'
                              : 'bg-white/15 text-white backdrop-blur-sm'
                          }`}
                        >
                          {tag}
                        </span>
                      );
                    })}
                  </div>

                  {/* Iconic 3 action buttons matching Image 2 (✕, giant acid-lime pause/play, ♥ coral) */}
                  <div className="mt-5 flex items-center justify-center gap-4">
                    <button
                      onClick={handleNext}
                      className="h-12 w-12 rounded-full bg-[#171124]/80 hover:bg-[#171124] text-white flex items-center justify-center backdrop-blur-md transition-transform active:scale-90"
                      aria-label="Skip to next guest"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    <button
                      onClick={toggleVoice}
                      className="h-16 w-16 rounded-full bg-[#D9FF66] hover:bg-[#C7F249] text-[#171124] flex flex-col items-center justify-center shadow-lime transition-transform active:scale-90"
                      aria-label="Play guest voice vibe"
                    >
                      {playingVoiceId === guest.id ? (
                        <EqBars active color="bg-[#171124]" />
                      ) : (
                        <>
                          <Play className="w-6 h-6 ml-0.5 fill-[#171124]" />
                          <span className="text-[9px] font-mono font-bold mt-0.5">
                            {guest.voiceDuration}
                          </span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleHeart}
                      className="h-12 w-12 rounded-full bg-[#FF4D73] hover:bg-[#FF638A] text-white flex items-center justify-center shadow-lg transition-transform active:scale-90"
                      aria-label={`Wave at ${guest.name}`}
                    >
                      <Heart className="w-5 h-5 fill-white" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-3 text-xs text-white/60 flex items-center gap-2">
            {playingVoiceId === guest.id ? (
              <button onClick={toggleVoice} className="inline-flex items-center gap-1.5 text-[#D9FF66] font-bold">
                <Pause className="w-3.5 h-3.5" /> Playing: “{guest.voiceLabel}”
              </button>
            ) : (
              <span>Tap lime button to hear “{guest.voiceLabel}”</span>
            )}
          </div>
        </section>

        {/* RIGHT COLUMN: Personality Vibe Quiz (Image 2 bottom!) + Full Guest List */}
        <div className="lg:col-span-6 space-y-5">
          <section className="relative rounded-[36px] overflow-hidden bg-gradient-to-br from-[#FF4D73] via-[#D9FF66] to-[#372378] p-1 shadow-soft">
            <div className="rounded-[32px] bg-[#2D1C6B] p-5 sm:p-6 text-white">
              <div className="flex items-center justify-between text-xs font-bold mb-4">
                <span className="text-[#D9FF66]">Vibe match quiz</span>
                <button
                  onClick={() => setQuizIdx((q) => (q + 1) % QUIZ_QUESTIONS.length)}
                  className="text-white/65 hover:text-white"
                >
                  Skip →
                </button>
              </div>

              <div className="text-[11px] text-white/60 text-center">
                Question {quizIdx + 1}/{QUIZ_QUESTIONS.length}
              </div>

              {/* Step progress bar */}
              <div className="mt-2 flex gap-1.5">
                {QUIZ_QUESTIONS.map((q, i) => (
                  <span
                    key={q.id}
                    className={`h-1 flex-1 rounded-full ${
                      i <= quizIdx ? 'bg-white' : 'bg-white/25'
                    }`}
                  />
                ))}
              </div>

              <h2 className="mt-5 font-display text-xl sm:text-2xl font-extrabold text-center leading-snug min-h-[60px]">
                “{currentQ.prompt}”
              </h2>

              {/* 5-circle selector with acid-lime checkmark directly matching Image 2 */}
              <div className="mt-6 flex items-center justify-between gap-2 max-w-[300px] mx-auto">
                {[1, 2, 3, 4, 5].map((val) => {
                  const active = answeredVal === val;
                  return (
                    <button
                      key={val}
                      onClick={() => {
                        onAnswerQuiz(currentQ.id, val);
                        audioEngine.playChime(320 + val * 60);
                        window.setTimeout(() => {
                          setQuizIdx((q) => (q + 1) % QUIZ_QUESTIONS.length);
                        }, 300);
                      }}
                      className={`h-11 w-11 rounded-full border-2 flex items-center justify-center transition-all active:scale-90 ${
                        active
                          ? 'bg-[#D9FF66] border-[#D9FF66] text-[#171124] scale-110 shadow-lime'
                          : 'border-white/35 hover:border-[#D9FF66]'
                      }`}
                      aria-label={`Rate ${val} out of 5`}
                    >
                      {active && <Check className="w-5 h-5 stroke-[3]" />}
                    </button>
                  );
                })}
              </div>

              <div className="mt-2.5 flex justify-between text-[10px] font-bold text-white/55 max-w-[300px] mx-auto">
                <span>{currentQ.low}</span>
                <span>{currentQ.mid}</span>
                <span>{currentQ.high}</span>
              </div>
            </div>
          </section>

          {/* Compact Guest Directory */}
          <section className="rounded-[32px] bg-[#211936] border border-white/10 p-5 shadow-soft space-y-2.5">
            <h3 className="font-display text-lg font-extrabold text-white px-1">
              Everyone checked in
            </h3>
            {guests.map((g, i) => {
              const score = computeMatch(g);
              const isSelected = i === index % guests.length;
              return (
                <button
                  key={g.id}
                  onClick={() => setIndex(i)}
                  className={`w-full flex items-center justify-between gap-3 rounded-2xl p-2.5 border transition-colors ${
                    isSelected
                      ? 'bg-[#372378] border-[#D9FF66]/60'
                      : 'bg-[#2A2042]/70 border-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={g.avatar}
                      alt={g.name}
                      className="h-11 w-11 rounded-full object-cover border border-white/25"
                    />
                    <div className="text-left min-w-0">
                      <div className="text-sm font-bold text-white truncate">
                        {g.name}, {g.age}{' '}
                        <span className="text-xs font-normal text-white/55">{g.statusEmoji}</span>
                      </div>
                      <div className="text-[11px] text-white/60 truncate">{g.roomLabel}</div>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#D9FF66] text-[#171124] px-2.5 py-1 text-[11px] font-extrabold shrink-0">
                    {score}%
                  </span>
                </button>
              );
            })}
          </section>
        </div>
      </div>
    </div>
  );
};
