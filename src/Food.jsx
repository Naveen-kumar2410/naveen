import React, { useState, useEffect, useRef } from "react";
import { Box, Typography, Card, CardMedia, Modal, Fade, Button } from "@mui/material";

function Food() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [nextMediaIndex, setNextMediaIndex] = useState(null);
  const videoRef = useRef(null);
  const imageTimerRef = useRef(null);
  
  const foodImages = Array.from(
    { length: 96 },
    (_, i) => `/food/food${i + 1}.jpg`
  );

  // Media array - image will show for 4 seconds, then videos play (auto-repeats)
  const mediaItems = [
    { type: "image", src: "/food/anbin-koodu.png", duration: 10000 },
    { type: "video", src: "/food/fvideo1.mp4" },
    { type: "video", src: "/food/fvideo2.mp4" },
    { type: "video", src: "/food/fvideo3.mp4" },
  ];

  const displayedImages = showAll ? foodImages : foodImages.slice(0, 8);
  const currentMedia = mediaItems[currentMediaIndex];
  const nextMedia = nextMediaIndex !== null ? mediaItems[nextMediaIndex] : null;

  // Handle video end - move to next media with transition
  const handleVideoEnd = () => {
    const nextIndex = (currentMediaIndex + 1) % mediaItems.length;
    setNextMediaIndex(nextIndex);
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentMediaIndex(nextIndex);
      setNextMediaIndex(null);
      setIsTransitioning(false);
    }, 1000);
  };

  // Handle media transitions
  useEffect(() => {
    if (currentMedia.type === "image") {
      // Show image for specified duration
      setIsPlaying(false);
      imageTimerRef.current = setTimeout(() => {
        const nextIndex = (currentMediaIndex + 1) % mediaItems.length;
        setNextMediaIndex(nextIndex);
        setIsTransitioning(true);
        setTimeout(() => {
          setCurrentMediaIndex(nextIndex);
          setNextMediaIndex(null);
          setIsTransitioning(false);
        }, 1000);
      }, currentMedia.duration);
    } else if (currentMedia.type === "video") {
      // Play video
      setIsPlaying(true);
      if (videoRef.current) {
        videoRef.current.load();
        videoRef.current.play().catch(error => {
          console.log("Video autoplay prevented:", error);
        });
      }
    }

    // Cleanup timer on unmount or index change
    return () => {
      if (imageTimerRef.current) {
        clearTimeout(imageTimerRef.current);
      }
    };
  }, [currentMediaIndex, currentMedia]);

  const handleBack = () => {
    window.history.back();
  };

  const handleImageClick = (src, e) => {
    e.stopPropagation();
    setSelectedImage(src);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  const handleViewAll = () => {
    setShowAll(true);
  };

  // Handle manual media navigation
  const handleMediaClick = (index) => {
    if (index !== currentMediaIndex) {
      setNextMediaIndex(index);
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentMediaIndex(index);
        setNextMediaIndex(null);
        setIsTransitioning(false);
      }, 1000);
    }
  };

  return (
    <Box 
      sx={{ 
        p: { xs: 1.5, sm: 2 }, 
        background: "linear-gradient(135deg, #fff8e7 0%, #ffe8cc 50%, #fff8e7 100%)",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      {/* Decorative overlay */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "200px",
          background: "linear-gradient(180deg, rgba(90,62,27,0.03) 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Fixed Back Arrow - Always Visible */}
      <Box
        sx={{
          position: "fixed",
          top: { xs: 15, sm: 20 },
          left: { xs: 15, sm: 20 },
          fontSize: { xs: "1.5rem", sm: "1.8rem", md: "2rem" },
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          gap: { xs: 1, sm: 1.5 },
          color: "#5a3e1b",
          fontWeight: "bold",
          transition: "all 0.3s ease",
          zIndex: 1000,
          background: "rgba(255, 248, 231, 0.95)",
          padding: { xs: "6px 12px", sm: "8px 16px", md: "10px 18px" },
          borderRadius: "50px",
          boxShadow: "0 4px 20px rgba(90,62,27,0.2)",
          "&:hover": { 
            color: "#8b5a2b",
            transform: "translateX(-5px)",
            boxShadow: "0 6px 25px rgba(90,62,27,0.3)",
          },
        }}
        onClick={handleBack}
      >
        ← 
        <Typography sx={{ fontSize: { xs: "0.75rem", sm: "0.85rem", md: "0.95rem" }, fontWeight: 600 }}>
          Back
        </Typography>
      </Box>

      {/* Main Banner with Image/Video Rotation - 3D Flip Effect */}
      <Box sx={{ textAlign: "center", mb: 4, position: "relative", zIndex: 5 }}>
        <Box
          sx={{
            position: "relative",
            width: "100%",
            maxWidth: currentMedia.type === "image" 
              ? { xs: "95%", sm: "90%", md: "85%", lg: "80%" } 
              : { xs: "280px", sm: "320px", md: "380px", lg: "420px" },
            margin: "0 auto",
            perspective: "2000px",
            transformStyle: "preserve-3d",
          }}
        >
          {/* 3D Flip Container */}
          <Box
            sx={{
              position: "relative",
              width: "100%",
              transformStyle: "preserve-3d",
              transition: "transform 1s cubic-bezier(0.4, 0.2, 0.2, 1)",
              transform: isTransitioning 
                ? "rotateY(180deg) scale(0.9)" 
                : "rotateY(0deg) scale(1)",
            }}
          >
            {/* Current Media - Front Face */}
            <Box
              sx={{
                position: "relative",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 20px 60px rgba(90,62,27,0.25)",
                width: "100%",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: "linear-gradient(180deg, transparent 70%, rgba(90,62,27,0.15) 100%)",
                  zIndex: 1,
                  pointerEvents: "none",
                }
              }}
            >
              {/* Display Image */}
              {currentMedia.type === "image" && (
                <Box
                  sx={{
                    animation: !isTransitioning ? "zoomInRotate 0.8s ease-out" : "none",
                    "@keyframes zoomInRotate": {
                      "0%": {
                        opacity: 0,
                        transform: "scale(0.3) rotate(-45deg)",
                      },
                      "50%": {
                        transform: "scale(1.1) rotate(5deg)",
                      },
                      "100%": {
                        opacity: 1,
                        transform: "scale(1) rotate(0deg)",
                      },
                    },
                  }}
                >
                  <img
                    src={currentMedia.src}
                    alt="Anbin Koodu"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      objectFit: "contain",
                    }}
                  />
                </Box>
              )}

              {/* Display Video */}
              {currentMedia.type === "video" && (
                <Box
                  sx={{
                    animation: !isTransitioning ? "spiralIn 0.8s ease-out" : "none",
                    "@keyframes spiralIn": {
                      "0%": {
                        opacity: 0,
                        transform: "scale(0.1) rotate(360deg)",
                      },
                      "60%": {
                        transform: "scale(1.15) rotate(-15deg)",
                      },
                      "100%": {
                        opacity: 1,
                        transform: "scale(1) rotate(0deg)",
                      },
                    },
                  }}
                >
                  <video
                    ref={videoRef}
                    key={currentMediaIndex}
                    autoPlay
                    muted
                    playsInline
                    onEnded={handleVideoEnd}
                    style={{
                      width: "100%",
                      height: "auto",
                      maxHeight: "550px",
                      objectFit: "contain",
                      display: "block",
                      backgroundColor: "#000",
                      borderRadius: "20px",
                    }}
                  >
                    <source src={currentMedia.src} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </Box>
              )}

              {/* Animated border glow effect */}
              <Box
                sx={{
                  position: "absolute",
                  top: -2,
                  left: -2,
                  right: -2,
                  bottom: -2,
                  borderRadius: "22px",
                  background: "linear-gradient(45deg, #5a3e1b, #8b5a2b, #d4a574, #8b5a2b, #5a3e1b)",
                  backgroundSize: "300% 300%",
                  animation: "gradientShift 3s ease infinite",
                  zIndex: -1,
                  opacity: 0.6,
                  "@keyframes gradientShift": {
                    "0%": { backgroundPosition: "0% 50%" },
                    "50%": { backgroundPosition: "100% 50%" },
                    "100%": { backgroundPosition: "0% 50%" },
                  },
                }}
              />
            </Box>

            {/* Next Media - Back Face (for flip transition) */}
            {nextMedia && isTransitioning && (
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow: "0 20px 60px rgba(90,62,27,0.25)",
                  width: "100%",
                  transform: "rotateY(180deg)",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
              >
                {nextMedia.type === "image" ? (
                  <img
                    src={nextMedia.src}
                    alt="Next"
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                      objectFit: "contain",
                    }}
                  />
                ) : (
                  <Box
                    sx={{
                      width: "100%",
                      height: "550px",
                      backgroundColor: "#000",
                      borderRadius: "20px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Typography sx={{ color: "#fff", fontSize: "1.2rem" }}>
                      Loading Video...
                    </Typography>
                  </Box>
                )}
              </Box>
            )}
          </Box>

          {/* Particle explosion effect during transition */}
          {isTransitioning && (
            <>
              {[...Array(12)].map((_, i) => (
                <Box
                  key={i}
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                    background: `linear-gradient(45deg, #8b5a2b, #d4a574)`,
                    animation: `particle${i} 1s ease-out forwards`,
                    zIndex: 10,
                    "@keyframes particle0": {
                      "0%": { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
                      "100%": { transform: "translate(-50%, -150px) scale(0)", opacity: 0 },
                    },
                    "@keyframes particle1": {
                      "0%": { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
                      "100%": { transform: "translate(100px, -120px) scale(0)", opacity: 0 },
                    },
                    "@keyframes particle2": {
                      "0%": { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
                      "100%": { transform: "translate(150px, -50px) scale(0)", opacity: 0 },
                    },
                    "@keyframes particle3": {
                      "0%": { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
                      "100%": { transform: "translate(120px, 100px) scale(0)", opacity: 0 },
                    },
                    "@keyframes particle4": {
                      "0%": { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
                      "100%": { transform: "translate(-50%, 150px) scale(0)", opacity: 0 },
                    },
                    "@keyframes particle5": {
                      "0%": { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
                      "100%": { transform: "translate(-120px, 100px) scale(0)", opacity: 0 },
                    },
                    "@keyframes particle6": {
                      "0%": { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
                      "100%": { transform: "translate(-150px, -50px) scale(0)", opacity: 0 },
                    },
                    "@keyframes particle7": {
                      "0%": { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
                      "100%": { transform: "translate(-100px, -120px) scale(0)", opacity: 0 },
                    },
                    "@keyframes particle8": {
                      "0%": { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
                      "100%": { transform: "translate(80px, -80px) scale(0)", opacity: 0 },
                    },
                    "@keyframes particle9": {
                      "0%": { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
                      "100%": { transform: "translate(130px, 80px) scale(0)", opacity: 0 },
                    },
                    "@keyframes particle10": {
                      "0%": { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
                      "100%": { transform: "translate(-80px, 130px) scale(0)", opacity: 0 },
                    },
                    "@keyframes particle11": {
                      "0%": { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
                      "100%": { transform: "translate(-130px, -80px) scale(0)", opacity: 0 },
                    },
                  }}
                />
              ))}
            </>
          )}

          {/* Rotating ring effect */}
          {isTransitioning && (
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: { xs: "200px", sm: "300px", md: "400px" },
                height: { xs: "200px", sm: "300px", md: "400px" },
                border: "3px solid #8b5a2b",
                borderRadius: "50%",
                transform: "translate(-50%, -50%)",
                animation: "rotateRing 1s linear infinite",
                opacity: 0.6,
                zIndex: 5,
                "@keyframes rotateRing": {
                  "0%": { 
                    transform: "translate(-50%, -50%) rotate(0deg) scale(0.5)",
                    opacity: 0,
                  },
                  "50%": { 
                    opacity: 0.6,
                  },
                  "100%": { 
                    transform: "translate(-50%, -50%) rotate(360deg) scale(1.5)",
                    opacity: 0,
                  },
                },
              }}
            />
          )}

          {/* Progress indicators with enhanced animation */}
          <Box
            sx={{
              position: "absolute",
              bottom: -60,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: 1.5,
              zIndex: 3,
              background: "rgba(0,0,0,0.5)",
              padding: "12px 20px",
              borderRadius: "30px",
              backdropFilter: "blur(15px)",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            {mediaItems.map((item, index) => (
              <Box
                key={index}
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: currentMediaIndex === index 
                    ? "#fff" 
                    : "rgba(255,255,255,0.4)",
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                  cursor: "pointer",
                  boxShadow: currentMediaIndex === index 
                    ? "0 0 20px rgba(255,255,255,0.9), 0 0 40px rgba(139,90,43,0.6)" 
                    : "none",
                  transform: currentMediaIndex === index ? "scale(1.5)" : "scale(1)",
                  border: item.type === "image" 
                    ? "2px solid #fff" 
                    : currentMediaIndex === index 
                      ? "2px solid #8b5a2b" 
                      : "none",
                  animation: currentMediaIndex === index 
                    ? "pulse 1.5s ease-in-out infinite" 
                    : "none",
                  "@keyframes pulse": {
                    "0%, 100%": { 
                      boxShadow: "0 0 20px rgba(255,255,255,0.9), 0 0 40px rgba(139,90,43,0.6)" 
                    },
                    "50%": { 
                      boxShadow: "0 0 30px rgba(255,255,255,1), 0 0 60px rgba(139,90,43,0.8)" 
                    },
                  },
                  "&:hover": {
                    transform: "scale(1.3)",
                    backgroundColor: "#fff",
                  },
                }}
                onClick={() => handleMediaClick(index)}
              />
            ))}
          </Box>
        </Box>

        {/* Enhanced title section with entrance animation */}
        <Box 
          sx={{ 
            mt: 10,
            animation: "fadeInUp 1s ease-out 0.3s backwards",
            "@keyframes fadeInUp": {
              from: {
                opacity: 0,
                transform: "translateY(30px)",
              },
              to: {
                opacity: 1,
                transform: "translateY(0)",
              },
            },
          }}
        >
          {/* Decorative line with text */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              mb: 2,
            }}
          >
            <Box 
              sx={{ 
                width: { xs: 40, md: 80 }, 
                height: "2px", 
                background: "linear-gradient(90deg, transparent, #8b5a2b)",
                animation: "expandLeft 1s ease-out 0.5s backwards",
                "@keyframes expandLeft": {
                  from: { width: 0 },
                  to: { width: "100%" },
                },
              }} 
            />
            <Typography
              sx={{
                fontSize: { xs: "0.85rem", sm: "1rem" },
                color: "#8b5a2b",
                letterSpacing: "0.25em",
                fontWeight: 500,
              }}
            >
              WELCOME TO
            </Typography>
            <Box 
              sx={{ 
                width: { xs: 40, md: 80 }, 
                height: "2px", 
                background: "linear-gradient(90deg, #8b5a2b, transparent)",
                animation: "expandRight 1s ease-out 0.5s backwards",
                "@keyframes expandRight": {
                  from: { width: 0 },
                  to: { width: "100%" },
                },
              }} 
            />
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",
              background: "linear-gradient(135deg, #5a3e1b 0%, #8b5a2b 50%, #5a3e1b 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
              letterSpacing: "0.02em",
              mb: 1,
              animation: "textShine 2s ease-in-out infinite",
              backgroundSize: "200% auto",
              "@keyframes textShine": {
                "0%, 100%": { backgroundPosition: "0% center" },
                "50%": { backgroundPosition: "100% center" },
              },
            }}
          >
            ANBIN KOODU
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "1rem", sm: "1.2rem" },
              color: "#5a3e1b",
              fontStyle: "italic",
              fontWeight: 300,
            }}
          >
            Our Special Dishes
          </Typography>
        </Box>
      </Box>

      {/* Food Images - Responsive Grid with enhanced animations */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, 1fr)",
            sm: "repeat(3, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: { xs: 3, sm: 4, md: 6 },
          mt: 6,
          position: "relative",
          zIndex: 5,
        }}
      >
        {displayedImages.map((src, index) => (
          <Card
            key={index}
            onClick={(e) => handleImageClick(src, e)}
            sx={{
              borderRadius: "50%",
              overflow: "hidden",
              aspectRatio: "1 / 1",
              border: "4px solid #8b5a2b",
              boxShadow: "0 8px 24px rgba(90,62,27,0.2)",
              transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
              cursor: "pointer",
              position: "relative",
              animation: `fadeInUp 0.6s ease-out ${index * 0.04}s backwards`,
              "@keyframes fadeInUp": {
                from: {
                  opacity: 0,
                  transform: "translateY(30px)",
                },
                to: {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              },
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 50%)",
                opacity: 0,
                transition: "opacity 0.4s ease",
                zIndex: 1,
              },
              "&:hover": {
                transform: "scale(1.12) rotate(5deg)",
                boxShadow: "0 16px 48px rgba(90,62,27,0.4)",
                border: "4px solid #5a3e1b",
                zIndex: 20,
              },
              "&:hover::before": {
                opacity: 1,
              },
            }}
          >
            <CardMedia
              component="img"
              image={src}
              alt={`Food ${index + 1}`}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.4s ease",
              }}
            />
          </Card>
        ))}
      </Box>

      {/* View All Button */}
      {!showAll && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 8,
            mb: 4,
          }}
        >
          <Button
            onClick={handleViewAll}
            sx={{
              px: 6,
              py: 2,
              fontSize: { xs: "1rem", sm: "1.2rem" },
              fontWeight: 700,
              color: "#fff",
              background: "linear-gradient(135deg, #5a3e1b 0%, #8b5a2b 100%)",
              borderRadius: "50px",
              textTransform: "none",
              boxShadow: "0 8px 24px rgba(90,62,27,0.3)",
              transition: "all 0.4s ease",
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: "-100%",
                width: "100%",
                height: "100%",
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                transition: "left 0.6s ease",
              },
              "&:hover": {
                transform: "translateY(-4px) scale(1.05)",
                boxShadow: "0 12px 32px rgba(90,62,27,0.4)",
                background: "linear-gradient(135deg, #6b4b23 0%, #9d6b33 100%)",
              },
              "&:hover::before": {
                left: "100%",
              },
            }}
          >
            🍽️ View All Dishes ({foodImages.length})
          </Button>
        </Box>
      )}

      {/* Fullscreen Modal for images */}
      <Modal
        open={Boolean(selectedImage)}
        onClose={handleCloseModal}
        closeAfterTransition
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backdropFilter: "blur(8px)",
        }}
        BackdropProps={{
          sx: {
            backgroundColor: "rgba(0, 0, 0, 0.85)",
          },
        }}
      >
        <Fade in={Boolean(selectedImage)}>
          <Box
            sx={{
              position: "relative",
              outline: "none",
              maxWidth: "90vw",
              maxHeight: "90vh",
            }}
          >
            {/* Close button */}
            <Box
              onClick={handleCloseModal}
              sx={{
                position: "absolute",
                top: -50,
                right: 0,
                color: "#fff",
                fontSize: "2.5rem",
                cursor: "pointer",
                zIndex: 10,
                fontWeight: "bold",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "scale(1.2) rotate(90deg)",
                  color: "#ff6b6b",
                },
              }}
            >
              ✕
            </Box>
            
            <Box
              sx={{
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 24px 80px rgba(0,0,0,0.6)",
              }}
            >
              <img
                src={selectedImage}
                alt="Full size"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block",
                  maxHeight: "90vh",
                }}
              />
            </Box>
          </Box>
        </Fade>
      </Modal>

      {/* Footer tagline */}
      <Box
        sx={{
          mt: 8,
          pt: 4,
          textAlign: "center",
          borderTop: "2px solid rgba(90,62,27,0.15)",
        }}
      >
        <Typography
          sx={{
            color: "#8b5a2b",
            fontStyle: "italic",
            fontSize: { xs: "0.9rem", sm: "1rem" },
          }}
        >
          Savor every moment, one dish at a time ✨
        </Typography>
      </Box>
    </Box>
  );
}

export default Food;
