import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  Check,
  Copy,
  Disc3,
  MapPin,
  Pause,
  Play,
  Plus,
  ScanLine,
  Sparkles,
  Users,
  Wifi,
} from 'lucide-react';
import {
  ALL_VIBE_TAGS,
  PARTY_META,
} from '../data/partyData';
import {
  ChecklistItem,
  Guest,
  Room,
  TabId,
  Track,
  UserProfile,
  VibeResult,
  VibeTag,
} from '../types';
import { EqBars, SparkleMark } from './SparkleMark';

interface HomeViewProps {
  profile: UserProfile;
  guests: Guest[];
  rooms: Room[];
  currentTrack: Track;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onToggleTag: (tag: VibeTag) => void;
  checklist: ChecklistItem[];
  onToggleChecklist: (id: string) => void;
  onOpenScanner: () => void;
  onOpenInvite: () => void;
  onOpenPings: () => void;
  onOpenOnboarding: () => void;
  onNavigate: (tab: TabId) => void;
  onCheckInRoom: (roomId: string) => void;
  unreadPings: number;
  vibeResult: VibeResult | null;
  onToast: (msg: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  profile,
  guests,
  rooms,
  currentTrack,
  isPlaying,
  onTogglePlay,
  onToggleTag,
  checklist,
  onToggleChecklist,
  onOpenScanner,
  onOpenInvite,
  onOpenPings,
  onOpenOnboarding,
  onNavigate,
  onCheckInRoom,
  unreadPings,
  vibeResult,
  onToast,
}) => {
  const [copiedCode, setCopiedCode] = useState(false);

  const activeRoom = rooms.find((r) => r.id === profile.roomId) || rooms[0];
  const claimedCount = checklist.filter((c) => Boolean(c.claimedBy)).length;
  const totalHeadcount = rooms.reduce((sum, r) => sum + r.baseGuests, 0) + 1;

  const copyDoorCode = () => {
    navigator.clipboard?.writeText(PARTY_META.doorCode).catch(() => {});
    setCopiedCode(true);
    onToast(`Door code ${PARTY_META.doorCode} copied`);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <div className="space-y-6 pb-28">
      {/* HERO SECTION: Dreamy lavender surface directly honoring Image 1 */}
      <section className="relative lavender-canvas text-[#171124] rounded-[36px] sm:rounded-[44px] px-5 pt-5 pb-8 sm:px-8 sm:pt-7 sm:pb-10 shadow-soft overflow-hidden">
        {/* Ambient decorative sparkles */}
        <SparkleMark
          size={36}
          fill="#D9FF66"
          className="absolute top-12 right-8 opacity-85 pointer-events-none animate-float-slow"
        />
        <div className="pointer-events-none absolute -bottom-16 -left-12 w-52 h-52 rounded-full bg-[#FF638A]/25 blur-3xl" />

        {/* Top header bar */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenOnboarding}
              className="group flex items-center gap-2 rounded-full bg-[#171124] text-white pl-2 pr-3.5 py-1.5 text-xs font-bold shadow-lg transition-transform active:scale-95"
              title="Replay intro"
            >
              <span className="h-7 w-7 rounded-full bg-[#D9FF66] text-[#171124] flex items-center justify-center text-sm">
                {profile.vibeEmoji}
              </span>
              <span className="font-display text-sm tracking-tight">{PARTY_META.brand}</span>
            </button>

            <button
              onClick={copyDoorCode}
              className="hidden sm:flex items-center gap-1.5 rounded-full bg-white/60 hover:bg-white/85 backdrop-blur-md px-3 py-2 text-[11px] font-mono font-bold text-[#171124] transition-colors"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
              DOOR {PARTY_META.doorCode}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenInvite}
              className="rounded-full bg-[#D9FF66] hover:bg-[#C7F249] text-[#171124] px-3.5 py-2 text-xs font-extrabold shadow-lime flex items-center gap-1.5 transition-transform active:scale-95"
            >
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
              Invite
            </button>
            <button
              onClick={onOpenPings}
              className="relative h-10 w-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-sm transition-colors"
              aria-label="Open notifications"
            >
              <Bell className="w-4 h-4 text-[#171124]" />
              {unreadPings > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 rounded-full bg-[#FF4D73] px-1 text-[10px] font-extrabold text-white flex items-center justify-center">
                  {unreadPings}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop split: greeting + stacked tilted cards right next to it */}
        <div className="relative z-10 mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#171124]/10 px-3 py-1 text-[11px] font-bold mb-3">
              <span className="h-2 w-2 rounded-full bg-[#FF4D73] animate-pulse" />
              {totalHeadcount} people vibing • {PARTY_META.neighborhood.split(' • ')[0]}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.02] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(45,27,92,0.22)]">
              Hello, {profile.name}
            </h1>
            <p className="mt-2 font-display text-xl sm:text-2xl font-medium text-white/90 leading-snug">
              Let’s kick off tonight’s house party
            </p>
            <p className="mt-3 text-xs sm:text-sm font-medium text-[#171124]/70 max-w-md mx-auto lg:mx-0">
              {PARTY_META.title} — {PARTY_META.addressHint}.
            </p>

            {/* Mobile door code + quick wifi pills */}
            <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <button
                onClick={copyDoorCode}
                className="flex sm:hidden items-center gap-1.5 rounded-full bg-white/75 px-3 py-1.5 text-[11px] font-mono font-bold"
              >
                <Copy className="w-3 h-3" />
                CODE {PARTY_META.doorCode}
              </button>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(PARTY_META.wifiPass).catch(() => {});
                  onToast(`Wi-Fi password "${PARTY_META.wifiPass}" copied`);
                }}
                className="flex items-center gap-1.5 rounded-full bg-[#171124]/10 hover:bg-[#171124]/15 px-3 py-1.5 text-[11px] font-bold transition-colors"
              >
                <Wifi className="w-3.5 h-3.5" />
                {PARTY_META.wifiName}
              </button>
              <span className="flex items-center gap-1 rounded-full bg-[#171124]/10 px-3 py-1.5 text-[11px] font-bold">
                <MapPin className="w-3.5 h-3.5" />
                In {activeRoom.name}
              </span>
            </div>
          </div>

          {/* ICONIC TILTED FLOATING CARD TRIO directly inspired by Image 1 center phone */}
          <div className="lg:col-span-7 relative min-h-[310px] sm:min-h-[300px] flex flex-col sm:block items-center justify-center">
            {/* White "Action required" -> Vibe Scanner card */}
            <motion.button
              whileHover={{ scale: 1.03, rotate: -1, zIndex: 30 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenScanner}
              className="relative self-start sm:self-auto sm:absolute sm:left-2 sm:top-10 z-20 w-full max-w-[235px] rounded-[28px] bg-white text-[#171124] p-5 text-left shadow-[0_24px_50px_-14px_rgba(33,20,66,0.38)] -rotate-3 transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FF4D73]">
                  <Sparkles className="w-3 h-3" />
                  {vibeResult ? 'Aura ready' : 'Action required'}
                </span>
                <span className="h-9 w-9 rounded-full bg-gradient-to-br from-[#FF8C42] to-[#FF4D73] text-white flex items-center justify-center shadow-lg -mr-2 -mt-1">
                  <ScanLine className="w-4 h-4" />
                </span>
              </div>
              <div className="font-display text-2xl font-extrabold leading-tight">
                Vibe
                <br />
                Scanner
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-[#171124]/60">
                {vibeResult
                  ? `${vibeResult.energyTier} • Matched to ${vibeResult.recommendedRoomName}`
                  : 'Verify tonight’s mood with our AI orb for room & drink matches.'}
              </p>
            </motion.button>

            {/* Translucent Lavender "Upcoming set" card */}
            <motion.button
              whileHover={{ scale: 1.03, rotate: 2, zIndex: 30 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('crowd')}
              className="relative self-end sm:self-auto sm:absolute sm:right-6 sm:top-0 z-10 -mt-5 sm:mt-0 w-full max-w-[235px] rounded-[28px] glass-lavender text-white p-5 text-left shadow-xl rotate-3"
            >
              <div className="text-[11px] font-semibold text-white/80">Tonight’s host</div>
              <div className="font-display text-2xl font-extrabold mt-0.5 leading-tight">
                Today • 9:30 pm
              </div>
              <div className="mt-3 flex items-center gap-2.5">
                <img
                  src="./images/guest-maya.jpg"
                  alt="Maya host"
                  className="h-9 w-9 rounded-full object-cover border-2 border-white/70"
                />
                <div>
                  <div className="text-[10px] text-white/70 font-medium">Co-host</div>
                  <div className="text-xs font-extrabold">Maya & Dev</div>
                </div>
              </div>
            </motion.button>

            {/* Iridescent "Now spinning" card */}
            <motion.div
              whileHover={{ scale: 1.03, rotate: 0, zIndex: 30 }}
              className="relative self-center sm:self-auto sm:absolute sm:right-0 sm:bottom-0 z-20 -mt-3 sm:mt-0 w-full max-w-[245px] rounded-[28px] bg-[#9E82E6]/90 backdrop-blur-xl border border-white/35 text-white p-4 shadow-2xl -rotate-1"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-white/85 flex items-center gap-1.5">
                  <Disc3 className={`w-3.5 h-3.5 ${isPlaying ? 'animate-spin' : ''}`} />
                  Now spinning
                </span>
                <button
                  onClick={onTogglePlay}
                  className="h-8 w-8 rounded-full bg-white text-[#171124] flex items-center justify-center shadow-md hover:scale-105 transition-transform"
                  aria-label={isPlaying ? 'Pause track' : 'Play track'}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                </button>
              </div>
              <button
                onClick={() => onNavigate('aux')}
                className="flex items-center gap-3 w-full text-left group"
              >
                <div className="h-14 w-14 rounded-2xl overflow-hidden shrink-0 shadow-inner border border-white/30">
                  <img
                    src="./images/hero-orb.jpg"
                    alt="Track orb"
                    className="h-full w-full object-cover scale-125 group-hover:scale-150 transition-transform duration-500"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-display text-sm font-extrabold truncate">
                    {currentTrack.title}
                  </div>
                  <div className="text-[11px] text-white/80 truncate">{currentTrack.artist}</div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <EqBars active={isPlaying} color="bg-[#D9FF66]" />
                    <span className="text-[10px] font-mono text-[#D9FF66] font-bold">
                      {currentTrack.bpm} BPM
                    </span>
                  </div>
                </div>
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BENTO GRID directly inspired by Image 2's cobalt + deep grape + acid lime system */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Cobalt Vibe Tags Cloud Card */}
        <section className="md:col-span-7 rounded-[32px] bg-[#4958F2] p-5 sm:p-6 shadow-soft text-white">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-display text-xl font-extrabold tracking-tight">
                Pick tonight’s vibe
              </h2>
              <p className="text-xs text-white/75">
                Filters your guest match % & room suggestions live.
              </p>
            </div>
            <span className="rounded-full bg-[#D9FF66] text-[#171124] px-3 py-1 text-[11px] font-extrabold shrink-0">
              {profile.selectedTags.length} active
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {ALL_VIBE_TAGS.map((tag) => {
              const selected = profile.selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => onToggleTag(tag)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all active:scale-95 ${
                    selected
                      ? 'bg-[#D9FF66] text-[#171124] shadow-lime -rotate-1'
                      : 'bg-white/10 text-white border border-white/30 hover:bg-white/20'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </section>

        {/* Deep Violet Crowd Snapshot + Avatar Rail (Image 2 style) */}
        <section className="md:col-span-5 rounded-[32px] bg-[#301E6D] p-5 sm:p-6 shadow-soft text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#D9FF66]" />
                <h2 className="font-display text-xl font-extrabold">Who’s here</h2>
              </div>
              <button
                onClick={() => onNavigate('crowd')}
                className="text-xs font-bold text-[#D9FF66] hover:underline"
              >
                See all →
              </button>
            </div>
            <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1">
              <button
                onClick={onOpenInvite}
                className="h-12 w-12 shrink-0 rounded-full bg-white/12 border border-dashed border-white/40 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Invite friend"
              >
                <Plus className="w-5 h-5" />
              </button>
              {guests.map((g) => (
                <button
                  key={g.id}
                  onClick={() => onNavigate('crowd')}
                  className="relative shrink-0 group"
                  title={`${g.name} — ${g.roomLabel}`}
                >
                  <img
                    src={g.avatar}
                    alt={g.name}
                    className="h-12 w-12 rounded-full object-cover border-2 border-[#D9FF66] group-hover:scale-105 transition-transform"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 h-5 w-5 rounded-full bg-[#171124] flex items-center justify-center text-[10px]">
                    {g.statusEmoji}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#1D1438] p-3.5 border border-white/10">
            <div>
              <div className="text-[11px] font-semibold text-white/60">Party Energy</div>
              <div className="font-display text-lg font-extrabold text-[#D9FF66]">
                {activeRoom.energy}% Peak
              </div>
            </div>
            <button
              onClick={() => onNavigate('chat')}
              className="rounded-full bg-[#FF4D73] hover:bg-[#FF638A] px-4 py-2 text-xs font-extrabold text-white transition-colors"
            >
              Say hi
            </button>
          </div>
        </section>
      </div>

      {/* LIVE ROOMS STRIP */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-white">
            Live rooms
          </h2>
          <span className="text-xs font-bold text-white/60">Tap to check in</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {rooms.map((room) => {
            const isHere = profile.roomId === room.id;
            const count = room.baseGuests + (isHere ? 1 : 0);
            return (
              <motion.button
                key={room.id}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onCheckInRoom(room.id)}
                className={`group relative rounded-[28px] overflow-hidden text-left h-56 shadow-soft border transition-all ${
                  isHere ? 'border-[#D9FF66] ring-2 ring-[#D9FF66]/40' : 'border-white/10'
                }`}
              >
                <img
                  src={room.image}
                  alt={room.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120D1E] via-[#120D1E]/45 to-transparent" />

                <div className="relative z-10 h-full p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-extrabold text-[#171124]"
                      style={{ backgroundColor: room.accent }}
                    >
                      {room.energy}% vibe
                    </span>
                    <span className="rounded-full bg-[#171124]/75 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-white">
                      {count} inside
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-xl font-extrabold text-white">
                        {room.name}
                      </h3>
                      {isHere && (
                        <span className="rounded-full bg-[#D9FF66] text-[#171124] px-2 py-0.5 text-[10px] font-extrabold">
                          YOU
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-white/75 line-clamp-1 mt-0.5">{room.vibe}</p>
                    <div className="mt-2 text-[10px] font-mono text-[#D9FF66] truncate">
                      ♫ {room.nowPlaying}
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* BYOB & SUPPLIES CHECKLIST */}
      <section className="rounded-[32px] bg-[#211936] border border-white/10 p-5 sm:p-6 shadow-soft">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-display text-xl font-extrabold text-white">
              BYOB & run list
            </h2>
            <p className="text-xs text-white/60">
              Tap an item to claim it with your name ({claimedCount}/{checklist.length} covered).
            </p>
          </div>
          <div className="h-11 w-11 rounded-2xl bg-[#D9FF66]/15 border border-[#D9FF66]/40 flex items-center justify-center font-mono text-xs font-bold text-[#D9FF66]">
            {Math.round((claimedCount / checklist.length) * 100)}%
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {checklist.map((item) => {
            const isMine = item.claimedBy === profile.name;
            const claimed = Boolean(item.claimedBy);
            return (
              <button
                key={item.id}
                onClick={() => onToggleChecklist(item.id)}
                className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-all active:scale-[0.98] border ${
                  isMine
                    ? 'bg-[#D9FF66] text-[#171124] border-[#D9FF66]'
                    : claimed
                    ? 'bg-white/5 text-white/75 border-white/10'
                    : 'bg-[#2E234A] text-white border-white/15 hover:border-[#D9FF66]/60'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-lg">{item.emoji}</span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">{item.label}</div>
                    <div
                      className={`text-[10px] font-medium ${
                        isMine ? 'text-[#171124]/70' : 'text-white/50'
                      }`}
                    >
                      {claimed ? `Claimed by ${item.claimedBy}` : 'Needs someone'}
                    </div>
                  </div>
                </div>
                <span
                  className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 ${
                    isMine
                      ? 'bg-[#171124] text-[#D9FF66]'
                      : claimed
                      ? 'bg-white/15 text-white/80'
                      : 'border border-white/30'
                  }`}
                >
                  {claimed && <Check className="w-3.5 h-3.5" />}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
