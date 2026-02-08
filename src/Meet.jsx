import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Meet = () => {
  const [currentCard, setCurrentCard] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const cardsContainerRef = useRef(null);
  const mainContentRef = useRef(null);
  const navigate = useNavigate();

  const apologies = [
    {
      text: "I'm deeply sorry for every hurtful word I've said. Each one haunts me, and I wish I could take them all back.",
      bg: "linear-gradient(135deg, rgba(25, 25, 45, 0.95) 0%, rgba(40, 40, 65, 0.95) 100%)",
      emoji: "💔",
      border: "1px solid rgba(255, 100, 100, 0.2)",
      glow: "rgba(255, 100, 100, 0.2)"
    },
    {
      text: "I regret my immature behavior. I was wrong, and I'm working every day to become a better person for you.",
      bg: "linear-gradient(135deg, rgba(30, 25, 45, 0.95) 0%, rgba(45, 40, 65, 0.95) 100%)",
      emoji: "😔",
      border: "1px solid rgba(255, 150, 100, 0.2)",
      glow: "rgba(255, 150, 100, 0.2)"
    },
    {
      text: "Please forgive my thoughtlessness. I should have valued your feelings more than my pride.",
      bg: "linear-gradient(135deg, rgba(25, 30, 45, 0.95) 0%, rgba(40, 45, 65, 0.95) 100%)",
      emoji: "🙏",
      border: "1px solid rgba(100, 200, 255, 0.2)",
      glow: "rgba(100, 200, 255, 0.2)"
    },
    {
      text: "My heart aches knowing I hurt you. Your happiness means everything to me, and I failed to protect it.",
      bg: "linear-gradient(135deg, rgba(25, 40, 45, 0.95) 0%, rgba(40, 55, 65, 0.95) 100%)",
      emoji: "🕊️",
      border: "1px solid rgba(150, 220, 255, 0.2)",
      glow: "rgba(150, 220, 255, 0.2)"
    },
    {
      text: "I'm sorry for every moment I made you feel less than the amazing person you are. You deserve only love and respect.",
      bg: "linear-gradient(135deg, rgba(45, 25, 45, 0.95) 0%, rgba(60, 40, 65, 0.95) 100%)",
      emoji: "💫",
      border: "1px solid rgba(255, 150, 255, 0.2)",
      glow: "rgba(255, 150, 255, 0.2)"
    },
    {
      text: "Looking back, I see all my mistakes clearly. I promise to learn from them and cherish our bond like I should have.",
      bg: "linear-gradient(135deg, rgba(25, 45, 45, 0.95) 0%, rgba(40, 60, 65, 0.95) 100%)",
      emoji: "✨",
      border: "1px solid rgba(150, 255, 255, 0.2)",
      glow: "rgba(150, 255, 255, 0.2)"
    },
    {
      text: "From the depths of my soul, I apologize. Your forgiveness would mean more to me than you could ever know.",
      bg: "linear-gradient(135deg, rgba(45, 40, 35, 0.95) 0%, rgba(60, 55, 50, 0.95) 100%)",
      emoji: "💌",
      border: "1px solid rgba(255, 200, 150, 0.2)",
      glow: "rgba(255, 200, 150, 0.2)"
    }
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Prevent horizontal scroll
    const preventHorizontalScroll = (e) => {
      if (e.deltaX !== 0) {
        e.preventDefault();
      }
    };
    
    window.addEventListener('wheel', preventHorizontalScroll, { passive: false });
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('wheel', preventHorizontalScroll);
    };
  }, []);

  const [staticStars, setStaticStars] = useState([]);
  
  useEffect(() => {
    const starCount = isMobile ? 50 : 80;
    const stars = [];
    
    for (let i = 0; i < starCount; i++) {
      stars.push({
        size: Math.random() * 2 + 1,
        left: Math.random() * 100,
        top: Math.random() * 100,
        opacity: Math.random() * 0.6 + 0.2
      });
    }
    
    setStaticStars(stars);
  }, [isMobile]);

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!touchStart) return;
    const currentX = e.touches[0].clientX;
    const diff = touchStart - currentX;
    
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setCurrentCard((prev) => (prev + 1) % apologies.length);
        setTouchStart(currentX);
      } else {
        setCurrentCard((prev) => (prev - 1 + apologies.length) % apologies.length);
        setTouchStart(currentX);
      }
    }
  };

  const handleTouchEnd = () => {
    setTouchStart(null);
  };

  const handleMouseDown = (e) => {
    setTouchStart(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (!touchStart) return;
    const currentX = e.clientX;
    const diff = touchStart - currentX;
    
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setCurrentCard((prev) => (prev + 1) % apologies.length);
        setTouchStart(currentX);
      } else {
        setCurrentCard((prev) => (prev - 1 + apologies.length) % apologies.length);
        setTouchStart(currentX);
      }
    }
  };

  const handleMouseUp = () => {
    setTouchStart(null);
  };

  const handleWhiteHeartClick = () => {
    navigate('/notebook');
  };

  const handleBackClick = () => {
    navigate(-1);
  };

  const getStyles = () => {
    return {
      container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0a0a1a 0%, #1a1a2e 100%)',
        position: 'relative',
        overflowX: 'hidden',
        overflowY: 'auto',
        fontFamily: "'Georgia', serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        touchAction: 'pan-y',
        userSelect: 'none',
        width: '100%',
        maxWidth: '100vw'
      },
      nightSky: {
        position: 'fixed',
        width: '100%',
        height: '100%',
        zIndex: 1,
        pointerEvents: 'none',
        overflow: 'hidden'
      },
      star: {
        position: 'absolute',
        background: '#fff',
        borderRadius: '50%'
      },
      crescentMoon: {
        position: 'fixed',
        top: isMobile ? '15px' : '25px',
        right: isMobile ? '15px' : '25px',
        width: isMobile ? '45px' : '60px',
        height: isMobile ? '45px' : '60px',
        zIndex: 100,
        pointerEvents: 'none',
        overflow: 'visible'
      },
      mainContent: {
        position: 'relative',
        zIndex: 3,
        padding: isMobile ? '70px 15px 40px' : '80px 20px 50px',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        width: '100%',
        maxWidth: '100%',
        paddingTop: isMobile ? '70px' : '80px',
        overflowX: 'hidden'
      },
      // SIMPLE BACK BUTTON - NO MENU ICONS
      backButton: {
        position: 'fixed',
        top: isMobile ? '15px' : '20px',
        left: isMobile ? '15px' : '20px',
        zIndex: 101,
        background: 'rgba(255,255,255,0.15)',
        border: '1px solid rgba(255,255,255,0.25)',
        color: '#fff',
        padding: isMobile ? '8px 16px' : '10px 20px',
        borderRadius: '50px',
        cursor: 'pointer',
        fontSize: isMobile ? '0.9em' : '1em',
        fontWeight: '500',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        transition: 'all 0.2s ease',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        maxWidth: 'calc(100vw - 100px)'
      },
      header: {
        width: '100%',
        textAlign: 'center',
        marginBottom: isMobile ? '20px' : '30px',
        paddingTop: isMobile ? '10px' : '0',
        paddingRight: isMobile ? '50px' : '70px',
        paddingLeft: isMobile ? '50px' : '70px',
        maxWidth: '100%',
        overflowX: 'hidden'
      },
      title: {
        fontSize: isMobile ? '2em' : '2.8em',
        color: '#fff',
        fontWeight: 'bold',
        letterSpacing: '-0.5px',
        textShadow: '0 0 20px rgba(255, 255, 255, 0.5)',
        margin: '0 0 10px 0',
        wordWrap: 'break-word',
        overflowWrap: 'break-word',
        maxWidth: '100%'
      },
      subtitle: {
        fontSize: isMobile ? '1em' : '1.2em',
        color: 'rgba(255,255,255,0.8)',
        textAlign: 'center',
        marginBottom: isMobile ? '25px' : '35px',
        maxWidth: 'min(90%, 500px)',
        lineHeight: '1.4',
        fontStyle: 'italic',
        margin: '0 auto',
        wordWrap: 'break-word',
        overflowWrap: 'break-word'
      },
      cardsContainer: {
        width: '100%',
        maxWidth: isMobile ? '90%' : '500px',
        height: isMobile ? '350px' : '480px',
        position: 'relative',
        margin: `0 auto ${isMobile ? '25px' : '35px'}`,
        userSelect: 'none',
        touchAction: 'pan-y',
        overflow: 'hidden'
      },
      card: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        borderRadius: '20px',
        padding: isMobile ? '30px 20px' : '45px 35px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0 15px 40px rgba(0,0,0,0.4)',
        transition: 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.2s ease',
        overflow: 'hidden',
        backdropFilter: 'blur(8px)',
        willChange: 'transform, opacity',
        left: '0',
        right: '0',
        margin: '0 auto'
      },
      cardEmoji: {
        fontSize: isMobile ? '3.5em' : '4.5em',
        marginBottom: isMobile ? '20px' : '30px',
        display: 'block',
        lineHeight: '1',
        textAlign: 'center',
        filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.3))'
      },
      cardText: {
        fontSize: isMobile ? '1em' : '1.2em',
        color: '#fff',
        textAlign: 'center',
        lineHeight: '1.5',
        fontWeight: '500',
        maxHeight: isMobile ? '180px' : '220px',
        overflowY: 'auto',
        width: '100%',
        padding: '0 5px 5px 0',
        textShadow: '0 1px 2px rgba(0,0,0,0.3)',
        wordWrap: 'break-word',
        overflowWrap: 'break-word'
      },
      cardCounter: {
        position: 'absolute',
        top: '15px',
        right: '15px',
        background: 'rgba(255,255,255,0.1)',
        color: '#fff',
        padding: '5px 12px',
        borderRadius: '15px',
        fontSize: isMobile ? '0.8em' : '0.9em',
        fontWeight: '600',
        zIndex: 10,
        border: '1px solid rgba(255,255,255,0.2)',
        backdropFilter: 'blur(5px)'
      },
      dotsContainer: {
        display: 'flex',
        gap: isMobile ? '8px' : '10px',
        marginBottom: isMobile ? '25px' : '35px',
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap',
        maxWidth: '100%',
        padding: '0 10px'
      },
      dot: {
        width: isMobile ? '10px' : '12px',
        height: isMobile ? '10px' : '12px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.2)',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
        flexShrink: 0
      },
      dotActive: {
        width: isMobile ? '30px' : '35px',
        borderRadius: '8px',
        background: 'rgba(255,255,255,0.8)'
      },
      heartButton: {
        fontSize: isMobile ? '3.5em' : '4.5em',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        userSelect: 'none',
        margin: '0 auto',
        display: 'block',
        lineHeight: '1',
        color: '#fff',
        filter: 'drop-shadow(0 0 15px rgba(255,255,255,0.5))',
        marginBottom: isMobile ? '10px' : '15px'
      },
      heartLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: isMobile ? '0.95em' : '1.1em',
        marginTop: isMobile ? '5px' : '10px',
        textAlign: 'center',
        maxWidth: 'min(80%, 400px)',
        marginBottom: isMobile ? '30px' : '40px',
        wordWrap: 'break-word',
        overflowWrap: 'break-word'
      },
      swipeHint: {
        position: 'absolute',
        bottom: isMobile ? '-35px' : '-40px',
        left: '50%',
        transform: 'translateX(-50%)',
        fontSize: isMobile ? '0.85em' : '0.95em',
        color: 'rgba(255,255,255,0.6)',
        textAlign: 'center',
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
        background: 'rgba(255,255,255,0.1)',
        padding: '6px 15px',
        borderRadius: '50px',
        backdropFilter: 'blur(5px)',
        maxWidth: '90%',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    };
  };

  const getCardStyle = (index) => {
    const diff = index - currentCard;
    const totalCards = apologies.length;
    
    let normalizedDiff = diff;
    if (diff > totalCards / 2) normalizedDiff = diff - totalCards;
    if (diff < -totalCards / 2) normalizedDiff = diff + totalCards;

    const scale = Math.max(0.85, 1 - Math.abs(normalizedDiff) * 0.1);
    const opacity = Math.abs(normalizedDiff) > 2 ? 0 : 1 - Math.abs(normalizedDiff) * 0.3;

    const translateX = Math.min(Math.max(normalizedDiff * 100, -200), 200);

    return {
      ...getStyles().card,
      background: apologies[index].bg,
      border: apologies[index].border,
      boxShadow: `
        0 15px 40px rgba(0,0,0,0.4),
        0 0 30px ${apologies[index].glow}
      `,
      transform: `translateX(${translateX}%) scale(${scale})`,
      opacity: opacity,
      zIndex: apologies.length - Math.abs(normalizedDiff)
    };
  };

  const styles = getStyles();

  return (
    <div style={styles.container} ref={mainContentRef}>
      {/* SIMPLE BACK BUTTON - NO MENU ICONS */}
      <div 
        style={styles.backButton}
        onClick={handleBackClick}
        onMouseEnter={(e) => {
          e.target.style.background = 'rgba(255,255,255,0.25)';
          e.target.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.target.style.background = 'rgba(255,255,255,0.15)';
          e.target.style.transform = 'translateY(0)';
        }}
      >
        ← Back
      </div>

      {/* Crescent Moon in Top Right Corner */}
      <div style={styles.crescentMoon}>
        <svg 
          width="100%" 
          height="100%" 
          viewBox="0 0 100 100"
          style={{ filter: 'drop-shadow(0 0 10px rgba(255, 255, 200, 0.6))' }}
        >
          <defs>
            <radialGradient id="moonGradient">
              <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#f0f0f0" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#e0e0e0" stopOpacity="0.6" />
            </radialGradient>
          </defs>
          <circle 
            cx="60" 
            cy="50" 
            r="45" 
            fill="url(#moonGradient)" 
            opacity="0.9"
          />
          <circle 
            cx="75" 
            cy="50" 
            r="40" 
            fill="#0a0a1a" 
            opacity="0.95"
          />
        </svg>
      </div>

      {/* Static Night Sky */}
      <div style={styles.nightSky}>
        {staticStars.map((star, i) => (
          <div
            key={i}
            style={{
              ...styles.star,
              width: `${star.size}px`,
              height: `${star.size}px`,
              left: `${Math.min(star.left, 95)}%`,
              top: `${star.top}%`,
              opacity: star.opacity
            }}
          />
        ))}
      </div>
      
      <div style={styles.mainContent}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>I'm Sorry 💔</h1>
          <p style={styles.subtitle}>
            Swipe to read my heartfelt apologies under the night sky
          </p>
        </div>

        {/* Cards Container */}
        <div 
          ref={cardsContainerRef}
          style={styles.cardsContainer}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {apologies.map((apology, index) => (
            <div
              key={index}
              style={getCardStyle(index)}
              onClick={() => setCurrentCard(index)}
            >
              <div style={styles.cardCounter}>
                {index + 1}/{apologies.length}
              </div>
              <div style={styles.cardEmoji}>{apology.emoji}</div>
              <div style={styles.cardText}>
                {apology.text}
              </div>
            </div>
          ))}
          <div style={styles.swipeHint}>
            ← Swipe left/right →
          </div>
        </div>

        {/* Dots Navigation */}
        <div style={styles.dotsContainer}>
          {apologies.map((_, index) => (
            <div
              key={index}
              style={{
                ...styles.dot,
                ...(index === currentCard ? styles.dotActive : {})
              }}
              onClick={() => setCurrentCard(index)}
            />
          ))}
        </div>

        {/* Notebook Button */}
        <div 
          style={styles.heartButton}
          onClick={handleWhiteHeartClick}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.1)';
            e.target.style.filter = 'drop-shadow(0 0 20px rgba(255,255,255,0.7))';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.filter = 'drop-shadow(0 0 15px rgba(255,255,255,0.5))';
          }}
        >
          📖
        </div>
        <p style={styles.heartLabel}>
          Open Memory Notebook
        </p>
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          -webkit-tap-highlight-color: transparent;
        }

        html, body {
          overflow-x: hidden !important;
          overflow-y: auto;
          background: #000;
          touch-action: pan-y;
          width: 100%;
          max-width: 100vw;
          position: relative;
        }

        html {
          overflow: hidden;
        }

        body {
          min-height: 100vh;
          position: relative;
          overflow-x: hidden !important;
        }

        /* Remove any default browser styles that might create lines */
        button, input, textarea, select {
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
          border: none;
          outline: none;
          background: none;
        }

        /* Remove focus outlines */
        :focus {
          outline: none;
        }

        /* Remove any default button styles */
        button {
          background: none;
          border: none;
          padding: 0;
          margin: 0;
          font: inherit;
          cursor: pointer;
        }

        /* Hide any scrollbars that might appear as lines */
        ::-webkit-scrollbar {
          width: 0;
          height: 0;
          background: transparent;
        }

        /* Prevent text selection */
        * {
          user-select: none;
          -webkit-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
        }

        /* Allow text selection only in card text */
        div[style*="cardText"] {
          user-select: text;
          -webkit-user-select: text;
        }

        /* Smooth transitions */
        * {
          transition: all 0.2s ease;
        }

        /* Mobile optimizations */
        @media (max-width: 768px) {
          body {
            -webkit-overflow-scrolling: touch;
            overflow-x: hidden !important;
          }
          
          /* Remove any potential overflow on very small screens */
          @media (max-width: 350px) {
            .crescent-moon {
              width: 35px !important;
              height: 35px !important;
              top: 10px !important;
              right: 10px !important;
            }
            
            .back-button {
              padding: 6px 12px !important;
              font-size: 0.8em !important;
            }
          }
        }

        /* Ensure no extra borders or lines */
        hr, .divider, .separator, .border, .line {
          display: none !important;
          border: none !important;
        }

        /* Remove any default list styles */
        ul, ol, li {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        /* Emoji pulse for current card */
        .current-card-emoji {
          animation: gentlePulse 2s ease-in-out infinite;
        }

        @keyframes gentlePulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
      `}</style>
    </div>
  );
};

export default Meet;