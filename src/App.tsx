import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  INITIAL_CHECKLIST,
  INITIAL_GUESTS,
  INITIAL_MESSAGES,
  INITIAL_PHOTOS,
  INITIAL_PINGS,
  INITIAL_ROOMS,
  INITIAL_TRACKS,
} from './data/partyData';
import { audioEngine } from './lib/audio';
import {
  ChatMessage,
  ChecklistItem,
  Guest,
  NotificationPing,
  PolaroidPhoto,
  TabId,
  Track,
  UserProfile,
  VibeResult,
  VibeTag,
} from './types';
import { FloatingDock } from './components/FloatingDock';
import { OnboardingOverlay } from './components/OnboardingOverlay';
import { VibeScannerModal } from './components/VibeScannerModal';
import { HomeView } from './components/HomeView';
import { AuxView } from './components/AuxView';
import { CrowdView } from './components/CrowdView';
import { ChatView } from './components/ChatView';
import { DumpView } from './components/DumpView';
import { InviteModal, PingsDrawer } from './components/UtilitySheets';

const STORAGE_KEY = 'afters_party_state_v2';

const AUTO_REPLIES = [
  { sender: INITIAL_GUESTS[0], text: 'yesss grab a citrus spritz when you hit the kitchen 🫶' },
  { sender: INITIAL_GUESTS[1], text: 'bet, spinning that right after this track fades 🎧' },
  { sender: INITIAL_GUESTS[2], text: 'save that energy for the disposable cam wall 📸' },
  { sender: INITIAL_GUESTS[3], text: 'rooftop breeze is actually unreal right now' },
];

export default function App() {
  const saved = useMemo(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);
  const [showScanner, setShowScanner] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [showPings, setShowPings] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [profile, setProfile] = useState<UserProfile>(
    saved?.profile || {
      name: 'Rory',
      handle: '@rorytonight',
      avatar: './images/guest-maya.jpg',
      vibeEmoji: '🪩',
      roomId: 'rooftop',
      selectedTags: ['Rooftop', 'Vinyl', 'Photo dump'],
    }
  );

  const [vibeResult, setVibeResult] = useState<VibeResult | null>(saved?.vibeResult || null);
  const [tracks, setTracks] = useState<Track[]>(saved?.tracks || INITIAL_TRACKS);
  const [currentTrackId, setCurrentTrackId] = useState<string>(INITIAL_TRACKS[2].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(saved?.quizAnswers || {});
  const [messages, setMessages] = useState<ChatMessage[]>(saved?.messages || INITIAL_MESSAGES);
  const [unreadChat, setUnreadChat] = useState(2);
  const [photos, setPhotos] = useState<PolaroidPhoto[]>(saved?.photos || INITIAL_PHOTOS);
  const [checklist, setChecklist] = useState<ChecklistItem[]>(saved?.checklist || INITIAL_CHECKLIST);
  const [pings, setPings] = useState<NotificationPing[]>(INITIAL_PINGS);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ profile, vibeResult, tracks, quizAnswers, messages, photos, checklist })
      );
    } catch {
      // ignore quota errors from uploaded data URLs
    }
  }, [profile, vibeResult, tracks, quizAnswers, messages, photos, checklist]);

  useEffect(() => {
    return () => audioEngine.stop();
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout((window as unknown as { __toastTimer?: number }).__toastTimer);
    (window as unknown as { __toastTimer?: number }).__toastTimer = window.setTimeout(
      () => setToast(null),
      2600
    );
  };

  const currentTrack = tracks.find((t) => t.id === currentTrackId) || tracks[0];

  const handleTogglePlay = () => {
    if (isPlaying) {
      audioEngine.stop();
      setIsPlaying(false);
    } else {
      audioEngine.playTrackLoop(currentTrack.id, currentTrack.bpm, currentTrack.baseFreq);
      setIsPlaying(true);
    }
  };

  const handleSelectTrack = (track: Track) => {
    if (track.id === currentTrackId && isPlaying) {
      audioEngine.stop();
      setIsPlaying(false);
      return;
    }
    setCurrentTrackId(track.id);
    audioEngine.playTrackLoop(track.id, track.bpm, track.baseFreq);
    setIsPlaying(true);
    showToast(`Now spinning: ${track.title}`);
  };

  const handleSkipTrack = () => {
    const idx = tracks.findIndex((t) => t.id === currentTrackId);
    const next = tracks[(idx + 1) % tracks.length];
    handleSelectTrack(next);
  };

  const handleVoteTrack = (trackId: string) => {
    setTracks((prev) =>
      prev.map((t) =>
        t.id === trackId
          ? { ...t, userVoted: !t.userVoted, votes: t.userVoted ? t.votes - 1 : t.votes + 1 }
          : t
      )
    );
    audioEngine.playChime(523.25);
  };

  const handleAddTrack = (title: string, artist: string, phase: Track['phase']) => {
    const newTrack: Track = {
      id: `t-${Date.now()}`,
      title,
      artist,
      bpm: 120,
      phase,
      duration: '3:12',
      queuedBy: profile.name,
      votes: 1,
      userVoted: true,
      accent: '#D9FF66',
      baseFreq: 329.63,
      moodNote: 'Fresh guest drop on the live aux queue.',
    };
    setTracks((prev) => [...prev, newTrack]);
    showToast(`Added "${title}" to the aux`);
  };

  const handleToggleTag = (tag: VibeTag) => {
    setProfile((prev) => {
      const exists = prev.selectedTags.includes(tag);
      const next = exists
        ? prev.selectedTags.filter((t) => t !== tag)
        : [...prev.selectedTags, tag];
      return { ...prev, selectedTags: next };
    });
  };

  const handleCheckInRoom = (roomId: string) => {
    const room = INITIAL_ROOMS.find((r) => r.id === roomId);
    setProfile((prev) => ({ ...prev, roomId }));
    audioEngine.playChime(440);
    if (room) showToast(`Checked in to ${room.name}`);
  };

  const handleToggleChecklist = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (!item.claimedBy) {
          showToast(`You claimed ${item.label}`);
          return { ...item, claimedBy: profile.name };
        }
        if (item.claimedBy === profile.name) {
          return { ...item, claimedBy: undefined };
        }
        showToast(`${item.claimedBy} already has ${item.label}`);
        return item;
      })
    );
  };

  const handleWaveGuest = (guest: Guest) => {
    showToast(`Waved at ${guest.name} ${guest.statusEmoji}`);
    setPings((prev) => [
      {
        id: `p-${Date.now()}`,
        title: `You waved at ${guest.name}`,
        subtitle: `Sent to ${guest.roomLabel}`,
        time: 'now',
        avatar: guest.avatar,
        unread: true,
        actionTab: 'chat',
      },
      ...prev,
    ]);
  };

  const formatTime = () =>
    new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  const handleSendMessage = (text: string) => {
    const newMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      senderId: 'self',
      senderName: profile.name,
      avatar: profile.avatar,
      time: formatTime(),
      type: 'text',
      text,
      reactions: [],
      isSelf: true,
    };
    setMessages((prev) => [...prev, newMsg]);
    audioEngine.playChime(587.33);

    // Friendly simulated reply from a guest
    window.setTimeout(() => {
      const pick = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];
      setMessages((prev) => [
        ...prev,
        {
          id: `m-r-${Date.now()}`,
          senderId: pick.sender.id,
          senderName: pick.sender.name,
          senderAge: pick.sender.age,
          avatar: pick.sender.avatar,
          time: formatTime(),
          type: 'text',
          text: pick.text,
          reactions: [{ emoji: '🔥', count: 1 }],
        },
      ]);
      if (activeTab !== 'chat') setUnreadChat((c) => c + 1);
    }, 1100);
  };

  const handleSendVoiceNote = () => {
    setMessages((prev) => [
      ...prev,
      {
        id: `m-v-${Date.now()}`,
        senderId: 'self',
        senderName: profile.name,
        avatar: profile.avatar,
        time: formatTime(),
        type: 'voice',
        text: 'Quick voice ping',
        voiceDuration: '0:08',
        voiceFreq: 349.23,
        reactions: [{ emoji: '🎧', count: 1 }],
        isSelf: true,
      },
    ]);
    audioEngine.playChime(659.25);
    showToast('Voice note dropped in chat');
  };

  const handleReactMessage = (msgId: string, emoji: string) => {
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== msgId) return m;
        const existing = m.reactions.find((r) => r.emoji === emoji);
        if (existing) {
          return {
            ...m,
            reactions: m.reactions.map((r) =>
              r.emoji === emoji
                ? { ...r, reacted: !r.reacted, count: r.reacted ? r.count - 1 : r.count + 1 }
                : r
            ),
          };
        }
        return {
          ...m,
          reactions: [...m.reactions, { emoji, count: 1, reacted: true }],
        };
      })
    );
  };

  const handleLikePhoto = (id: string) => {
    setPhotos((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handleAddPhoto = (image: string, caption: string, filterClass: string) => {
    const roomName = INITIAL_ROOMS.find((r) => r.id === profile.roomId)?.name || 'Rooftop';
    const next: PolaroidPhoto = {
      id: `ph-${Date.now()}`,
      image,
      caption,
      author: profile.name,
      authorAvatar: profile.avatar,
      roomLabel: roomName,
      timestamp: formatTime(),
      likes: 1,
      liked: true,
      tilt: Number((Math.random() * 5 - 2.5).toFixed(1)),
      filterClass,
    };
    setPhotos((prev) => [next, ...prev]);
    showToast('Developed & pinned to the wall!');
  };

  const handleChangeTab = (tab: TabId) => {
    setActiveTab(tab);
    if (tab === 'chat') setUnreadChat(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const unreadPings = pings.filter((p) => p.unread).length;

  return (
    <div className="min-h-screen plum-canvas text-white relative">
      {/* Main responsive shell: full mobile feel + spacious editorial desktop bento */}
      <main className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6 sm:pt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            {activeTab === 'home' && (
              <HomeView
                profile={profile}
                guests={INITIAL_GUESTS}
                rooms={INITIAL_ROOMS}
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                onTogglePlay={handleTogglePlay}
                onToggleTag={handleToggleTag}
                checklist={checklist}
                onToggleChecklist={handleToggleChecklist}
                onOpenScanner={() => setShowScanner(true)}
                onOpenInvite={() => setShowInvite(true)}
                onOpenPings={() => setShowPings(true)}
                onOpenOnboarding={() => setShowOnboarding(true)}
                onNavigate={handleChangeTab}
                onCheckInRoom={handleCheckInRoom}
                unreadPings={unreadPings}
                vibeResult={vibeResult}
                onToast={showToast}
              />
            )}

            {activeTab === 'aux' && (
              <AuxView
                tracks={tracks}
                currentTrackId={currentTrackId}
                isPlaying={isPlaying}
                onSelectTrack={handleSelectTrack}
                onTogglePlay={handleTogglePlay}
                onSkip={handleSkipTrack}
                onVote={handleVoteTrack}
                onAddTrack={handleAddTrack}
              />
            )}

            {activeTab === 'crowd' && (
              <CrowdView
                guests={INITIAL_GUESTS}
                selectedTags={profile.selectedTags}
                quizAnswers={quizAnswers}
                onAnswerQuiz={(qId, val) =>
                  setQuizAnswers((prev) => ({ ...prev, [qId]: val }))
                }
                onWaveGuest={handleWaveGuest}
              />
            )}

            {activeTab === 'chat' && (
              <ChatView
                messages={messages}
                onSendMessage={handleSendMessage}
                onSendVoiceNote={handleSendVoiceNote}
                onReactMessage={handleReactMessage}
              />
            )}

            {activeTab === 'dump' && (
              <DumpView
                photos={photos}
                onLikePhoto={handleLikePhoto}
                onAddPhoto={handleAddPhoto}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom floating pill dock directly honoring Image 1 */}
      <FloatingDock
        activeTab={activeTab}
        onChange={handleChangeTab}
        unreadChat={unreadChat}
        isPlaying={isPlaying}
      />

      {/* Modals & Sheets */}
      <OnboardingOverlay
        open={showOnboarding}
        initialName={profile.name}
        onComplete={(name, vibeEmoji) => {
          setProfile((p) => ({ ...p, name, vibeEmoji }));
          setShowOnboarding(false);
          showToast(`Welcome to afters, ${name} ${vibeEmoji}`);
        }}
        onClose={() => setShowOnboarding(false)}
      />

      <VibeScannerModal
        open={showScanner}
        onClose={() => setShowScanner(false)}
        currentResult={vibeResult}
        onResult={(res) => setVibeResult(res)}
        onJumpToRoom={(roomId) => {
          handleCheckInRoom(roomId);
          setActiveTab('home');
        }}
      />

      <InviteModal
        open={showInvite}
        onClose={() => setShowInvite(false)}
        onToast={showToast}
      />

      <PingsDrawer
        open={showPings}
        pings={pings}
        onClose={() => setShowPings(false)}
        onSelectPing={(tab) => tab && handleChangeTab(tab)}
        onMarkAllRead={() =>
          setPings((prev) => prev.map((p) => ({ ...p, unread: false })))
        }
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.94 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-[60] rounded-full bg-[#171124]/95 border border-[#D9FF66]/60 px-4 py-2 text-xs font-extrabold text-[#D9FF66] shadow-2xl whitespace-nowrap"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
