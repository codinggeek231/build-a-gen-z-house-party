import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Link2, QrCode, X } from 'lucide-react';
import { PARTY_META } from '../data/partyData';
import { NotificationPing, TabId } from '../types';
import { SparkleMark } from './SparkleMark';

interface InviteModalProps {
  open: boolean;
  onClose: () => void;
  onToast: (msg: string) => void;
}

export const InviteModal: React.FC<InviteModalProps> = ({ open, onClose, onToast }) => {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const shareText = `Pull up to ${PARTY_META.brand}! ${PARTY_META.title} — Door code: ${PARTY_META.doorCode}`;

  const copyLink = () => {
    navigator.clipboard?.writeText(shareText).catch(() => {});
    setCopied(true);
    onToast('Invite text & door code copied!');
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-md p-0 sm:p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full sm:max-w-sm rounded-t-[36px] sm:rounded-[36px] bg-[#D9FF66] text-[#171124] p-6 shadow-2xl space-y-5"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-display text-lg font-extrabold">
              <SparkleMark size={18} />
              Invite Pass
            </div>
            <button
              onClick={onClose}
              className="h-9 w-9 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="rounded-[28px] bg-[#171124] text-white p-5 text-center space-y-3 shadow-xl">
            <div className="mx-auto h-32 w-32 rounded-2xl bg-white p-3 flex flex-col items-center justify-center text-[#171124]">
              <QrCode className="w-20 h-20" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-white/55">
                Door Code
              </div>
              <div className="font-mono text-3xl font-bold tracking-[0.2em] text-[#D9FF66]">
                {PARTY_META.doorCode}
              </div>
            </div>
            <div className="text-xs text-white/70">{PARTY_META.addressHint}</div>
          </div>

          <button
            onClick={copyLink}
            className="w-full h-13 py-3.5 rounded-full bg-[#171124] text-white font-extrabold text-sm flex items-center justify-center gap-2 hover:bg-[#2A2042] transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#D9FF66]" /> Copied invite!
              </>
            ) : (
              <>
                <Link2 className="w-4 h-4" /> Copy invite & door code
              </>
            )}
          </button>

          <button
            onClick={() => {
              navigator.clipboard?.writeText(PARTY_META.wifiPass).catch(() => {});
              onToast(`Wi-Fi password "${PARTY_META.wifiPass}" copied`);
            }}
            className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-[#171124]/75 hover:text-[#171124]"
          >
            <Copy className="w-3.5 h-3.5" />
            Copy Wi-Fi ({PARTY_META.wifiName})
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

interface PingsDrawerProps {
  open: boolean;
  pings: NotificationPing[];
  onClose: () => void;
  onSelectPing: (tab?: TabId) => void;
  onMarkAllRead: () => void;
}

export const PingsDrawer: React.FC<PingsDrawerProps> = ({
  open,
  pings,
  onClose,
  onSelectPing,
  onMarkAllRead,
}) => {
  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-md p-0 sm:p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full sm:max-w-md rounded-t-[36px] sm:rounded-[36px] bg-[#211936] border border-white/15 p-6 text-white space-y-4 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-2xl font-extrabold">Party pings</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={onMarkAllRead}
                className="text-xs font-bold text-[#D9FF66] hover:underline"
              >
                Mark read
              </button>
              <button
                onClick={onClose}
                className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {pings.map((ping) => (
              <button
                key={ping.id}
                onClick={() => {
                  onSelectPing(ping.actionTab);
                  onClose();
                }}
                className="w-full flex items-center gap-3 rounded-2xl bg-[#2E234A] hover:bg-[#3A2D5D] p-3 text-left transition-colors border border-white/10"
              >
                <img
                  src={ping.avatar}
                  alt=""
                  className="h-11 w-11 rounded-full object-cover border border-white/25"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-extrabold truncate">{ping.title}</div>
                  <div className="text-[11px] text-white/65 truncate">{ping.subtitle}</div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="text-[10px] font-mono text-white/50">{ping.time}</span>
                  {ping.unread && <span className="h-2.5 w-2.5 rounded-full bg-[#D9FF66]" />}
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
