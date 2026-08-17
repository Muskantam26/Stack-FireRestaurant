import React, { useRef, useEffect, useState } from 'react';
import videoBurger from '../assets/Video1Burger.mp4';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

export function VideoPlayer({
  className = '',
  poster = '/burger_hero_realistic.png',
  showControls = true,
  badgeText = 'KITCHEN LIVE SHOT',
  title = 'SMOKED HARDWOOD FLAME & ARTISANAL DOUGH',
  subtitle = 'WATCH IT COME TOGETHER'
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((err) => {
            console.log('Autoplay prevented or buffering:', err);
            setIsPlaying(false);
          });
      }
    }
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <div className={`relative rounded-3xl overflow-hidden shadow-2xl bg-[#1D1714] border-2 border-[#D99A45]/30 group ${className}`}>
      {/* Background Poster Image Fallback until video renders */}
      <img
        src={poster}
        alt="Restaurant Burger Background"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
          isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      />

      {/* Video Element */}
      <video
        ref={videoRef}
        src={videoBurger}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onLoadedData={() => setIsLoaded(true)}
        onCanPlay={() => {
          setIsLoaded(true);
          if (videoRef.current) {
            videoRef.current.play().catch(() => {});
          }
        }}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
      />

      {/* Gradient Overlays for Aesthetic Look */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#211A16]/85 via-transparent to-[#211A16]/40 pointer-events-none" />

      {/* Badge Overlay */}
      {badgeText && (
        <div className="absolute top-6 left-6 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#211A16]/80 backdrop-blur-md border border-[#FFFDF8]/20 text-xs text-[#FFFDF8] font-bold tracking-widest uppercase">
          <span className="w-2.5 h-2.5 rounded-full bg-[#C85C32] animate-ping" />
          <span>{badgeText}</span>
        </div>
      )}

      {/* Interactive Controls Overlay */}
      {showControls && (
        <div className="absolute top-6 right-6 flex items-center gap-2 z-20">
          <button
            onClick={toggleMute}
            className="p-2.5 rounded-full bg-[#211A16]/80 backdrop-blur-md border border-[#FFFDF8]/20 text-white hover:bg-[#C85C32] transition-all shadow-md"
            aria-label="Toggle Sound"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#D99A45]" />}
          </button>
          <button
            onClick={togglePlay}
            className="p-2.5 rounded-full bg-[#211A16]/80 backdrop-blur-md border border-[#FFFDF8]/20 text-white hover:bg-[#C85C32] transition-all shadow-md"
            aria-label="Toggle Play"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
        </div>
      )}

      {/* Bottom Floating Typography */}
      {(title || subtitle) && (
        <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[#FFFDF8] z-20 pointer-events-none">
          <div>
            {subtitle && (
              <span className="text-[10px] font-bold tracking-[0.25em] text-[#D99A45] uppercase block mb-1">
                {subtitle}
              </span>
            )}
            {title && (
              <h3 className="font-serif text-xl sm:text-2xl font-bold leading-tight">
                {title}
              </h3>
            )}
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FFFDF8]/15 backdrop-blur-sm text-xs font-semibold text-[#FFFDF8]/90">
            <span>HD CINEMATIC QUALITY</span>
          </div>
        </div>
      )}
    </div>
  );
}
