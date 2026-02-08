import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const Notebook = () => {
  const [notebookPage, setNotebookPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const notebookRef = useRef(null);
  const navigate = useNavigate();

  // Photo URLs
  const photoUrls = [
    "https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1494790108755-2616b786d4d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
  ];

  // Extended content with more text
  const notebookPages = [
    {
      title: "Year 1: The Beginning",
      subtitle: "Seeds of Friendship",
      content: "It all started with a simple hello that grew into something beautiful. We were strangers who became confidants, learning about each other's dreams, fears, and favorite things. Remember our first inside joke? That was the spark. Those initial conversations that lasted for hours, discovering our shared interests, and building the foundation of what would become an unbreakable bond. Every laugh, every shared secret, every moment of vulnerability brought us closer.",
      extendedText: "Looking back, those early days were filled with innocent curiosity. We were two individuals cautiously opening up, not knowing that we were planting seeds that would grow into something magnificent. The comfort we found in each other's company, the way we could talk about anything and everything – it felt natural, like we had known each other for years instead of months.",
      decoration: "🌱",
      photo: photoUrls[0],
      color: "#36D7B7"
    },
    {
      title: "Year 2: Growing Together",
      subtitle: "Blossoming Bond",
      content: "Our friendship deepened like roots finding their way. We celebrated each other's victories and held each other through storms. Those late-night talks, spontaneous adventures, and countless memories - they built our foundation. We became each other's go-to person, the first call in both good times and bad.",
      extendedText: "This year saw us transition from new friends to essential parts of each other's lives. We created traditions, inside jokes that only we understood, and a language of our own. The trust grew stronger, the understanding deeper. We learned each other's quirks and celebrated each other's uniqueness.",
      decoration: "🌸",
      photo: photoUrls[1],
      color: "#3498DB"
    },
    {
      title: "Year 3: Through Storms",
      subtitle: "Weathering Challenges",
      content: "This year tested us. I stumbled and made mistakes that hurt you. My words were careless, my actions thoughtless. Yet through the storms, I learned the true depth of our bond and my own shortcomings. Every relationship faces challenges, and ours was no exception.",
      extendedText: "The difficult conversations, the misunderstandings, the moments of distance – they were painful but necessary. They taught us that true friendship isn't about perfection but about willingness to work through imperfections. We learned to communicate better, to listen with intent, and to prioritize our bond even when it was challenging.",
      decoration: "⛈️",
      photo: photoUrls[2],
      color: "#9B59B6"
    },
    {
      title: "Year 4: Rebuilding Bridges",
      subtitle: "Stronger Together",
      content: "After the storms came the rainbow. We learned to communicate better, to listen more, and to understand each other's perspectives. Our bond emerged stronger, more resilient than ever before. The lessons from our challenges became the foundation for deeper connection.",
      extendedText: "This rebuilding phase showed us the true strength of our friendship. We didn't just patch things up; we built something stronger. We established healthier communication patterns, set better boundaries, and developed a deeper appreciation for each other. The trust that was tested came back stronger, fortified by honesty and mutual respect.",
      decoration: "🌈",
      photo: photoUrls[3],
      color: "#E74C3C"
    },
    {
      title: "Year 5: Deep Roots",
      subtitle: "Unshakeable Foundation",
      content: "Five years of shared history. We've become part of each other's stories, family to each other's families. The comfort of being truly yourself with someone - that's the gift we've given each other. Our friendship has become a constant in an ever-changing world.",
      extendedText: "By year five, our friendship felt like home. There was no need for pretense or effort – we could just be. The silent understanding, the shared history, the comfort in familiarity. We had become pillars in each other's lives, reliable and constant through all of life's changes and challenges.",
      decoration: "🌳",
      photo: photoUrls[4],
      color: "#2ECC71"
    },
    {
      title: "Year 6: Timeless Bond",
      subtitle: "Comfort in Familiarity",
      content: "We don't need to try anymore - we just are. The silence is comfortable, the laughter is familiar, the support is unquestioned. Six years of building a friendship that feels like home. Time has woven our lives together in beautiful, intricate patterns.",
      extendedText: "The sixth year brought a beautiful simplicity to our friendship. We had reached that sweet spot where everything felt natural and effortless. Our bond had matured into something timeless – not dependent on constant interaction but strengthened by shared history and deep understanding.",
      decoration: "⏳",
      photo: photoUrls[5],
      color: "#F39C12"
    },
    {
      title: "Year 7 & Beyond",
      subtitle: "Forever Journey",
      content: "Seven years of laughter, tears, growth, and unconditional love. You've taught me what true friendship means. As we continue this journey, know that my commitment to being a better friend is as constant as the stars. Our story continues to unfold, chapter by beautiful chapter.",
      extendedText: "Looking ahead, I see infinite possibilities for our friendship. Through all of life's changes – careers, relationships, families, dreams – I know our bond will remain. You're not just my friend; you're family. You're part of my story, and I'm grateful for every moment we've shared and all those yet to come.",
      decoration: "🌠",
      photo: photoUrls[6],
      color: "#1ABC9C"
    }
  ];

  const flipPage = (direction) => {
    if (isFlipping) return;
    
    setIsFlipping(true);
    
    setTimeout(() => {
      if (direction === 'right') {
        setNotebookPage(prev => Math.min(prev + 1, notebookPages.length - 1));
      } else {
        setNotebookPage(prev => Math.max(prev - 1, 0));
      }
      setIsFlipping(false);
    }, 300);
  };

  const handleHeartClick = () => {
    const phoneNumber = "918939453770";
    const message = encodeURIComponent("I received our beautiful 7-year journey! Every memory, every moment - I cherish them all. Let's continue this adventure forever! 💖📸✨");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const handleBack = () => {
    navigate(-1);
  };

  const isMobile = () => {
    return typeof window !== 'undefined' && window.innerWidth <= 768;
  };

  // Handle touch events
  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (!touchStart) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStart - touchEndX;
    const swipeThreshold = 50;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        flipPage('right');
      } else {
        flipPage('left');
      }
    }
    
    setTouchStart(null);
  };

  // Handle mouse events for desktop
  const handleMouseDown = (e) => {
    setTouchStart(e.clientX);
  };

  const handleMouseUp = (e) => {
    if (touchStart === null) return;
    
    const mouseEndX = e.clientX;
    const diff = touchStart - mouseEndX;
    const swipeThreshold = 50;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        flipPage('right');
      } else {
        flipPage('left');
      }
    }
    
    setTouchStart(null);
  };

  const getStyles = () => {
    const mobile = isMobile();
    const currentColor = notebookPages[notebookPage].color;
    
    return {
      // Main container - Full screen on mobile
      notebookOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: '#ffffff',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 0,
        margin: 0,
        overflow: 'hidden'
      },

      notebookContainer: {
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: mobile ? '0' : '15px'
      },

      // Journey Book
      journeyBook: {
        width: '100%',
        height: '100%',
        maxWidth: mobile ? '100%' : '900px',
        display: 'flex',
        background: '#ffffff',
        borderRadius: mobile ? '0' : '12px',
        boxShadow: mobile ? 'none' : '0 5px 20px rgba(0,0,0,0.1)',
        overflow: 'hidden'
      },

      // Timeline Sidebar
      timelineSidebar: {
        width: mobile ? '40px' : '60px',
        background: currentColor,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: mobile ? '10px 0' : '15px 0',
        position: 'relative'
      },

      timelineLine: {
        position: 'absolute',
        left: '50%',
        top: '15px',
        bottom: '15px',
        width: '2px',
        background: '#ffffff',
        transform: 'translateX(-50%)'
      },

      timelineDot: (index) => ({
        width: mobile ? '16px' : '20px',
        height: mobile ? '16px' : '20px',
        borderRadius: '50%',
        background: notebookPage === index ? '#ffffff' : 'rgba(255,255,255,0.7)',
        border: `2px solid ${notebookPage === index ? currentColor : '#ffffff'}`,
        margin: mobile ? '8px 0' : '10px 0',
        cursor: 'pointer',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: notebookPage === index ? currentColor : '#ffffff',
        fontWeight: 'bold',
        fontSize: mobile ? '0.7em' : '0.8em',
        zIndex: 2
      }),

      yearLabel: (index) => ({
        position: 'absolute',
        right: mobile ? '30px' : '40px',
        color: '#ffffff',
        fontSize: mobile ? '0.6em' : '0.75em',
        fontWeight: 'bold',
        whiteSpace: 'nowrap',
        opacity: notebookPage === index ? 1 : 0.8
      }),

      // Content Area - Optimized for text
      contentArea: {
        flex: 1,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: mobile ? '12px' : '20px',
        position: 'relative',
        overflow: 'hidden'
      },

      // Page Indicator
      pageIndicator: {
        position: 'absolute',
        top: mobile ? '8px' : '12px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(255,255,255,0.95)',
        padding: mobile ? '3px 10px' : '5px 12px',
        borderRadius: '10px',
        fontSize: mobile ? '0.75em' : '0.85em',
        fontWeight: 'bold',
        color: currentColor,
        border: `1px solid ${currentColor}30`,
        zIndex: 11,
        whiteSpace: 'nowrap'
      },

      // Header
      journeyHeader: {
        marginBottom: mobile ? '8px' : '12px',
        textAlign: 'center',
        paddingTop: mobile ? '25px' : '0'
      },

      journeyPath: {
        height: '3px',
        background: `linear-gradient(90deg, #36D7B7, #3498DB, #9B59B6, #E74C3C, #2ECC71, #F39C12, #1ABC9C)`,
        marginBottom: mobile ? '5px' : '8px'
      },

      pathIndicator: {
        position: 'absolute',
        top: '-5px',
        left: `${(notebookPage / (notebookPages.length - 1)) * 100}%`,
        width: mobile ? '12px' : '15px',
        height: mobile ? '12px' : '15px',
        background: currentColor,
        borderRadius: '50%',
        border: '2px solid #ffffff',
        transition: 'left 0.3s ease'
      },

      pageTitle: {
        fontSize: mobile ? '1.1em' : '1.5em',
        color: currentColor,
        fontWeight: 'bold',
        marginBottom: '2px',
        fontFamily: "'Poppins', sans-serif",
        lineHeight: 1.2
      },

      pageSubtitle: {
        fontSize: mobile ? '0.75em' : '0.9em',
        color: '#666666',
        marginBottom: mobile ? '10px' : '15px',
        fontFamily: "'Poppins', sans-serif",
        lineHeight: 1.2
      },

      // Photo and Content Container
      photoContentContainer: {
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        gap: mobile ? '12px' : '15px',
        overflow: 'hidden'
      },

      // Image container
      photoFrame: {
        width: '100%',
        height: mobile ? '30vh' : '35%',
        minHeight: mobile ? '150px' : '200px',
        borderRadius: '8px',
        overflow: 'hidden',
        position: 'relative',
        border: `2px solid ${currentColor}20`,
        flexShrink: 0
      },

      photoImage: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block'
      },

      photoOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        background: 'linear-gradient(transparent, rgba(0,0,0,0.5))',
        color: 'white',
        padding: '6px 8px',
        fontSize: mobile ? '0.7em' : '0.8em',
        textShadow: '0 1px 2px rgba(0,0,0,0.5)'
      },

      // Text content area
      textContent: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: mobile ? '8px' : '12px',
        overflow: 'hidden'
      },

      mainText: {
        fontSize: mobile ? '0.82em' : '0.92em',
        lineHeight: 1.6,
        color: '#444444',
        flex: 1,
        overflowY: 'auto',
        paddingRight: '5px'
      },

      extendedText: {
        fontSize: mobile ? '0.78em' : '0.88em',
        lineHeight: 1.5,
        color: '#666666',
        fontStyle: 'italic',
        padding: mobile ? '8px' : '12px',
        background: `${currentColor}08`,
        borderRadius: '8px',
        borderLeft: `3px solid ${currentColor}`
      },

      // Footer
      journeyFooter: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: mobile ? '10px' : '15px',
        borderTop: `1px solid ${currentColor}20`,
        marginTop: mobile ? '8px' : '12px',
        flexShrink: 0
      },

      pageDecoration: {
        fontSize: mobile ? '1.8em' : '2.2em'
      },

      journeyStats: {
        fontSize: mobile ? '0.7em' : '0.8em',
        color: '#666666',
        textAlign: 'right'
      },

      // Back Button
      backButton: {
        position: 'absolute',
        top: mobile ? '8px' : '12px',
        left: mobile ? '8px' : '15px',
        background: 'rgba(255,255,255,0.95)',
        border: `1px solid ${currentColor}`,
        color: currentColor,
        padding: mobile ? '4px 8px' : '6px 10px',
        fontSize: mobile ? '0.75em' : '0.85em',
        fontWeight: 'bold',
        cursor: 'pointer',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        zIndex: 1001,
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
      },

      // Heart Button
      heartButton: {
        position: 'absolute',
        right: mobile ? '10px' : '15px',
        bottom: mobile ? '10px' : '15px',
        fontSize: mobile ? '2.2em' : '2.8em',
        cursor: 'pointer',
        color: '#FF6B6B',
        zIndex: 10,
        animation: 'heartbeat 2s ease-in-out infinite'
      },

      // Swipe Hint
      swipeHint: {
        position: 'absolute',
        bottom: mobile ? '10px' : '15px',
        left: '50%',
        transform: 'translateX(-50%)',
        fontSize: mobile ? '0.7em' : '0.8em',
        color: '#888888',
        background: 'rgba(255,255,255,0.9)',
        padding: '4px 10px',
        borderRadius: '10px',
        border: '1px solid #e0e0e0'
      }
    };
  };

  const cardStyles = getStyles();

  // Add event listeners for swipe
  useEffect(() => {
    const container = notebookRef.current;
    if (!container) return;

    const handleTouchStartLocal = (e) => handleTouchStart(e);
    const handleTouchEndLocal = (e) => handleTouchEnd(e);

    container.addEventListener('touchstart', handleTouchStartLocal, { passive: true });
    container.addEventListener('touchend', handleTouchEndLocal, { passive: true });

    return () => {
      container.removeEventListener('touchstart', handleTouchStartLocal);
      container.removeEventListener('touchend', handleTouchEndLocal);
    };
  }, [touchStart, notebookPage]);

  // Prevent scrolling on body
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div 
      style={cardStyles.notebookOverlay}
      ref={notebookRef}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={() => setTouchStart(null)}
    >
      <button 
        style={cardStyles.backButton}
        onClick={handleBack}
      >
        ← Back
      </button>

      <div style={cardStyles.notebookContainer}>
        <div style={cardStyles.journeyBook}>
          {/* Timeline Sidebar */}
          <div style={cardStyles.timelineSidebar}>
            <div style={cardStyles.timelineLine}></div>
            {notebookPages.map((_, index) => (
              <div key={index} style={{position: 'relative'}}>
                <div 
                  style={cardStyles.timelineDot(index)}
                  onClick={() => setNotebookPage(index)}
                >
                  {index + 1}
                </div>
                <div style={cardStyles.yearLabel(index)}>
                  Year {index + 1}
                </div>
              </div>
            ))}
          </div>

          {/* Content Area */}
          <div style={cardStyles.contentArea}>
            <div style={cardStyles.pageIndicator}>
              Year {notebookPage + 1} of {notebookPages.length}
            </div>

            <div style={cardStyles.journeyHeader}>
              <div style={cardStyles.journeyPath}>
                <div style={cardStyles.pathIndicator}></div>
              </div>
              <h2 style={cardStyles.pageTitle}>
                {notebookPages[notebookPage].title}
              </h2>
              <div style={cardStyles.pageSubtitle}>
                {notebookPages[notebookPage].subtitle}
              </div>
            </div>

            <div style={cardStyles.photoContentContainer}>
              <div style={cardStyles.photoFrame}>
                <img 
                  src={notebookPages[notebookPage].photo} 
                  alt={`Year ${notebookPage + 1}`}
                  style={cardStyles.photoImage}
                  onError={(e) => {
                    e.target.src = `https://placehold.co/600x400/${notebookPages[notebookPage].color.replace('#', '')}/white?text=Year+${notebookPage + 1}&font=poppins`;
                  }}
                  loading="lazy"
                />
                <div style={cardStyles.photoOverlay}>
                  Year {notebookPage + 1} • Forever Memory
                </div>
              </div>

              <div style={cardStyles.textContent}>
                <div style={cardStyles.mainText}>
                  {notebookPages[notebookPage].content}
                </div>
                
                {notebookPages[notebookPage].extendedText && (
                  <div style={cardStyles.extendedText}>
                    {notebookPages[notebookPage].extendedText}
                  </div>
                )}
              </div>
            </div>

            <div style={cardStyles.journeyFooter}>
              <div style={cardStyles.pageDecoration}>
                {notebookPages[notebookPage].decoration}
              </div>
              <div style={cardStyles.journeyStats}>
                Page {notebookPage + 1} of {notebookPages.length}<br/>
                7 Year Friendship Journey
              </div>
            </div>

            {/* Swipe Hint */}
            {notebookPage === 0 && (
              <div style={cardStyles.swipeHint}>
                Swipe left to continue →
              </div>
            )}

            {/* Heart Button */}
            {notebookPage === notebookPages.length - 1 && (
              <div 
                style={cardStyles.heartButton}
                onClick={handleHeartClick}
                title="Share on WhatsApp"
              >
                💖
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Custom CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Open+Sans:wght@300;400;500&display=swap');
        
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.1); }
          50% { transform: scale(1); }
          75% { transform: scale(1.05); }
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          -webkit-tap-highlight-color: transparent;
        }

        html, body, #root {
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        body {
          font-family: 'Open Sans', sans-serif;
          background: #ffffff;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        /* Scrollbar styling */
        .mainText::-webkit-scrollbar {
          width: 3px;
        }

        .mainText::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.05);
        }

        .mainText::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.1);
          border-radius: 1.5px;
        }

        /* Mobile optimizations */
        @media (max-width: 768px) {
          html, body {
            height: 100vh;
            max-height: -webkit-fill-available;
          }
          
          * {
            -webkit-user-select: none;
            user-select: none;
          }
          
          .mainText, .extendedText {
            -webkit-user-select: text;
            user-select: text;
          }
        }

        /* Ensure full screen on mobile */
        @supports (-webkit-touch-callout: none) {
          .notebookOverlay {
            height: -webkit-fill-available;
          }
        }
      `}</style>
    </div>
  );
};

export default Notebook;