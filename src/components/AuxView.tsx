import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronUp, Disc3, Pause, Play, Plus, SkipForward, X } from 'lucide-react';
import { Track } from '../types';
import { EqBars } from './SparkleMark';

interface AuxViewProps {
  tracks: Track[];
  currentTrackId: string;
  isPlaying: boolean;
  onSelectTrack: (track: Track) => void;
  onTogglePlay: () => void;
  onSkip: () => void;
  onVote: (trackId: string) => void;
  onAddTrack: (title: string, artist: string, phase: Track['phase']) => void;
}

const NODE_OFFSETS = [22, 68, 34, 72, 28];

export const AuxView: React.FC<AuxViewProps> = ({
  tracks,
  currentTrackId,
  isPlaying,
  onSelectTrack,
  onTogglePlay,
  onSkip,
  onVote,
  onAddTrack,
}) => {
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [phase, setPhase] = useState<Track['phase']>('Peak');

  const currentTrack = tracks.find((t) => t.id === currentTrackId) || tracks[0];
  const sortedQueue = [...tracks].sort((a, b) => b.votes - a.votes);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTrack(title.trim(), artist.trim() || 'Guest Drop', phase);
    setTitle('');
    setArtist('');
    setShowAdd(false);
  };

  return (
    <div className="space-y-6 pb-28">
      {/* Header matching Image 1 dark Daily Training vibe */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Live Aux Path
          </h1>
          <p className="text-xs sm:text-sm text-white/65 mt-0.5">
            Tap any glowing node to preview the synth groove or vote tracks to #1.
          </p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="rounded-full bg-[#D9FF66] hover:bg-[#C7F249] text-[#171124] px-4 py-2.5 text-xs font-extrabold flex items-center gap-1.5 shadow-lime transition-transform active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          Drop track
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* WINDING METABALL NODE PATH inspired directly by Image 1 left screen */}
        <section className="lg:col-span-5 relative rounded-[36px] bg-[#1D162F] border border-white/10 p-6 overflow-hidden shadow-soft min-h-[460px]">
          {/* Soft coral/peach/violet glowing backdrop */}
          <div className="pointer-events-none absolute -left-16 top-16 w-64 h-64 rounded-full bg-gradient-to-tr from-[#FF638A]/45 via-[#FFB86C]/35 to-transparent blur-3xl" />
          <div className="pointer-events-none absolute right-0 bottom-8 w-52 h-52 rounded-full bg-[#70E4FF]/20 blur-3xl" />

          <div className="relative z-10 flex items-center justify-between mb-6">
            <span className="text-xs font-bold text-white/75 uppercase tracking-wider">
              Tonight’s arc
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-mono text-[#D9FF66] font-bold">
              {tracks.length} tracks
            </span>
          </div>

          <div className="relative z-10 py-2">
            {/* Curved connecting SVG ribbon path */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="auxPathGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#DDD1FA" stopOpacity="0.8" />
                  <stop offset="45%" stopColor="#FF8FB1" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#70E4FF" stopOpacity="0.8" />
                </linearGradient>
              </defs>
              <path
                d="M 22 10 C 40 20, 72 22, 68 30 C 64 38, 30 42, 34 50 C 38 58, 76 62, 72 70 C 68 78, 32 82, 28 90"
                stroke="url(#auxPathGrad)"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
                opacity="0.35"
              />
            </svg>

            <div className="relative flex flex-col gap-7">
              {tracks.slice(0, 5).map((track, idx) => {
                const active = track.id === currentTrackId;
                const alignRight = NODE_OFFSETS[idx % NODE_OFFSETS.length] > 50;
                return (
                  <div
                    key={track.id}
                    className={`flex items-center gap-3 ${
                      alignRight ? 'flex-row-reverse text-right' : 'flex-row text-left'
                    }`}
                  >
                    <button
                      onClick={() => onSelectTrack(track)}
                      className={`relative h-14 w-14 shrink-0 rounded-full flex items-center justify-center transition-transform active:scale-95 ${
                        active ? 'scale-110' : 'hover:scale-105'
                      }`}
                      style={{
                        background: `radial-gradient(circle at 30% 30%, #ffffff, ${track.accent})`,
                        boxShadow: active
                          ? `0 0 32px ${track.accent}`
                          : `0 0 18px ${track.accent}55`,
                      }}
                      aria-label={`Play ${track.title}`}
                    >
                      {active && isPlaying ? (
                        <Pause className="w-5 h-5 text-[#171124]" />
                      ) : (
                        <Play className="w-5 h-5 text-[#171124] ml-0.5" />
                      )}
                    </button>

                    <button
                      onClick={() => onSelectTrack(track)}
                      className={`flex-1 max-w-[230px] rounded-[22px] p-3 backdrop-blur-md border transition-all ${
                        active
                          ? 'bg-white/20 border-white/40 shadow-xl'
                          : 'bg-[#2A2042]/80 border-white/10 hover:bg-[#352854]'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider ${
                          alignRight ? 'justify-end' : 'justify-start'
                        }`}
                        style={{ color: track.accent }}
                      >
                        {track.phase} • {track.bpm} BPM
                      </div>
                      <div className="font-display text-sm font-extrabold text-white truncate mt-0.5">
                        {track.title}
                      </div>
                      <div className="text-[11px] text-white/65 truncate">{track.artist}</div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* NOW PLAYING + UPVOTE QUEUE */}
        <div className="lg:col-span-7 space-y-5">
          {/* Now Playing Deck */}
          <section className="relative rounded-[36px] overflow-hidden border border-white/15 bg-gradient-to-br from-[#372378] via-[#211936] to-[#171124] p-6 shadow-soft">
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <div className="relative h-32 w-32 shrink-0">
                <img
                  src="./images/hero-orb.jpg"
                  alt="Spinning orb"
                  className={`h-full w-full rounded-full object-cover border-2 border-white/30 shadow-[0_0_40px_rgba(255,105,180,0.4)] ${
                    isPlaying ? 'animate-spin' : ''
                  }`}
                  style={{ animationDuration: '9s' }}
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="h-7 w-7 rounded-full bg-[#171124] border-2 border-white/50 flex items-center justify-center">
                    <Disc3 className="w-3.5 h-3.5 text-[#D9FF66]" />
                  </span>
                </span>
              </div>

              <div className="flex-1 text-center sm:text-left min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-[#D9FF66] mb-2">
                  <EqBars active={isPlaying} color="bg-[#D9FF66]" />
                  {isPlaying ? 'LIVE AUDIO SYNTH ON' : 'PAUSED'}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white truncate">
                  {currentTrack.title}
                </h2>
                <p className="text-sm text-white/75 mt-0.5">
                  {currentTrack.artist} • queued by {currentTrack.queuedBy}
                </p>
                <p className="text-xs text-white/55 mt-1.5">{currentTrack.moodNote}</p>

                <div className="mt-4 flex items-center justify-center sm:justify-start gap-3">
                  <button
                    onClick={onTogglePlay}
                    className="h-12 px-6 rounded-full bg-[#D9FF66] hover:bg-[#C7F249] text-[#171124] font-extrabold text-xs flex items-center gap-2 shadow-lime transition-transform active:scale-95"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 ml-0.5" /> Play groove
                      </>
                    )}
                  </button>
                  <button
                    onClick={onSkip}
                    className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                    aria-label="Next track"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Ranked Upvote Queue */}
          <section className="rounded-[32px] bg-[#211936] border border-white/10 p-5 sm:p-6 shadow-soft space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-extrabold text-white">Up next</h3>
              <span className="text-[11px] font-bold text-white/55">Sorted by votes</span>
            </div>

            <div className="space-y-2">
              {sortedQueue.map((track, idx) => {
                const active = track.id === currentTrackId;
                return (
                  <div
                    key={track.id}
                    className={`flex items-center gap-3 rounded-2xl p-3 border transition-colors ${
                      active
                        ? 'bg-[#372378]/80 border-[#D9FF66]/60'
                        : 'bg-[#2A2042]/70 border-white/5 hover:border-white/15'
                    }`}
                  >
                    <span className="w-5 text-center font-mono text-xs font-bold text-white/45">
                      {idx + 1}
                    </span>
                    <button
                      onClick={() => onSelectTrack(track)}
                      className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0 text-[#171124]"
                      style={{ backgroundColor: track.accent }}
                    >
                      {active && isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 ml-0.5" />
                      )}
                    </button>
                    <button
                      onClick={() => onSelectTrack(track)}
                      className="flex-1 min-w-0 text-left"
                    >
                      <div className="text-sm font-bold text-white truncate">{track.title}</div>
                      <div className="text-[11px] text-white/60 truncate">
                        {track.artist} • {track.queuedBy} • {track.bpm} BPM
                      </div>
                    </button>
                    <button
                      onClick={() => onVote(track.id)}
                      className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-extrabold transition-transform active:scale-95 ${
                        track.userVoted
                          ? 'bg-[#D9FF66] text-[#171124]'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      <ChevronUp className="w-3.5 h-3.5 stroke-[3]" />
                      {track.votes}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Drop a Track Modal */}
      <AnimatePresence>
        {showAdd && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-md p-0 sm:p-4"
          >
            <motion.form
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              onSubmit={handleSubmit}
              className="w-full sm:max-w-md rounded-t-[32px] sm:rounded-[32px] bg-[#211936] border border-white/15 p-6 space-y-4 text-white shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-extrabold">Drop a track</h3>
                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-white/60">
                  Song title
                </label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Baddy On The Floor"
                  className="mt-1 w-full h-12 rounded-2xl bg-[#171124] border border-white/15 px-4 text-sm font-semibold focus:outline-none focus:border-[#D9FF66]"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-white/60">
                  Artist
                </label>
                <input
                  value={artist}
                  onChange={(e) => setArtist(e.target.value)}
                  placeholder="e.g. Jamie xx"
                  className="mt-1 w-full h-12 rounded-2xl bg-[#171124] border border-white/15 px-4 text-sm font-semibold focus:outline-none focus:border-[#D9FF66]"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-white/60">
                  Night phase
                </label>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {(['Warmup', 'Pre-game', 'Peak', 'Late Night', '3AM'] as Track['phase'][]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPhase(p)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                        phase === p
                          ? 'bg-[#D9FF66] text-[#171124]'
                          : 'bg-white/10 text-white/75'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="submit"
                className="w-full h-12 rounded-full bg-[#D9FF66] text-[#171124] font-extrabold text-sm hover:bg-[#C7F249] transition-colors"
              >
                Add to live queue
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
