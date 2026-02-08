import { useNavigate } from "react-router-dom";
import { useRef, useState, useEffect } from "react";

function App() {
  const navigate = useNavigate();
  const audio1 = useRef(null);
  const audio2 = useRef(null);
  const [currentAudio, setCurrentAudio] = useState(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // Handle audio play/pause
  const handlePlay = (audioRef) => {
    if (currentAudio && currentAudio !== audioRef.current) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }

    if (currentAudio === audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setCurrentAudio(null);
    } else {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
      setCurrentAudio(audioRef.current);
    }
  };

  // Remove default body margin + allow scrolling
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.overflowX = "hidden"; // Prevent horizontal scrolling
    
    // Add window resize listener for responsive adjustments
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Responsive values based on screen width
  const isMobile = windowWidth <= 768;
  const isSmallMobile = windowWidth <= 480;
  
  // Responsive styles
  const titleFontSize = isSmallMobile ? '40px' : isMobile ? '55px' : '70px';
  const titlePaddingTop = isSmallMobile ? '40px' : isMobile ? '50px' : '60px';
  const subtitleFontSize = isSmallMobile ? '18px' : isMobile ? '20px' : '24px';
  const audioFontSize = isSmallMobile ? '16px' : isMobile ? '20px' : '24px';
  
  return (
    <div
      style={{
        backgroundColor: "pink",
        minHeight: "100vh",
        textAlign: "center",
        position: "relative",
        padding: isSmallMobile ? "0 10px" : "0",
      }}
    >
      {/* Title */}
      <h1
        style={{
          fontFamily: "'Brush Script MT', cursive",
          paddingTop: titlePaddingTop,
          fontSize: titleFontSize,
          color: "darkred",
          letterSpacing: isSmallMobile ? "2px" : "5px",
          margin: "0 auto",
          maxWidth: "100%",
          overflowWrap: "break-word",
        }}
      >
        <span
          style={{ cursor: "pointer", color: "black" }}
          onClick={() => navigate("/dreamhouse")}
        >
          H
        </span>

        <span
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/songs")}
        >
          a
        </span>

        <span
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/food")}
        >
          y
        </span>

        <span
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/art")}
        >
          y
        </span>

        <span
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/skill")}
        >
          o
        </span>

        <span
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/birthday")}
        >
          d
        </span>

        <span
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/meet")}
        >
          a
        </span>

        
      </h1>

      {/* Center text */}
      <p
        style={{
          fontFamily: "cursive",
          fontSize: subtitleFontSize,
          marginTop: isSmallMobile ? "20px" : isMobile ? "30px" : "40px",
        }}
      >
        ✨ Eeee... Just for Fun ✨
      </p>

      {/* Audio controls - responsive positioning */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          marginTop: isMobile ? "50px" : "80px",
        }}
      >
        {/* Left 🎵 - becomes top on mobile */}
        <div
          style={{
            position: isMobile ? "relative" : "absolute",
            top: isMobile ? "auto" : "45%",
            left: isMobile ? "auto" : "5%",
            cursor: "pointer",
            fontSize: audioFontSize,
            fontFamily: "cursive",
            margin: isMobile ? "20px 0" : "0",
            padding: isMobile ? "10px" : "0",
            backgroundColor: isMobile ? "rgba(255,255,255,0.3)" : "transparent",
            borderRadius: isMobile ? "15px" : "0",
            width: isMobile ? "80%" : "auto",
            maxWidth: isMobile ? "300px" : "none",
          }}
          onClick={() => handlePlay(audio1)}
        >
          🎵 Enna Parkura
          <audio ref={audio1} src="/Hayyoda-MassTamilan.dev.mp3" />
        </div>

        {/* Right 🎵 - becomes bottom on mobile */}
        <div
          style={{
            position: isMobile ? "relative" : "absolute",
            bottom: isMobile ? "auto" : "15%",
            right: isMobile ? "auto" : "5%",
            cursor: "pointer",
            fontSize: audioFontSize,
            fontFamily: "cursive",
            margin: isMobile ? "20px 0" : "0",
            padding: isMobile ? "10px" : "0",
            backgroundColor: isMobile ? "rgba(255,255,255,0.3)" : "transparent",
            borderRadius: isMobile ? "15px" : "0",
            width: isMobile ? "80%" : "auto",
            maxWidth: isMobile ? "300px" : "none",
          }}
          onClick={() => handlePlay(audio2)}
        >
          🎵 Yugamae Vendum
          <audio ref={audio2} src="/ondra-iranda.mp3" />
        </div>
      </div>
    </div>
  );
}

export default App;
