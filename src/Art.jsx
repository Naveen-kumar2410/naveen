// src/Art.jsx
import React, { useRef, useState, useEffect } from "react";
import { Box, Typography, useMediaQuery } from "@mui/material";
import HTMLFlipBook from "react-pageflip";
import { useNavigate } from "react-router-dom";

// Import images
import art1 from "./assets/art/art1.png";
import art2 from "./assets/art/art2.png";
import art3 from "./assets/art/art3.png";
import art4 from "./assets/art/art4.png";
import art5 from "./assets/art/art5.png";
import art6 from "./assets/art/art6.png";
import art7 from "./assets/art/art7.png";
import art8 from "./assets/art/art8.png";
import art9 from "./assets/art/art9.png";
import art10 from "./assets/art/art10.png";
import art11 from "./assets/art/art11.png";
import art12 from "./assets/art/art12.png";
import art13 from "./assets/art/art13.png";
import art14 from "./assets/art/art14.png";
import art15 from "./assets/art/art15.png";
import art16 from "./assets/art/art16.png";
import art17 from "./assets/art/art17.png";
import art18 from "./assets/art/art18.png";
import art19 from "./assets/art/art19.png";
import art20 from "./assets/art/art20.png";
import art21 from "./assets/art/art21.png";
import art22 from "./assets/art/art22.png";
import art23 from "./assets/art/art23.png";
import art24 from "./assets/art/art24.png";
import art25 from "./assets/art/art25.png";
import art26 from "./assets/art/art26.png";
import art27 from "./assets/art/art27.png";
import art28 from "./assets/art/art28.png";
import art29 from "./assets/art/art29.png";
import art30 from "./assets/art/art30.png";
import art31 from "./assets/art/art31.png";
import art32 from "./assets/art/art32.png";
import art33 from "./assets/art/art33.png";
import art34 from "./assets/art/art34.png";

// Import your drawing video
import drawing from "./assets/art/drawing.mp4";

// Album pages
const pages = [
  art2, art3, art4, art5, art6, art7, art8, art9,
  art10, art11, art12, art13, art14, art15, art16, art17,
  art18, art19, art20, art21, art22, art23, art24, art25,
  art26, art27, art28, art29, art30, art31, art32, art33, art34
];

function Art() {
  const flipBook = useRef();
  const videoRef = useRef();
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width:600px)");
  const isTablet = useMediaQuery("(max-width:900px)");
  const [opened, setOpened] = useState(false);
  const [showSmoke, setShowSmoke] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [videoPlayed, setVideoPlayed] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);

  const bookWidth = isMobile ? 260 : isTablet ? 360 : 500;
  const bookHeight = isMobile ? 360 : isTablet ? 480 : 600;

  // Effect to play video when showVideo becomes true
  useEffect(() => {
    if (showVideo && videoRef.current) {
      const timer = setTimeout(() => {
        videoRef.current.play().catch((error) => {
          console.error("Error playing video:", error);
          setIsVideoPlaying(false);
        });
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [showVideo]);

  // Auto-hide controls after 3 seconds when playing
  useEffect(() => {
    let timer;
    if (isVideoPlaying && showControls) {
      timer = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [isVideoPlaying, showControls]);

  const handleFlip = (e) => {
    const newPage = e.data;
    setCurrentPage(newPage);
    setOpened(true);

    // Trigger smoke and video only on first flip (page 0 to 1)
    if (newPage === 1 && !videoPlayed) {
      setShowSmoke(true);
      
      // Show video after smoke animation (2 seconds)
      setTimeout(() => {
        setShowSmoke(false);
        setShowVideo(true);
      }, 2000);
    }
  };

  const handleVideoEnd = () => {
    // Show smoke effect before hiding video
    setShowSmoke(true);
    
    // Hide video and smoke after smoke animation
    setTimeout(() => {
      setShowVideo(false);
      setShowSmoke(false);
      setVideoPlayed(true);
      setIsVideoPlaying(false);
      setShowControls(true);
    }, 2000);
  };

  // Handle center click - play/pause toggle (YouTube style)
  const handleCenterClick = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsVideoPlaying(true);
      } else {
        videoRef.current.pause();
        setIsVideoPlaying(false);
      }
    }
    setShowControls(true); // Show controls when clicking
  };

  // Handle mouse move - show controls
  const handleMouseMove = () => {
    setShowControls(true);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        p: { xs: 2, sm: 4 },
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 80%, rgba(233, 69, 96, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 215, 0, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(192, 192, 192, 0.05) 0%, transparent 50%)
          `,
          pointerEvents: "none",
        },
      }}
    >
      {/* Smoke Overlay */}
      {showSmoke && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 9999,
            background: "rgba(0, 0, 0, 0.9)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "smokeIn 2s ease-in-out",
            "@keyframes smokeIn": {
              "0%": {
                opacity: 0,
              },
              "50%": {
                opacity: 1,
              },
              "100%": {
                opacity: 1,
              },
            },
          }}
        >
          {/* Animated Smoke Effect */}
          <Box
            sx={{
              position: "absolute",
              width: "100%",
              height: "100%",
              background: `
                radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 70% 60%, rgba(233, 69, 96, 0.2) 0%, transparent 50%),
                radial-gradient(circle at 50% 50%, rgba(255, 215, 0, 0.1) 0%, transparent 60%)
              `,
              animation: "smoke 2s ease-in-out infinite",
              "@keyframes smoke": {
                "0%": {
                  transform: "scale(1) rotate(0deg)",
                  opacity: 0.3,
                },
                "50%": {
                  transform: "scale(1.5) rotate(180deg)",
                  opacity: 0.6,
                },
                "100%": {
                  transform: "scale(2) rotate(360deg)",
                  opacity: 0.2,
                },
              },
            }}
          />
          
          {/* Multiple Smoke Layers */}
          {[...Array(5)].map((_, i) => (
            <Box
              key={i}
              sx={{
                position: "absolute",
                width: "200px",
                height: "200px",
                borderRadius: "50%",
                background: `radial-gradient(circle, rgba(255, 255, 255, ${0.1 - i * 0.02}) 0%, transparent 70%)`,
                animation: `float$${i}$$ {3 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`,
                left: `${20 + i * 15}%`,
                top: `${10 + i * 10}%`,
                "@keyframes float0": {
                  "0%, 100%": { transform: "translate(0, 0) scale(1)" },
                  "50%": { transform: "translate(50px, -50px) scale(1.5)" },
                },
                "@keyframes float1": {
                  "0%, 100%": { transform: "translate(0, 0) scale(1)" },
                  "50%": { transform: "translate(-30px, 40px) scale(1.3)" },
                },
                "@keyframes float2": {
                  "0%, 100%": { transform: "translate(0, 0) scale(1)" },
                  "50%": { transform: "translate(40px, 60px) scale(1.4)" },
                },
                "@keyframes float3": {
                  "0%, 100%": { transform: "translate(0, 0) scale(1)" },
                  "50%": { transform: "translate(-50px, -40px) scale(1.2)" },
                },
                "@keyframes float4": {
                  "0%, 100%": { transform: "translate(0, 0) scale(1)" },
                  "50%": { transform: "translate(30px, -60px) scale(1.6)" },
                },
              }}
            />
          ))}
        </Box>
      )}

      {/* Video Overlay */}
      {showVideo && (
        <Box
          onMouseMove={handleMouseMove}
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 9998,
            background: "rgba(0, 0, 0, 0.95)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "fadeIn 0.5s ease-in",
            cursor: showControls ? "default" : "none",
            "@keyframes fadeIn": {
              "0%": { opacity: 0 },
              "100%": { opacity: 1 },
            },
          }}
        >
          <video
            ref={videoRef}
            onEnded={handleVideoEnd}
            onPlay={() => setIsVideoPlaying(true)}
            onPause={() => setIsVideoPlaying(false)}
            onError={(e) => {
              console.error("Video error:", e);
            }}
            onClick={handleCenterClick}
            style={{
              maxWidth: "90%",
              maxHeight: "90%",
              borderRadius: "12px",
              boxShadow: "0 0 50px rgba(233, 69, 96, 0.5), 0 0 100px rgba(255, 215, 0, 0.3)",
              backgroundColor: "#000",
              cursor: "pointer",
            }}
            muted={false}
            playsInline
            preload="auto"
            autoPlay
          >
            <source src={drawing} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Center Play/Pause Button (YouTube Style) */}
          {showControls && (
            <button
              onClick={handleCenterClick}
              style={{
                position: "absolute",
                background: isVideoPlaying 
                  ? "rgba(0, 0, 0, 0.6)" 
                  : "linear-gradient(145deg, #e94560, #c73650)",
                border: "none",
                borderRadius: "50%",
                width: isVideoPlaying ? "70px" : "80px",
                height: isVideoPlaying ? "70px" : "80px",
                cursor: "pointer",
                fontSize: "2rem",
                color: "#fff",
                boxShadow: isVideoPlaying 
                  ? "0 4px 15px rgba(0, 0, 0, 0.5)" 
                  : "0 8px 25px rgba(233, 69, 96, 0.6)",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: isVideoPlaying ? 0 : 1,
                animation: isVideoPlaying ? "fadeOut 0.3s ease" : "pulse 2s ease-in-out infinite",
                pointerEvents: isVideoPlaying ? "none" : "auto",
                "@keyframes fadeOut": {
                  "0%": { opacity: 1 },
                  "100%": { opacity: 0 },
                },
              }}
              onMouseOver={(e) => {
                if (!isVideoPlaying) {
                  e.target.style.transform = "scale(1.1)";
                  e.target.style.boxShadow = "0 12px 35px rgba(233, 69, 96, 0.8)";
                }
              }}
              onMouseOut={(e) => {
                e.target.style.transform = "scale(1)";
                e.target.style.boxShadow = isVideoPlaying 
                  ? "0 4px 15px rgba(0, 0, 0, 0.5)" 
                  : "0 8px 25px rgba(233, 69, 96, 0.6)";
              }}
            >
              {isVideoPlaying ? "⏸" : "▶"}
            </button>
          )}

          {/* Skip Button (Right Side) - Always visible */}
          <button
            onClick={handleVideoEnd}
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              background: "linear-gradient(145deg, #e94560, #c73650)",
              border: "none",
              borderRadius: "8px",
              padding: "12px 24px",
              color: "#fff",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: "bold",
              boxShadow: "0 4px 15px rgba(233, 69, 96, 0.4)",
              transition: "all 0.3s ease",
              zIndex: 10000,
              opacity: showControls ? 1 : 0,
            }}
            onMouseOver={(e) => {
              e.target.style.transform = "scale(1.1)";
              e.target.style.boxShadow = "0 6px 20px rgba(233, 69, 96, 0.6)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "0 4px 15px rgba(233, 69, 96, 0.4)";
            }}
          >
            Skip ⏭
          </button>
        </Box>
      )}

      {/* Top Back Arrow + Heading */}
      <Box sx={{ width: "100%", display: "flex", alignItems: "center", mb: 2, zIndex: 10 }}>
        <button
          onClick={() => navigate("/")}
          style={{
            background: "linear-gradient(145deg, #e94560, #c73650)",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: "1.5rem",
            marginRight: "15px",
            padding: "8px 12px",
            color: "#fff",
            boxShadow: "0 4px 15px rgba(233, 69, 96, 0.3)",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 8px 25px rgba(233, 69, 96, 0.4)";
          }}
          onMouseOut={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 15px rgba(233, 69, 96, 0.3)";
          }}
          title="Go back"
        >
          ←
        </button>
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            fontFamily: "'Brush Script MT', cursive",
            color: "#e94560",
            textAlign: "center",
            flexGrow: 8,
            textShadow: "0 0 20px rgba(233, 69, 96, 0.5), 0 0 40px rgba(233, 69, 96, 0.3)",
            fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
          }}
        >
          ✨ Creative Corner ✨
        </Typography>
      </Box>

      {/* Main Art (animated 3D hover) */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: { xs: 4, sm: 8 },
          mt: 9,
          zIndex: 10,
        }}
      >
        <Box
          sx={{
            width: { xs: 200, sm: 260, md: 340 },
            transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
            "&:hover": {
              transform: "scale(1.08) rotateX(10deg) rotateY(-10deg)",
              filter: "brightness(1.1) contrast(1.1)",
            },
            position: "relative",
            "&::before": {
              content: '""',
              position: "absolute",
              top: "-10px",
              left: "-10px",
              right: "-10px",
              bottom: "-10px",
              background: "linear-gradient(45deg, #e94560, #ffd700, #e94560)",
              borderRadius: "20px",
              zIndex: -1,
              opacity: 0,
              transition: "opacity 0.3s ease",
            },
            "&:hover::before": {
              opacity: 0.7,
            },
          }}
        >
          <img
            src={art1}
            alt="Featured Art"
            style={{
              width: "100%",
              borderRadius: "16px",
              boxShadow: "0px 20px 40px rgba(0,0,0,0.6), 0 0 30px rgba(233, 69, 96, 0.2)",
              border: "2px solid rgba(255, 215, 0, 0.3)",
            }}
          />
        </Box>
      </Box>

      {/* Flipbook with blur when video is playing */}
      <Box 
        sx={{ 
          position: "relative", 
          mt: 9, 
          zIndex: 10,
          filter: showVideo ? "blur(8px)" : "none",
          transition: "filter 0.5s ease",
        }}
      >
        <HTMLFlipBook
          ref={flipBook}
          width={bookWidth}
          height={bookHeight}
          size="fixed"
          minWidth={300}
          maxWidth={900}
          minHeight={400}
          maxHeight={1000}
          drawShadow={true}
          flippingTime={1000}
          usePortrait={false}
          startZIndex={10}
          autoSize={true}
          showCover={true}
          mobileScrollSupport={true}
          onFlip={handleFlip}
          style={{
            boxShadow: "0px 15px 35px rgba(0,0,0,0.7), 0 0 50px rgba(233, 69, 96, 0.2)",
            borderRadius: "12px",
            margin: "0 auto",
            transform: opened
              ? "perspective(1200px) rotateY(0deg)"
              : "perspective(1200px) rotateY(-12deg)",
            transition: "transform 1s cubic-bezier(0.4, 0, 0.2, 1)",
            border: "1px solid rgba(255, 215, 0, 0.2)",
          }}
        >
          {/* Front Page */}
          <div
            style={{
              background: "linear-gradient(145deg, #2c3e50 0%, #34495e 50%, #1a252f 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "100vh",
              width: "100%",
              fontFamily: "'Dancing Script', cursive",
              fontSize: "2rem",
              fontWeight: "bold",
              color: "#ffffff",
              textAlign: "center",
              textShadow: "0 0 20px rgba(255,255,255,0.8), 1px 1px 10px rgba(0,0,0,0.5)",
              position: "relative",
              overflow: "hidden",
              padding: "20px",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: `
                  radial-gradient(circle at 30% 70%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
                  radial-gradient(circle at 70% 30%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)
                `,
              }}
            />
            
            <h1 style={{ textAlign:"center", zIndex: 1 ,color:"white",}}>
              Memories, struggles, and dreams — painted to breathe again 🎨
            </h1>
          </div>

          {/* Album Pages */}
          {pages.map((img, index) => (
            <div
              key={index}
              style={{
                width: "100%",
                height: "100%",
                background: "linear-gradient(to bottom, #1a1a1a 0%, #2d2d2d 20%, #1f1f1f 100%)",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "center",
                overflow: "hidden",
                paddingTop: "25px",
                border: "1px solid rgba(255, 215, 0, 0.1)",
              }}
            >
              <img
                src={img}
                alt={`Artwork ${index + 1}`}
                style={{
                  width: "92%",
                  height: "88%",
                  objectFit: "contain",
                  borderRadius: "8px",
                  boxShadow: "0px 8px 20px rgba(0,0,0,0.6), 0 0 20px rgba(233, 69, 96, 0.1)",
                  border: "1px solid rgba(255, 215, 0, 0.2)",
                  transition: "all 0.3s ease",
                }}
              />
            </div>
          ))}

          {/* Back Cover */}
          <div
            style={{
              background: "linear-gradient(145deg, #1a1a2a 0%, #2c2c3a 50%, #1f1f2a 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Georgia', serif",
              fontSize: "1.4rem",
              color: "#f0f0f0",
              textAlign: "right",
              padding: "50px 30px",
              flexDirection: "column",
              border: "3px solid rgba(255, 215, 0, 0.4)",
              borderRadius: "12px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: `
                  radial-gradient(circle at 30% 70%, rgba(233, 69, 96, 0.25) 0%, transparent 50%),
                  radial-gradient(circle at 70% 30%, rgba(255, 215, 0, 0.15) 0%, transparent 50%)
                `,
              }}
            />

            <h1 style={{
              fontWeight: "bold",
              fontSize: "2.4rem",
              marginBottom: "25px",
              color: "#ffd700",
              textShadow: "0 0 25px rgba(255, 215, 0, 0.9), 2px 2px 10px rgba(0,0,0,0.8)",
              position: "relative",
              zIndex: 1
            }}>
              🌌 Whispers of a Silent Mind 
            </h1>

            <p style={{
              fontFamily: "'Georgia', serif",
              fontSize: "1.3rem",
              lineHeight: 1.9,
              color: "#f0f0f0",
              position: "relative",
              zIndex: 1,
              textShadow: "1px 1px 5px rgba(0,0,0,0.8)"
            }}>
              Shadows that speak in colors unseen…<br />
              Silent echoes framed within a canvas.<br />
              Every shade born from silent sighs,<br />
              Every line drawn in quiet defiance.<br />
              <br />
              An invisible thread, connecting pain to beauty.<br />
              A subtle rebellion… a gentle awakening.<br />
              <br />
              Here lies not just art, but a sacred pause.<br />
              A moment suspended between despair and hope.<br />
            </p>

            <p style={{
              color: "#ffd700",
              fontWeight: "bold",
              fontSize: "1.2rem",
              marginTop: "30px",
              textShadow: "0 0 15px rgba(255, 215, 0, 0.7)"
            }}>
              — A humble offering to the quiet soul within
            </p>
          </div>
        </HTMLFlipBook>

        {/* Enhanced Spiral Effect */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: opened ? "50%" : "100%",
            transform: opened ? "translateX(-50%)" : "translateX(-100%)",
            height: "100%",
            width: "20px",
            background: `
              repeating-radial-gradient(circle, #ffd700 0px, #ffd700 4px, transparent 5px, transparent 20px),
              linear-gradient(to bottom, rgba(233, 69, 96, 0.1), rgba(255, 215, 0, 0.1))
            `,
            backgroundSize: "20px 40px, 100% 100%",
            backgroundRepeat: "repeat-y, no-repeat",
            zIndex: 20,
            pointerEvents: "none",
            transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
            boxShadow: "inset 0 0 10px rgba(0,0,0,0.5)",
          }}
        />

        {/* Enhanced Navigation Arrows */}
        <button
          onClick={() => flipBook.current.pageFlip().flipPrev()}
          disabled={showVideo}
          style={{
            position: "absolute",
            top: "50%",
            left: "-50px",
            transform: "translateY(-50%)",
            background: "linear-gradient(145deg, #e94560, #c73650)",
            border: "2px solid rgba(255, 215, 0, 0.5)",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
            boxShadow: "0 6px 15px rgba(233, 69, 96, 0.4), 0 0 20px rgba(233, 69, 96, 0.2)",
            cursor: showVideo ? "not-allowed" : "pointer",
            fontSize: "18px",
            color: "#fff",
            transition: "all 0.3s ease",
            opacity: showVideo ? 0.5 : 1,
          }}
          onMouseOver={(e) => {
            if (!showVideo) {
              e.target.style.transform = "translateY(-50%) scale(1.1)";
              e.target.style.boxShadow = "0 8px 20px rgba(233, 69, 96, 0.6), 0 0 30px rgba(233, 69, 96, 0.3)";
            }
          }}
          onMouseOut={(e) => {
            e.target.style.transform = "translateY(-50%) scale(1)";
            e.target.style.boxShadow = "0 6px 15px rgba(233, 69, 96, 0.4), 0 0 20px rgba(233, 69, 96, 0.2)";
          }}
        >
          ◀
        </button>

        <button
          onClick={() => flipBook.current.pageFlip().flipNext()}
          disabled={showVideo}
          style={{
            position: "absolute",
            top: "50%",
            right: "-50px",
            transform: "translateY(-50%)",
            background: "linear-gradient(145deg, #e94560, #c73650)",
            border: "2px solid rgba(255, 215, 0, 0.5)",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
            boxShadow: "0 6px 15px rgba(233, 69, 96, 0.4), 0 0 20px rgba(233, 69, 96, 0.2)",
            cursor: showVideo ? "not-allowed" : "pointer",
            fontSize: "18px",
            color: "#fff",
            transition: "all 0.3s ease",
            opacity: showVideo ? 0.5 : 1,
          }}
          onMouseOver={(e) => {
            if (!showVideo) {
              e.target.style.transform = "translateY(-50%) scale(1.1)";
              e.target.style.boxShadow = "0 8px 20px rgba(233, 69, 96, 0.6), 0 0 30px rgba(233, 69, 96, 0.3)";
            }
          }}
          onMouseOut={(e) => {
            e.target.style.transform = "translateY(-50%) scale(1)";
            e.target.style.boxShadow = "0 6px 15px rgba(233, 69, 96, 0.4), 0 0 20px rgba(233, 69, 96, 0.2)";
          }}
        >
          ▶
        </button>

        {/* Decorative Elements */}
        <div
          style={{
            position: "absolute",
            top: "-20px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "100px",
            height: "4px",
            background: "linear-gradient(90deg, transparent, #ffd700, transparent)",
            borderRadius: "2px",
            boxShadow: "0 0 10px rgba(255, 215, 0, 0.5)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-20px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "100px",
            height: "4px",
            background: "linear-gradient(90deg, transparent, #e94560, transparent)",
            borderRadius: "2px",
            boxShadow: "0 0 10px rgba(233, 69, 96, 0.5)",
          }}
        />
      </Box>

      {/* Add CSS animation for pulse effect */}
      <style>
        {`
          @keyframes pulse {
            0% {
              transform: scale(1);
              box-shadow: 0 8px 25px rgba(233, 69, 96, 0.6);
            }
            50% {
              transform: scale(1.05);
              box-shadow: 0 12px 35px rgba(233, 69, 96, 0.8);
            }
            100% {
              transform: scale(1);
              box-shadow: 0 8px 25px rgba(233, 69, 96, 0.6);
            }
          }

          @keyframes fadeOut {
            0% {
              opacity: 1;
            }
            100% {
              opacity: 0;
            }
          }
        `}
      </style>
    </Box>
  );
}

export default Art;

