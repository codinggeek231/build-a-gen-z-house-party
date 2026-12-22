import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Mic, Pause, Play, Send } from 'lucide-react';
import { QUICK_REPLIES } from '../data/partyData';
import { audioEngine } from '../lib/audio';
import { ChatMessage } from '../types';

interface ChatViewProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onSendVoiceNote: () => void;
  onReactMessage: (msgId: string, emoji: string) => void;
}

const WAVE_BARS = [24, 48, 72, 42, 85, 62, 95, 50, 76, 36, 68, 88, 52, 40, 78, 58, 30, 64, 44, 28];

export const ChatView: React.FC<ChatViewProps> = ({
  messages,
  onSendMessage,
  onSendVoiceNote,
  onReactMessage,
}) => {
  const [draft, setDraft] = useState('');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onSendMessage(draft.trim());
    setDraft('');
  };

  const toggleVoice = (msg: ChatMessage) => {
    if (playingId === msg.id) {
      audioEngine.stop();
      setPlayingId(null);
      return;
    }
    setPlayingId(msg.id);
    audioEngine.playVoicePreview(`chat-${msg.id}`, msg.voiceFreq || 320, () => {
      setPlayingId(null);
    });
  };

  return (
    <div className="flex flex-col pb-28 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Group Chat
          </h1>
          <p className="text-xs sm:text-sm text-white/65 mt-0.5">
            Live party feed • drop updates, voice notes & reactions.
          </p>
        </div>
        <span className="rounded-full bg-[#372378] border border-white/15 px-3 py-1.5 text-xs font-bold text-[#D9FF66]">
          4 active now
        </span>
      </div>

      {/* Main chat container styled directly after Image 2 deep grape + acid lime bubbles */}
      <div className="rounded-[36px] bg-[#2D1C6B] border border-white/12 p-4 sm:p-6 shadow-soft space-y-5 relative overflow-hidden">
        {/* Decorative floating coral heart like Image 2 */}
        <Heart className="pointer-events-none absolute -top-2 right-6 w-16 h-16 fill-[#FF4D73] text-[#FF4D73] opacity-90 rotate-12" />

        <div className="relative z-10 space-y-4 max-h-[52vh] sm:max-h-[500px] overflow-y-auto pr-1 no-scrollbar">
          {messages.map((msg) => {
            const isVoice = msg.type === 'voice';
            const isPlaying = playingId === msg.id;

            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-col ${msg.isSelf ? 'items-end' : 'items-start'}`}
              >
                {!msg.isSelf && (
                  <div className="flex items-center gap-2 mb-1.5">
                    <img
                      src={msg.avatar}
                      alt={msg.senderName}
                      className="h-8 w-8 rounded-full object-cover border border-white/30"
                    />
                    <div className="leading-tight">
                      <span className="text-xs font-extrabold text-white">
                        {msg.senderName}
                        {msg.senderAge ? `, ${msg.senderAge}` : ''}
                      </span>
                      <span className="ml-2 text-[10px] text-white/50">{msg.time}</span>
                    </div>
                  </div>
                )}

                {isVoice ? (
                  <div
                    className={`w-full max-w-[300px] rounded-[24px] p-3 flex items-center gap-3 shadow-lg ${
                      msg.isSelf
                        ? 'bg-[#4958F2] text-white'
                        : 'bg-[#3C288A] border border-white/10 text-white'
                    }`}
                  >
                    <button
                      onClick={() => toggleVoice(msg)}
                      className="h-11 w-11 shrink-0 rounded-full bg-[#D9FF66] text-[#171124] flex items-center justify-center shadow-lime transition-transform active:scale-90"
                      aria-label={isPlaying ? 'Pause voice note' : 'Play voice note'}
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4 fill-[#171124]" />
                      ) : (
                        <Play className="w-4 h-4 ml-0.5 fill-[#171124]" />
                      )}
                    </button>
                    <div className="flex-1">
                      <div className="flex items-center gap-[3px] h-7">
                        {WAVE_BARS.map((h, i) => (
                          <span
                            key={i}
                            className={`w-[3px] rounded-full transition-all ${
                              isPlaying
                                ? 'bg-[#D9FF66] eq-bar'
                                : i % 3 === 0
                                ? 'bg-[#FF638A]'
                                : 'bg-[#B8A3FF]'
                            }`}
                            style={{
                              height: `${isPlaying ? h : Math.max(25, h * 0.65)}%`,
                              animationDelay: `${(i % 5) * 0.1}s`,
                            }}
                          />
                        ))}
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[10px] text-white/65">
                        <span className="truncate pr-2">{msg.text || 'Voice note'}</span>
                        <span className="font-mono">{msg.voiceDuration || '0:12'}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    className={`max-w-[85%] sm:max-w-[72%] rounded-[24px] px-4 py-3 text-sm font-semibold leading-snug shadow-md ${
                      msg.isSelf
                        ? 'bg-[#4958F2] text-white rounded-br-md'
                        : 'bg-[#D9FF66] text-[#171124] rounded-bl-md'
                    }`}
                  >
                    {msg.text}
                    {msg.isSelf && (
                      <div className="mt-1 text-[10px] text-white/65 text-right">{msg.time}</div>
                    )}
                  </div>
                )}

                {/* Reaction chips */}
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  {msg.reactions.map((r) => (
                    <button
                      key={r.emoji}
                      onClick={() => onReactMessage(msg.id, r.emoji)}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold flex items-center gap-1 transition-transform active:scale-90 ${
                        r.reacted
                          ? 'bg-[#FF4D73] text-white'
                          : 'bg-white/10 text-white/85 hover:bg-white/20'
                      }`}
                    >
                      <span>{r.emoji}</span>
                      <span>{r.count}</span>
                    </button>
                  ))}
                  {!msg.isSelf && (
                    <button
                      onClick={() => onReactMessage(msg.id, '🔥')}
                      className="rounded-full px-2 py-0.5 text-[11px] bg-white/5 text-white/50 hover:text-white hover:bg-white/15 transition-colors"
                      title="React with fire"
                    >
                      +🔥
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Quick replies rail */}
        <div className="relative z-10 flex gap-2 overflow-x-auto no-scrollbar pt-1">
          {QUICK_REPLIES.map((qr) => (
            <button
              key={qr}
              onClick={() => onSendMessage(qr)}
              className="shrink-0 rounded-full bg-white/10 hover:bg-[#D9FF66] hover:text-[#171124] border border-white/20 px-3.5 py-1.5 text-xs font-bold text-white transition-colors"
            >
              {qr}
            </button>
          ))}
        </div>

        {/* Composer inspired by Image 2 pill bar */}
        <form onSubmit={handleSubmit} className="relative z-10 flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={onSendVoiceNote}
            className="h-12 w-12 shrink-0 rounded-full bg-[#FF4D73] hover:bg-[#FF638A] text-white flex items-center justify-center shadow-lg transition-transform active:scale-90"
            title="Drop a quick voice note"
            aria-label="Send voice note"
          >
            <Mic className="w-5 h-5" />
          </button>

          <div className="flex-1 flex items-center rounded-full bg-[#1C1242] border border-white/15 pl-4 pr-1.5 h-12">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type something..."
              className="w-full bg-transparent text-sm text-white placeholder:text-white/45 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className="h-9 w-9 shrink-0 rounded-full bg-[#D9FF66] text-[#171124] flex items-center justify-center disabled:opacity-40 transition-transform active:scale-90"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
