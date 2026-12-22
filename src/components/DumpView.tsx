import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Heart, Sparkles, Upload } from 'lucide-react';
import { PolaroidPhoto } from '../types';

interface DumpViewProps {
  photos: PolaroidPhoto[];
  onLikePhoto: (id: string) => void;
  onAddPhoto: (imageUrl: string, caption: string, filterClass: string) => void;
}

const FILTERS = [
  { label: 'Flash', className: 'contrast-110 saturate-110' },
  { label: 'Lilac', className: 'hue-rotate-[18deg] saturate-125 brightness-105' },
  { label: 'Warm 98', className: 'sepia-[.25] contrast-115 saturate-130' },
  { label: 'Mono', className: 'grayscale contrast-125' },
];

export const DumpView: React.FC<DumpViewProps> = ({ photos, onLikePhoto, onAddPhoto }) => {
  const [caption, setCaption] = useState('');
  const [selectedFilter, setSelectedFilter] = useState(FILTERS[0]);
  const [showComposer, setShowComposer] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAddPhoto(
          reader.result,
          caption.trim() || 'caught on the disposable cam',
          selectedFilter.className
        );
        setCaption('');
        setShowComposer(false);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const dropInstantSample = () => {
    const pool = [
      './images/party-rooftop.jpg',
      './images/party-livingroom.jpg',
      './images/party-kitchen.jpg',
      './images/guest-maya.jpg',
    ];
    const picked = pool[Math.floor(Math.random() * pool.length)];
    onAddPhoto(
      picked,
      caption.trim() || 'late night flash check',
      selectedFilter.className
    );
    setCaption('');
    setShowComposer(false);
  };

  return (
    <div className="space-y-6 pb-28">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Photo Dump
          </h1>
          <p className="text-xs sm:text-sm text-white/65 mt-0.5">
            Shared disposable camera wall — {photos.length} flashes developed tonight.
          </p>
        </div>

        <button
          onClick={() => setShowComposer((s) => !s)}
          className="rounded-full bg-[#D9FF66] hover:bg-[#C7F249] text-[#171124] px-4 py-2.5 text-xs font-extrabold flex items-center gap-1.5 shadow-lime transition-transform active:scale-95"
        >
          <Camera className="w-4 h-4" />
          Snap / Upload
        </button>
      </div>

      {/* Expandable Disposable Cam Uploader */}
      {showComposer && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[32px] bg-[#301E6D] border border-white/15 p-5 shadow-soft space-y-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-extrabold text-white">
              <Sparkles className="w-4 h-4 text-[#D9FF66]" />
              Add to tonight’s roll
            </div>
            <div className="flex gap-1.5">
              {FILTERS.map((f) => (
                <button
                  key={f.label}
                  onClick={() => setSelectedFilter(f)}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                    selectedFilter.label === f.label
                      ? 'bg-[#D9FF66] text-[#171124]'
                      : 'bg-white/10 text-white/75'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a chaotic 1-line caption..."
            className="w-full h-11 rounded-2xl bg-[#1C1242] border border-white/15 px-4 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#D9FF66]"
          />

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => fileRef.current?.click()}
              className="flex-1 min-w-[150px] h-11 rounded-full bg-white text-[#171124] font-extrabold text-xs flex items-center justify-center gap-2 hover:bg-[#F3EEFF] transition-colors"
            >
              <Upload className="w-4 h-4" />
              Choose from camera roll
            </button>
            <button
              onClick={dropInstantSample}
              className="flex-1 min-w-[150px] h-11 rounded-full bg-[#FF4D73] text-white font-extrabold text-xs flex items-center justify-center gap-2 hover:bg-[#FF638A] transition-colors"
            >
              <Camera className="w-4 h-4" />
              Take flash snap
            </button>
          </div>
        </motion.div>
      )}

      {/* Polaroid Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
        {photos.map((photo) => (
          <motion.article
            key={photo.id}
            whileHover={{ rotate: 0, scale: 1.03, zIndex: 20 }}
            style={{ rotate: `${photo.tilt}deg` }}
            className="relative rounded-[26px] bg-white p-3 pb-4 shadow-[0_24px_45px_-16px_rgba(12,6,28,0.65)] text-[#171124] transition-shadow"
          >
            <div className="relative aspect-[4/5] rounded-[18px] overflow-hidden bg-[#171124] film-grain">
              <img
                src={photo.image}
                alt={photo.caption}
                className={`w-full h-full object-cover ${photo.filterClass || ''}`}
              />
              <span className="absolute top-2.5 left-2.5 rounded-full bg-[#171124]/75 backdrop-blur-md text-white px-2.5 py-0.5 text-[10px] font-bold">
                {photo.roomLabel}
              </span>
              <span className="absolute bottom-2.5 right-2.5 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#FFD166]">
                {photo.timestamp}
              </span>
            </div>

            <div className="mt-3 px-1">
              <p className="font-display text-sm font-bold leading-snug line-clamp-2 min-h-[38px]">
                {photo.caption}
              </p>
              <div className="mt-2.5 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <img
                    src={photo.authorAvatar}
                    alt={photo.author}
                    className="h-6 w-6 rounded-full object-cover border border-[#171124]/15"
                  />
                  <span className="text-[11px] font-bold text-[#171124]/70">{photo.author}</span>
                </div>
                <button
                  onClick={() => onLikePhoto(photo.id)}
                  className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold transition-transform active:scale-90 ${
                    photo.liked
                      ? 'bg-[#FF4D73] text-white'
                      : 'bg-[#F3EEFF] text-[#171124] hover:bg-[#E3D8FF]'
                  }`}
                >
                  <Heart className={`w-3 h-3 ${photo.liked ? 'fill-white' : ''}`} />
                  {photo.likes}
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};
