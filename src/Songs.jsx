import React, { useState, useRef, useEffect } from "react";

const songs = [
  { title: "kadhal cricket", file: "kadhal cricket.mp3", duration: "3:45" },
  { title: "Kedacha Neram Ellam Kattikittu Irukkanum", file: "Kedacha Neram Ellam Kattikittu Irukkanum.mp3", duration: "4:12" },
  { title: "muruga muruga", file: "muruga muruga.mp3", duration: "5:01" },
  { title: "namo song", file: "namo song.mp3", duration: "2:58" },
  { title: "ondra-iranda", file: "ondra-iranda.mp3", duration: "3:36" },
  { title: "sasti-kavasam", file: "sasti-kavasam.mp3", duration: "4:44" },
  { title: "varniga voice-1", file: "varniga voice-1.mp3", duration: "3:15" },
  { title: "vaseegara", file: "vaseegara.mp3", duration: "4:20" },
  { title: "venmathi", file: "venmathi.mp3", duration: "3:59" },
  { title: "voice 3", file: "voice 3.mp3", duration: "2:50" },
  { title: "voice-2", file: "voice-2.mp3", duration: "3:30" },
];

const Songs = () => {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [flyingHearts, setFlyingHearts] = useState([]);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(70);
  const [showVolume, setShowVolume] = useState(false);
  const audioRef = useRef(new Audio());

  const playPause = (song) => {
    if (currentSong === song.file) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    } else {
      audioRef.current.pause();
      audioRef.current = new Audio(`/${song.file}`);
      audioRef.current.volume = volume / 100;
      audioRef.current.play();
      setCurrentSong(song.file);
      setIsPlaying(true);
    }
  };

  const toggleFavorite = (file, e) => {
    setFavorites((prev) =>
      prev.includes(file) ? prev.filter((s) => s !== file) : [...prev, file]
    );

    const rect = e.target.getBoundingClientRect();
    const newHeart = {
      id: Date.now(),
      left: rect.left + rect.width / 2,
      top: rect.top,
    };

    setFlyingHearts((prev) => [...prev, newHeart]);

    setTimeout(() => {
      setFlyingHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 2500);
  };

  const handleVolumeChange = (e) => {
    const newVolume = e.target.value;
    setVolume(newVolume);
    audioRef.current.volume = newVolume / 100;
  };

  const goBack = () => {
    window.history.back();
  };

  useEffect(() => {
    const audio = audioRef.current;
    
    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    
    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    
    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
    };
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: "'Poppins', sans-serif",
        background: "#000",
        position: "relative",
        overflow: "hidden",
        padding: "20px",
        paddingTop: "100px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800&display=swap');

        * {
          box-sizing: border-box;
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes rotateReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        @keyframes wave {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes moveBlobs {
          0%, 100% { 
            transform: translate(0, 0) scale(1);
          }
          33% { 
            transform: translate(30px, -50px) scale(1.1);
          }
          66% { 
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) translateX(0px);
          }
          50% { 
            transform: translateY(-30px) translateX(30px);
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-100px) rotateY(-90deg);
          }
          to {
            opacity: 1;
            transform: translateX(0) rotateY(0deg);
          }
        }

        @keyframes flyUp {
          0% { transform: translateY(0) scale(1) rotate(0deg); opacity: 1; }
          50% { transform: translateY(-150px) scale(2) rotate(180deg); opacity: 0.8; }
          100% { transform: translateY(-300px) scale(0.3) rotate(360deg); opacity: 0; }
        }

        @keyframes musicBars {
          0%, 100% { height: 10px; }
          50% { height: 30px; }
        }

        @keyframes vinyl {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes stars {
          0% { transform: translateY(0); }
          100% { transform: translateY(-2000px); }
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        @keyframes waveMove {
          0% { transform: translateX(0) translateZ(0) scaleY(1); }
          50% { transform: translateX(-25%) translateZ(0) scaleY(0.8); }
          100% { transform: translateX(-50%) translateZ(0) scaleY(1); }
        }

        /* BACKGROUND STYLES */
        .bg-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 0;
        }

        .gradient-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.6;
          animation: moveBlobs 20s ease-in-out infinite;
        }

        .orb-1 {
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, #ff006e, transparent);
          top: -10%;
          left: -10%;
          animation-delay: 0s;
        }

        .orb-2 {
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, #8338ec, transparent);
          top: 50%;
          right: -15%;
          animation-delay: -7s;
        }

        .orb-3 {
          width: 450px;
          height: 450px;
          background: radial-gradient(circle, #3a86ff, transparent);
          bottom: -10%;
          left: 30%;
          animation-delay: -14s;
        }

        .orb-4 {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, #fb5607, transparent);
          top: 20%;
          left: 40%;
          animation-delay: -3s;
        }

        .orb-5 {
          width: 350px;
          height: 350px;
          background: radial-gradient(circle, #ffbe0b, transparent);
          bottom: 20%;
          right: 25%;
          animation-delay: -10s;
        }

        .grid-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
            linear-gradient(rgba(255, 0, 110, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(131, 56, 236, 0.1) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: float 20s ease-in-out infinite;
        }

        .stars {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 200%;
          background-image: 
            radial-gradient(2px 2px at 20% 30%, white, transparent),
            radial-gradient(2px 2px at 60% 70%, white, transparent),
            radial-gradient(1px 1px at 50% 50%, white, transparent),
            radial-gradient(1px 1px at 80% 10%, white, transparent),
            radial-gradient(2px 2px at 90% 60%, white, transparent),
            radial-gradient(1px 1px at 33% 80%, white, transparent),
            radial-gradient(1px 1px at 15% 60%, white, transparent);
          background-size: 200% 200%;
          animation: stars 100s linear infinite, twinkle 3s ease-in-out infinite;
          opacity: 0.5;
        }

        .wave {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 200%;
          height: 150px;
          background: linear-gradient(to right, 
            rgba(255, 0, 110, 0.1), 
            rgba(131, 56, 236, 0.1),
            rgba(58, 134, 255, 0.1),
            rgba(255, 0, 110, 0.1)
          );
          animation: waveMove 15s linear infinite;
        }

        .wave:nth-child(2) {
          bottom: 10px;
          animation-duration: 20s;
          animation-delay: -5s;
          opacity: 0.5;
        }

        .wave:nth-child(3) {
          bottom: 20px;
          animation-duration: 25s;
          animation-delay: -10s;
          opacity: 0.3;
        }

        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: linear-gradient(45deg, #ff006e, #8338ec);
          border-radius: 50%;
          box-shadow: 0 0 10px currentColor;
          animation: float 8s ease-in-out infinite;
        }

        .light-beam {
          position: absolute;
          width: 2px;
          height: 100%;
          background: linear-gradient(to bottom, 
            transparent, 
            rgba(255, 0, 110, 0.3) 50%, 
            transparent
          );
          animation: float 12s ease-in-out infinite;
          opacity: 0.4;
        }

        .flying-heart {
          position: fixed;
          font-size: 32px;
          animation: flyUp 2.5s ease-out forwards;
          pointer-events: none;
          z-index: 999;
          filter: drop-shadow(0 0 15px rgba(255, 0, 100, 0.9));
        }

        .song-card {
          animation: slideIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
          overflow: hidden;
        }

        .song-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          transition: left 0.5s;
        }

        .song-card:hover::before {
          left: 100%;
        }

        .song-card:hover {
          transform: translateX(10px) scale(1.03);
          box-shadow: 
            -10px 0 40px rgba(255, 0, 110, 0.4),
            10px 0 40px rgba(131, 56, 236, 0.4) !important;
        }

        .playing-card {
          background: linear-gradient(135deg, 
            rgba(255, 0, 110, 0.15) 0%,
            rgba(131, 56, 236, 0.15) 50%,
            rgba(58, 134, 255, 0.15) 100%) !important;
          border: 2px solid rgba(255, 0, 110, 0.5) !important;
          box-shadow: 
            0 0 30px rgba(255, 0, 110, 0.5),
            0 0 60px rgba(131, 56, 236, 0.3),
            inset 0 0 20px rgba(255, 255, 255, 0.05) !important;
        }

        .vinyl-disc {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: radial-gradient(circle, #1a1a1a 30%, #ff006e 31%, #ff006e 32%, #000 33%);
          border: 2px solid #ff006e;
          position: relative;
          box-shadow: 0 0 20px rgba(255, 0, 110, 0.6);
          flex-shrink: 0;
        }

        .vinyl-disc::after {
          content: '';
          position: absolute;
          width: 10px;
          height: 10px;
          background: #8338ec;
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          box-shadow: 0 0 10px #8338ec;
        }

        .vinyl-spinning {
          animation: vinyl 3s linear infinite;
        }

        .music-bars {
          display: flex;
          gap: 3px;
          align-items: center;
          height: 30px;
        }

        .music-bar {
          width: 3px;
          background: linear-gradient(to top, #ff006e, #8338ec, #3a86ff);
          border-radius: 3px;
          animation: musicBars 0.6s ease-in-out infinite;
        }

        .music-bar:nth-child(2) { animation-delay: 0.1s; }
        .music-bar:nth-child(3) { animation-delay: 0.2s; }
        .music-bar:nth-child(4) { animation-delay: 0.3s; }
        .music-bar:nth-child(5) { animation-delay: 0.4s; }

        /* CLEAN TITLE STYLE */
        .clean-title {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: 56px;
          text-align: center;
          color: #ffffff;
          margin-bottom: 50px;
          letter-spacing: 2px;
          text-shadow: 
            0 2px 10px rgba(255, 0, 110, 0.5),
            0 4px 20px rgba(131, 56, 236, 0.3);
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }

        .neon-button {
          position: relative;
          transition: all 0.3s ease;
          border: 2px solid;
        }

        .neon-button::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: inherit;
          padding: 2px;
          background: linear-gradient(45deg, #ff006e, #8338ec, #3a86ff);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .neon-button:hover::before {
          opacity: 1;
        }

        .neon-button:hover {
          transform: scale(1.1);
          box-shadow: 0 0 25px currentColor;
        }

        .neon-button:active {
          transform: scale(0.95);
        }

        .progress-container {
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          overflow: hidden;
          position: relative;
        }

        .progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #ff006e, #8338ec, #3a86ff);
          border-radius: 10px;
          position: relative;
          box-shadow: 0 0 15px rgba(255, 0, 110, 0.8);
          transition: width 0.3s ease;
        }

        .progress-bar::after {
          content: '';
          position: absolute;
          top: 50%;
          right: 0;
          width: 12px;
          height: 12px;
          background: #fff;
          border-radius: 50%;
          transform: translate(50%, -50%);
          box-shadow: 0 0 10px #fff, 0 0 20px #ff006e;
        }

        .volume-slider {
          -webkit-appearance: none;
          width: 100px;
          height: 6px;
          border-radius: 5px;
          background: rgba(255, 255, 255, 0.2);
          outline: none;
          transition: all 0.3s;
        }

        .volume-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ff006e, #8338ec);
          cursor: pointer;
          box-shadow: 0 0 10px rgba(255, 0, 110, 0.8);
          transition: all 0.3s;
        }

        .volume-slider::-webkit-slider-thumb:hover {
          transform: scale(1.3);
          box-shadow: 0 0 20px rgba(255, 0, 110, 1);
        }

        .volume-slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ff006e, #8338ec);
          cursor: pointer;
          box-shadow: 0 0 10px rgba(255, 0, 110, 0.8);
          border: none;
        }

        .floating-icon {
          position: fixed;
          pointer-events: none;
          opacity: 0.6;
          animation: wave 3s ease-in-out infinite;
        }

        .fixed-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 15px 20px;
          background: rgba(0, 0, 0, 0.85);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 0, 110, 0.3);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        /* RESPONSIVE STYLES */
        
        /* Large Desktop (1440px+) */
        @media (min-width: 1440px) {
          .clean-title {
            font-size: 64px;
          }
          .song-card {
            padding: 22px 30px !important;
          }
        }

        /* Desktop (1024px - 1439px) */
        @media (min-width: 1024px) and (max-width: 1439px) {
          .clean-title {
            font-size: 56px;
          }
        }

        /* Tablet (768px - 1023px) */
        @media (min-width: 768px) and (max-width: 1023px) {
          .clean-title {
            font-size: 44px;
            margin-bottom: 40px;
          }
          .song-card {
            padding: 18px 20px !important;
          }
          .vinyl-disc {
            width: 45px !important;
            height: 45px !important;
          }
          .gradient-orb {
            filter: blur(60px);
          }
          .music-bars {
            height: 25px !important;
          }
          .music-bar {
            width: 2.5px !important;
          }
        }

        /* Mobile Landscape & Large Mobile (481px - 767px) */
        @media (min-width: 481px) and (max-width: 767px) {
          .clean-title {
            font-size: 36px !important;
            margin-bottom: 30px !important;
            letter-spacing: 1px !important;
          }
          .song-card {
            gap: 12px !important;
            padding: 15px 16px !important;
            margin-bottom: 18px !important;
          }
          .vinyl-disc {
            width: 40px !important;
            height: 40px !important;
          }
          .song-card > div:nth-child(2) span {
            font-size: 14px !important;
          }
          .song-card > span {
            font-size: 13px !important;
          }
          .fixed-header {
            padding: 12px 15px !important;
          }
          .volume-slider {
            width: 80px !important;
          }
          .gradient-orb {
            filter: blur(50px);
            opacity: 0.4;
          }
          .song-card:hover {
            transform: translateX(5px) scale(1.02);
          }
          .music-bars {
            height: 22px !important;
            gap: 2px !important;
          }
          .music-bar {
            width: 2px !important;
          }
          @keyframes musicBars {
            0%, 100% { height: 8px; }
            50% { height: 22px; }
          }
          .play-button-mobile {
            font-size: 16px !important;
            padding: 10px 13px !important;
          }
          .heart-button-mobile {
            font-size: 20px !important;
            padding: 4px !important;
          }
        }

        /* Small Mobile (361px - 480px) */
        @media (min-width: 361px) and (max-width: 480px) {
          .clean-title {
            font-size: 28px !important;
            margin-bottom: 25px !important;
            letter-spacing: 0.5px !important;
            padding: 0 10px !important;
          }
          
          .song-card {
            gap: 10px !important;
            padding: 12px 14px !important;
            margin-bottom: 15px !important;
            border-radius: 20px !important;
          }
          
          .vinyl-disc {
            width: 36px !important;
            height: 36px !important;
          }
          
          .song-card > div:nth-child(2) span {
            font-size: 13px !important;
          }
          
          .song-card > span {
            font-size: 12px !important;
          }
          
          .fixed-header {
            padding: 10px 12px !important;
          }
          
          .fixed-header button {
            font-size: 14px !important;
            padding: 8px 15px !important;
          }
          
          .volume-slider {
            width: 70px !important;
          }
          
          .floating-icon {
            font-size: 25px !important;
          }
          
          .gradient-orb {
            filter: blur(40px);
            opacity: 0.3;
          }
          
          .song-card:hover {
            transform: translateX(3px) scale(1.01);
          }
          
          .progress-bar::after {
            width: 10px !important;
            height: 10px !important;
          }
          
          .music-bars {
            display: flex !important;
            height: 20px !important;
            gap: 2px !important;
          }
          .music-bar {
            width: 2px !important;
          }
          @keyframes musicBars {
            0%, 100% { height: 6px; }
            50% { height: 20px; }
          }
          
          .play-button-mobile {
            font-size: 14px !important;
            padding: 8px 11px !important;
          }
          .heart-button-mobile {
            font-size: 18px !important;
            padding: 3px !important;
          }
        }

        /* Extra Small Mobile (< 360px) */
        @media (max-width: 360px) {
          .clean-title {
            font-size: 24px !important;
            margin-bottom: 20px !important;
            letter-spacing: 0.5px !important;
            padding: 0 8px !important;
          }
          
          .song-card {
            gap: 8px !important;
            padding: 10px 12px !important;
            margin-bottom: 12px !important;
            border-radius: 18px !important;
          }
          
          .vinyl-disc {
            width: 32px !important;
            height: 32px !important;
          }
          
          .vinyl-disc::after {
            width: 8px !important;
            height: 8px !important;
          }
          
          .song-card > div:nth-child(2) span {
            font-size: 12px !important;
          }
          
          .song-card > span {
            font-size: 11px !important;
          }
          
          .fixed-header {
            padding: 8px 10px !important;
          }
          
          .fixed-header button {
            font-size: 13px !important;
            padding: 7px 12px !important;
          }
          
          .volume-slider {
            width: 60px !important;
            height: 5px !important;
          }
          
          .volume-slider::-webkit-slider-thumb {
            width: 14px !important;
            height: 14px !important;
          }
          
          .floating-icon {
            display: none;
          }
          
          .gradient-orb {
            filter: blur(35px);
            opacity: 0.25;
          }
          
          .light-beam {
            opacity: 0.2;
          }
          
          .particle {
            width: 3px !important;
            height: 3px !important;
          }
          
          .song-card:hover {
            transform: none;
            box-shadow: 0 4px 20px rgba(255, 0, 110, 0.3) !important;
          }
          
          .progress-container {
            height: 5px !important;
          }
          
          .progress-bar::after {
            width: 8px !important;
            height: 8px !important;
          }
          
          .flying-heart {
            font-size: 24px !important;
          }
          
          .music-bars {
            display: flex !important;
            height: 18px !important;
            gap: 1.5px !important;
          }
          .music-bar {
            width: 1.5px !important;
          }
          @keyframes musicBars {
            0%, 100% { height: 5px; }
            50% { height: 18px; }
          }
          
          .play-button-mobile {
            font-size: 12px !important;
            padding: 7px 9px !important;
          }
          .heart-button-mobile {
            font-size: 16px !important;
            padding: 2px !important;
          }
        }

        /* Ultra Small Mobile (< 320px) */
        @media (max-width: 319px) {
          .clean-title {
            font-size: 20px !important;
            margin-bottom: 18px !important;
          }
          
          .song-card {
            gap: 6px !important;
            padding: 8px 10px !important;
          }
          
          .vinyl-disc {
            width: 28px !important;
            height: 28px !important;
          }
          
          .song-card > div:nth-child(2) span {
            font-size: 11px !important;
          }
          
          .song-card > span {
            font-size: 10px !important;
          }
          
          .music-bars {
            height: 16px !important;
            gap: 1px !important;
          }
          .music-bar {
            width: 1.5px !important;
          }
          
          .play-button-mobile {
            font-size: 11px !important;
            padding: 6px 8px !important;
          }
          .heart-button-mobile {
            font-size: 14px !important;
          }
                    }
      `}</style>

      {/* ANIMATED BACKGROUND */}
      <div className="bg-container">
        <div className="stars"></div>
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        <div className="gradient-orb orb-4"></div>
        <div className="gradient-orb orb-5"></div>
        <div className="grid-overlay"></div>
        <div className="wave"></div>
        <div className="wave"></div>
        <div className="wave"></div>

        {[...Array(8)].map((_, i) => (
          <div
            key={`beam-${i}`}
            className="light-beam"
            style={{
              left: `${i * 12}%`,
              animationDelay: `${i * -1.5}s`,
            }}
          />
        ))}

        {[...Array(30)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${8 + Math.random() * 8}s`,
            }}
          />
        ))}
      </div>

      {/* FIXED HEADER */}
      <div className="fixed-header">
        <button
          onClick={goBack}
          className="glass-card neon-button"
          style={{
            fontSize: 16,
            padding: "10px 20px",
            borderRadius: 15,
            borderColor: "#3a86ff",
            background: "rgba(58, 134, 255, 0.1)",
            color: "#3a86ff",
            fontWeight: "bold",
            cursor: "pointer",
            border: "2px solid",
          }}
        >
          ← Back
        </button>

        <div
          className="glass-card"
          style={{
            padding: "10px 15px",
            borderRadius: 15,
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
          onMouseEnter={() => setShowVolume(true)}
          onMouseLeave={() => setShowVolume(false)}
          onClick={() => setShowVolume(!showVolume)}
        >
          <span style={{ fontSize: "20px" }}>🔊</span>
          {showVolume && (
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              className="volume-slider"
            />
          )}
        </div>
      </div>

      {/* Floating Music Icons */}
      <div className="floating-icon" style={{ top: '15%', left: '5%', animationDelay: '0s', fontSize: '40px', zIndex: 1 }}>🎵</div>
      <div className="floating-icon" style={{ top: '70%', right: '10%', animationDelay: '1s', fontSize: '35px', zIndex: 1 }}>🎶</div>
      <div className="floating-icon" style={{ bottom: '25%', left: '15%', animationDelay: '2s', fontSize: '45px', zIndex: 1 }}>🎧</div>
      <div className="floating-icon" style={{ top: '35%', right: '5%', animationDelay: '1.5s', fontSize: '38px', zIndex: 1 }}>🎸</div>

      {/* Flying Hearts */}
      {flyingHearts.map((h) => (
        <span key={h.id} className="flying-heart" style={{ left: h.left, top: h.top }}>
          ❤️
        </span>
      ))}

      <div style={{ 
        width: "100%", 
        maxWidth: "900px", 
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}>
        {/* CLEAN DECENT TITLE */}
        <h1 className="clean-title">
          🎵 Trending Beats 🎵
        </h1>

        {/* Songs List */}
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {songs.map((song, index) => (
            <li
              key={index}
              className={`song-card glass-card ${currentSong === song.file ? 'playing-card' : ''}`}
              style={{
                display: "grid",
                gridTemplateColumns: "auto 1fr auto auto auto",
                alignItems: "center",
                gap: "20px",
                marginBottom: 25,
                borderRadius: 25,
                padding: "20px 25px",
                animationDelay: `${index * 0.1}s`,
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              {/* Vinyl Disc */}
              <div className={`vinyl-disc ${currentSong === song.file && isPlaying ? 'vinyl-spinning' : ''}`}></div>

              {/* Song Info */}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: 0 }}>
                <span
                  style={{
                    fontWeight: 700,
                    color: "#fff",
                    fontSize: "18px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    textShadow: "0 0 10px rgba(255, 255, 255, 0.3)",
                  }}
                >
                  {song.title}
                </span>
                
                {currentSong === song.file && (
                  <div className="progress-container">
                    <div 
                      className="progress-bar" 
                      style={{ width: `${(currentTime / duration) * 100 || 0}%` }}
                    />
                  </div>
                )}
              </div>

              {/* Music Bars (Echo Lines) - Visible on all devices */}
              {currentSong === song.file && isPlaying && (
                <div className="music-bars">
                  <div className="music-bar"></div>
                  <div className="music-bar"></div>
                  <div className="music-bar"></div>
                  <div className="music-bar"></div>
                  <div className="music-bar"></div>
                </div>
              )}

              {/* Duration */}
              <span style={{ 
                fontSize: "15px", 
                color: "rgba(255, 255, 255, 0.6)",
                fontWeight: "600",
                fontFamily: "monospace",
              }}>
                {song.duration}
              </span>

              {/* Heart Button */}
              <button
                onClick={(e) => toggleFavorite(song.file, e)}
                className="neon-button heart-button-mobile"
                style={{
                  fontSize: 26,
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  padding: "5px",
                  borderRadius: "50%",
                  borderColor: favorites.includes(song.file) ? "#ff006e" : "rgba(255, 255, 255, 0.3)",
                  color: favorites.includes(song.file) ? "#ff006e" : "rgba(255, 255, 255, 0.4)",
                }}
              >
                {favorites.includes(song.file) ? "❤️" : "🤍"}
              </button>

              {/* Play/Pause Button */}
              <button
                onClick={() => playPause(song)}
                className="neon-button play-button-mobile"
                style={{
                  fontSize: 22,
                  padding: "15px 20px",
                  borderRadius: "50%",
                  border: "2px solid",
                  background:
                    currentSong === song.file && isPlaying
                      ? "linear-gradient(135deg, #ff006e, #8338ec)"
                      : "linear-gradient(135deg, #3a86ff, #8338ec)",
                  borderColor:
                    currentSong === song.file && isPlaying ? "#ff006e" : "#3a86ff",
                  color: "#fff",
                  cursor: "pointer",
                  boxShadow: 
                    currentSong === song.file && isPlaying
                      ? "0 0 30px rgba(255, 0, 110, 0.6)"
                      : "0 0 20px rgba(58, 134, 255, 0.4)",
                }}
              >
                {currentSong === song.file && isPlaying ? "⏸️" : "▶️"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Songs;

