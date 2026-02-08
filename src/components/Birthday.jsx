import React, { useState, useEffect, useRef } from 'react';
import { Heart, Star, Sparkles, Gift, Cake, PartyPopper } from 'lucide-react';

// Import all birthday images with correct extensions
import image1 from '../assets/birthday/image1.jpg';
import image2 from '../assets/birthday/image2.jpg';
import image3 from '../assets/birthday/image3.jpg';
import image4 from '../assets/birthday/image4.jpg';
import image5 from '../assets/birthday/image5.jpg';
import image6 from '../assets/birthday/image6.jpg';
import image7 from '../assets/birthday/image7.jpg';
import image8 from '../assets/birthday/image8.jpg';
import image9 from '../assets/birthday/image9.jpg';
import image10 from '../assets/birthday/image10.jpg';
import image11 from '../assets/birthday/image11.jpg';
import image12 from '../assets/birthday/image12.jpg';
import image13 from '../assets/birthday/image13.jpg';
import image14 from '../assets/birthday/image14.jpg';
import image15 from '../assets/birthday/image15.jpg';
import image16 from '../assets/birthday/image16.jpg';
import image17 from '../assets/birthday/image17.jpg';
import image18 from '../assets/birthday/image18.jpg';
import image19 from '../assets/birthday/image19.jpg';
import image20 from '../assets/birthday/image20.jpg';

// Import background song
import birthdaySong from '../assets/birthday/song.mp3';

const Birthday = () => {
  const [currentLetterIndex, setCurrentLetterIndex] = useState(0);
  const [showImage, setShowImage] = useState(false);
  const [phase, setPhase] = useState('letters'); // 'letters', 'name', 'complete'
  const [currentNameIndex, setCurrentNameIndex] = useState(0);
  const [showFinalImages, setShowFinalImages] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);

  // Audio ref for background music
  const audioRef = useRef(null);

  // Birthday message and name (NO SPACE)
  const birthdayText = "HAPPYBIRTHDAY";
  const name = "VARNIGA"; // You can change this
  const age = "20TH";

  // Images for each letter of "HAPPYBIRTHDAY" (13 letters, no space)
  const letterImages = [
    image1,  // H
    image2,  // A
    image3,  // P
    image4,  // P (reusing image3)
    image5,  // Y
    image6,  // B
    image7,  // I
    image8,  // R
    image9,  // T
    image10, // H
    image11, // D (reusing image1 instead of image11)
    image12, // A
    image13, // Y
  ];

  // Images for name letters "VARNIGA" (7 letters)
  const nameImages = [
    image14, // V
    image15, // A
    image16, // R
    image17, // N
    image18, // I
    image19, // G
    image20  // A
  ];

  // Final celebration images (using all 10 images)
  const celebrationImages = [
    image1, image2, image3, image4, image5,
    image6, image7, image8, image9, image10,
  ];

  // Function to start background music
  const startMusic = () => {
    if (audioRef.current && !musicStarted) {
      audioRef.current.play().catch(error => {
        console.log('Audio play failed:', error);
      });
      setMusicStarted(true);
    }
  };

  // Function to stop background music
  const stopMusic = () => {
    if (audioRef.current && musicStarted) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setMusicStarted(false);
    }
  };

  useEffect(() => {
    if (phase === 'letters') {
      // Start music when first letter 'H' appears
      if (currentLetterIndex === 0 && !showImage && !musicStarted) {
        startMusic();
      }

      const timer = setTimeout(() => {
        if (!showImage) {
          setShowImage(true);
        } else {
          setShowImage(false);
          if (currentLetterIndex < birthdayText.length - 1) {
            setCurrentLetterIndex(prev => prev + 1);
          } else {
            // Stop music when all letters of "HAPPYBIRTHDAY" are finished
            stopMusic();
            setPhase('name');
            setCurrentLetterIndex(0);
          }
        }
      }, 1000);

      return () => clearTimeout(timer);
    } else if (phase === 'name') {
      const timer = setTimeout(() => {
        if (!showImage) {
          setShowImage(true);
        } else {
          setShowImage(false);
          if (currentNameIndex < name.length - 1) {
            setCurrentNameIndex(prev => prev + 1);
          } else {
            setPhase('complete');
          }
        }
      }, 1000);

      return () => clearTimeout(timer);
    } else if (phase === 'complete') {
      const timer = setTimeout(() => {
        setShowFinalImages(true);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [currentLetterIndex, showImage, phase, currentNameIndex, birthdayText.length, name.length, musicStarted]);

  // Cleanup audio on component unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  const getCurrentLetter = () => {
    if (phase === 'letters') {
      return birthdayText[currentLetterIndex];
    } else if (phase === 'name') {
      return name[currentNameIndex];
    }
    return '';
  };

  const getCurrentImage = () => {
    if (phase === 'letters') {
      return letterImages[currentLetterIndex];
    } else if (phase === 'name') {
      return nameImages[currentNameIndex];
    }
    return '';
  };

  const getCompletedText = () => {
    if (phase === 'letters') {
      return birthdayText.slice(0, currentLetterIndex);
    } else if (phase === 'name') {
      return birthdayText + ' ' + name.slice(0, currentNameIndex);
    } else {
      return `${age} ${birthdayText} ${name}!`;
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #ff6b6b 0%, #feca57 25%, #48dbfb 50%, #ff9ff3 75%, #54a0ff 100%)',
      backgroundSize: '400% 400%',
      animation: 'gradientShift 8s ease infinite',
      fontFamily: "'Comic Sans MS', cursive, sans-serif",
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Audio */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        style={{ display: 'none' }}
      >
        <source src={birthdaySong} type="audio/mpeg" />
        <source src={birthdaySong} type="audio/wav" />
        <source src={birthdaySong} type="audio/ogg" />
        Your browser does not support the audio element.
      </audio>

      {/* Music Control Button (Optional - for user interaction if autoplay fails) */}
      {phase === 'letters' && currentLetterIndex === 0 && !musicStarted && (
        <button
          onClick={startMusic}
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 1000,
            padding: '10px 20px',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            color: '#333',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = 'white';
            e.target.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
            e.target.style.transform = 'scale(1)';
          }}
        >
          🎵 Play Music
        </button>
      )}

      {/* Music Status Indicator */}
      {musicStarted && phase === 'letters' && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 1000,
          padding: '10px 20px',
          backgroundColor: 'rgba(0, 255, 0, 0.8)',
          borderRadius: '25px',
          color: 'white',
          fontSize: '14px',
          fontWeight: 'bold',
          animation: 'pulse 2s infinite'
        }}>
          🎵 Music Playing
        </div>
      )}

      {/* Floating Background Elements */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0
      }}>
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 4 + 3}s ease-in-out infinite alternate`,
              animationDelay: Math.random() * 2 + 's'
            }}
          >
            {i % 4 === 0 && <Heart size={20 + Math.random() * 20} color="rgba(255, 255, 255, 0.7)" />}
            {i % 4 === 1 && <Star size={15 + Math.random() * 15} color="rgba(255, 255, 255, 0.6)" />}
            {i % 4 === 2 && <Sparkles size={18 + Math.random() * 18} color="rgba(255, 255, 255, 0.8)" />}
            {i % 4 === 3 && <Gift size={16 + Math.random() * 16} color="rgba(255, 255, 255, 0.5)" />}
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh',
        padding: '50px 20px',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Completed Text Display */}
        <div style={{
          fontSize: 'clamp(2rem, 8vw, 4rem)',
          fontWeight: '900',
          color: 'white',
          textShadow: '3px 3px 6px rgba(0, 0, 0, 0.3)',
          marginBottom: '30px',
          textAlign: 'center',
          letterSpacing: '3px'
        }}>
          {getCompletedText()}
        </div>

        {/* Current Letter/Image Display */}
        {phase !== 'complete' && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '30px'
          }}>
            {/* Current Letter - TEXT ONLY */}
            {!showImage && (
              <div style={{
                fontSize: 'clamp(6rem, 20vw, 12rem)',
                fontWeight: '900',
                color: 'white',
                textShadow: '8px 8px 16px rgba(0, 0, 0, 0.6)',
                animation: 'letterPop 0.5s ease-out',
                background: 'linear-gradient(45deg, #ff6b6b, #feca57, #48dbfb)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(5px 5px 10px rgba(0, 0, 0, 0.4))',
                textAlign: 'center',
                lineHeight: '1',
                fontFamily: "'Arial Black', sans-serif"
              }}>
                {getCurrentLetter()}
              </div>
            )}

            {/* Current Image */}
            {showImage && (
              <div style={{
                animation: 'imageSlideIn 0.8s ease-out'
              }}>
                <img
                  src={getCurrentImage()}
                  alt={`Image for letter ${getCurrentLetter()}`}
                  style={{
                    width: '350px',
                    height: '350px',
                    objectFit: 'cover',
                    borderRadius: '25px',
                    border: '6px solid white',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
                    transform: 'rotate(-3deg)'
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div style="
                        width: 350px; 
                        height: 350px; 
                        background: linear-gradient(135deg, #ff6b6b, #feca57, #48dbfb);
                        border-radius: 25px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 5rem;
                        color: white;
                        border: 6px solid white;
                        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
                        transform: rotate(-3deg);
                        font-weight: 900;
                      ">
                        ${getCurrentLetter()}
                      </div>
                    `;
                  }}
                />
              </div>
            )}
          </div>
        )}

        {/* Final Celebration Message */}
        {phase === 'complete' && (
          <div style={{
            textAlign: 'center',
            animation: 'celebrationBounce 1s ease-out'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '20px',
              marginBottom: '30px'
            }}>
              <Cake size={60} color="white" style={{ animation: 'bounce 2s infinite' }} />
              <PartyPopper size={60} color="white" style={{ animation: 'bounce 2s infinite 0.5s' }} />
              <Gift size={60} color="white" style={{ animation: 'bounce 2s infinite 1s' }} />
            </div>
            
            <div style={{
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              color: 'white',
              textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
              marginBottom: '20px'
            }}>
              🎉 Wishing you an amazing year ahead! 🎉
            </div>
          </div>
        )}
      </div>

      {/* Final Images Grid */}
      {showFinalImages && (
        <div style={{
          padding: '50px 20px',
          position: 'relative',
          zIndex: 1
        }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: 'clamp(2rem, 6vw, 3rem)',
            color: 'white',
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
            marginBottom: '40px',
            fontWeight: '900'
          }}>
            🎊 Celebration Gallery 🎊
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            {celebrationImages.map((image, index) => (
              <div
                key={index}
                style={{
                  animation: `imageAppear 0.8s ease-out ${index * 0.1}s both`,
                  transform: `rotate(${Math.random() * 10 - 5}deg)`,
                  transition: 'transform 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'rotate(0deg) scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = `rotate(${Math.random() * 10 - 5}deg) scale(1)`;
                }}
              >
                <img
                  src={image}
                  alt={`Celebration ${index + 1}`}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '15px',
                    border: '3px solid white',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
                    cursor: 'pointer'
                  }}
                  onError={(e) => {
                    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff'];
                    const emojis = ['🎂', '🎁', '🎈', '🎉', '🎊'];
                    e.target.style.background = `linear-gradient(135deg, ${colors[index % 5]}, ${colors[(index + 1) % 5]})`;
                    e.target.style.display = 'flex';
                    e.target.style.alignItems = 'center';
                    e.target.style.justifyContent = 'center';
                    e.target.style.fontSize = '3rem';
                    e.target.style.color = 'white';
                    e.target.innerHTML = emojis[index % 5];
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes letterPop {
          0% { 
            transform: scale(0) rotate(-180deg); 
            opacity: 0; 
          }
          50% { 
            transform: scale(1.2) rotate(-90deg); 
          }
          100% { 
            transform: scale(1) rotate(0deg); 
            opacity: 1; 
          }
        }

        @keyframes imageSlideIn {
          0% { 
            transform: translateY(50px) rotate(-10deg) scale(0.8); 
            opacity: 0; 
          }
          100% { 
            transform: translateY(0) rotate(-3deg) scale(1); 
            opacity: 1; 
          }
        }

        @keyframes celebrationBounce {
          0% { 
            transform: scale(0) translateY(-100px); 
            opacity: 0; 
          }
          50% { 
            transform: scale(1.1) translateY(-20px); 
          }
          100% { 
            transform: scale(1) translateY(0); 
            opacity: 1; 
          }
        }

        @keyframes imageAppear {
          0% { 
            transform: scale(0) rotate(180deg); 
            opacity: 0; 
          }
          100% { 
            transform: scale(1) rotate(0deg); 
            opacity: 1; 
          }
        }

        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          100% { transform: translateY(-20px) rotate(10deg); }
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }

        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.7; }
          100% { opacity: 1; }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .celebration-grid {
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 15px;
          }
        }
      `}</style>
    </div>
  );
};

export default Birthday;
