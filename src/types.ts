export type TabId = 'home' | 'aux' | 'crowd' | 'chat' | 'dump';

export type VibeTag =
  | 'Rooftop'
  | 'Vinyl'
  | 'Karaoke'
  | 'Mocktails'
  | 'Late night'
  | 'Board games'
  | 'Photo dump'
  | 'Cooking'
  | 'Dancing'
  | 'Chill';

export interface Guest {
  id: string;
  name: string;
  age: number;
  handle: string;
  avatar: string;
  photo: string;
  role?: 'Host' | 'DJ' | 'Guest';
  roomId: string;
  roomLabel: string;
  distanceLabel: string;
  bio: string;
  vibeTags: VibeTag[];
  baseMatch: number;
  voiceLabel: string;
  voiceDuration: string;
  voiceFreq: number;
  statusEmoji: string;
  energyScore: number; // 1..5 for quiz matching
  socialScore: number; // 1..5 for quiz matching
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  phase: 'Warmup' | 'Pre-game' | 'Peak' | 'Late Night' | '3AM';
  duration: string;
  queuedBy: string;
  votes: number;
  userVoted?: boolean;
  accent: string;
  baseFreq: number;
  moodNote: string;
}

export interface Room {
  id: string;
  name: string;
  floor: string;
  vibe: string;
  energy: number;
  image: string;
  nowPlaying: string;
  baseGuests: number;
  accent: string;
  tag: VibeTag;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAge?: number;
  avatar: string;
  time: string;
  type: 'text' | 'voice' | 'system';
  text?: string;
  voiceDuration?: string;
  voiceFreq?: number;
  reactions: { emoji: string; count: number; reacted?: boolean }[];
  isSelf?: boolean;
}

export interface PolaroidPhoto {
  id: string;
  image: string;
  caption: string;
  author: string;
  authorAvatar: string;
  roomLabel: string;
  timestamp: string;
  likes: number;
  liked?: boolean;
  tilt: number;
  filterClass?: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  emoji: string;
  claimedBy?: string;
  category: 'Drinks' | 'Snacks' | 'Vibe';
}

export interface NotificationPing {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  avatar: string;
  unread: boolean;
  actionTab?: TabId;
}

export interface VibeResult {
  energyTier: string;
  socialBattery: string;
  drinkMatch: string;
  auraLabel: string;
  recommendedRoomId: string;
  recommendedRoomName: string;
  recommendedTrackId: string;
  summary: string;
}

export interface UserProfile {
  name: string;
  handle: string;
  avatar: string;
  vibeEmoji: string;
  roomId: string;
  selectedTags: VibeTag[];
}
