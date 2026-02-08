import React, { useState, useEffect } from 'react';
import { Trophy, Star, Calendar, Award, Palette, Sparkles, ArrowLeft, X, ZoomIn } from 'lucide-react';

// Import all images that were visible in the screenshots
// Art related images
import art2 from './assets/skill/art2.jpg';
import dance from './assets/skill/dance.jpg';
import glasspaint from './assets/skill/glasspaint.jpg';
import groupdance from './assets/skill/groupdance.jpg';
import kalai from './assets/skill/kalai.jpg';
import kolam from './assets/skill/kolam.jpg';
import kolam2 from './assets/skill/kolam2.jpg';
import mehandhi from './assets/skill/mehandhi.jpg';
import rangoli from './assets/skill/rangoli.jpg';

// Academic related images
import english from './assets/skill/english.jpg';
import engoral from './assets/skill/engoral.jpg';
import fifthGrade from './assets/skill/fifthGrade.jpg';
import maths from './assets/skill/maths.jpg';
import orai from './assets/skill/oral.jpg';
import science from './assets/skill/science.jpg';
import social from './assets/skill/social.jpg';
import social2 from './assets/skill/social2.jpg';
import tameng from './assets/skill/tameng.jpg';
import tamil from './assets/skill/tamil.jpg';
import tamil1 from './assets/skill/tamil1.jpg';
import tamildebte from './assets/skill/tamildebte.jpg';
import tamiloral from './assets/skill/tamiloral.jpg';
import thirukural from './assets/skill/thirukural.jpg';

// Sports related images
import sport from './assets/skill/sport.jpg';
import throwball from './assets/skill/throwball.jpg';

// Medal images
import medal1 from './assets/skill/medal1.jpg';
import medal2 from './assets/skill/medal2.jpg';
import medal3 from './assets/skill/medal3.jpg';
import medal4 from './assets/skill/medal4.jpg';
import medal5 from './assets/skill/medal5.jpg';

// Import all qp images (1-28) explicitly
import qp1 from './assets/skill/qp1.jpg';
import qp2 from './assets/skill/qp2.jpg';
import qp3 from './assets/skill/qp3.jpg';
import qp4 from './assets/skill/qp4.jpg';
import qp5 from './assets/skill/qp5.jpg';
import qp6 from './assets/skill/qp6.jpg';
import qp7 from './assets/skill/qp7.jpg';
import qp8 from './assets/skill/qp8.jpg';
import qp9 from './assets/skill/qp9.jpg';
import qp10 from './assets/skill/qp10.jpg';
import qp11 from './assets/skill/qp11.jpg';
import qp12 from './assets/skill/qp12.jpg';
import qp13 from './assets/skill/qp13.jpg';
import qp14 from './assets/skill/qp14.jpg';
import qp15 from './assets/skill/qp15.jpg';
import qp16 from './assets/skill/qp16.jpg';
import qp17 from './assets/skill/qp17.jpg';
import qp18 from './assets/skill/qp18.jpg';
import qp19 from './assets/skill/qp19.jpg';
import qp20 from './assets/skill/qp20.jpg';
import qp21 from './assets/skill/qp21.jpg';
import qp22 from './assets/skill/qp22.jpg';
import qp23 from './assets/skill/qp23.jpg';
import qp24 from './assets/skill/qp24.jpg';
import qp25 from './assets/skill/qp25.jpg';
import qp26 from './assets/skill/qp26.jpg';
import qp27 from './assets/skill/qp27.jpg';
import qp28 from './assets/skill/qp28.jpg';

const SchoolCompetitionPortfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [backHovered, setBackHovered] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check for mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle back navigation
  const handleBack = () => {
    window.history.back();
  };

  // Handle image click to open modal
  const handleImageClick = (competition, e) => {
    e.stopPropagation();
    setSelectedImage(competition);
    setImageLoaded(false);
  };

  // Handle modal close
  const handleCloseModal = () => {
    setSelectedImage(null);
    setImageLoaded(false);
  };

  // Handle image load in modal
  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  // Create competition data with all available images
  const generateCompetitions = () => {
    const competitions = [];
    let id = 1;

    // Sports category entries
    const sportsEntries = [
      {
        name: "200M Sprint Championship",
        year: "2018",
        image: sport,
        description: "Outstanding performance in 200M sprint competition showcasing speed and determination"
      },
      {
        name: "Throwball Tournament",
        year: "2019",
        image: throwball,
        description: "Excellent teamwork and skills demonstrated in inter-school throwball championship"
      },
      {
        name: "Sports Excellence Award",
        year: "2019",
        image: medal1,
        description: "Recognition for exceptional athletic performance in school sports championship"
      },
      {
        name: "Athletics Meet Achievement",
        year: "2018",
        image: medal4,
        description: "Outstanding participation and performance in annual athletics meet"
      }
    ];

    sportsEntries.forEach(entry => {
      competitions.push({
        id: id++,
        category: "sports",
        color: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
        ...entry
      });
    });

    // Cultural category entries
    const culturalEntries = [
      {
        name: "Group Dance Performance",
        year: "2019",
        image: groupdance,
        description: "Spectacular group dance performance at annual cultural fest with perfect synchronization"
      },
      {
        name: "Classical Dance Excellence",
        year: "2018",
        image: dance,
        description: "Beautiful classical dance performance showcasing traditional art and grace"
      },
      {
        name: "Thirukural Recitation",
        year: "2011",
        image: thirukural,
        description: "Excellent recitation of Thirukural with perfect pronunciation and expression"
      },
      {
        name: "Cultural Achievement Award",
        year: "2018",
        image: medal2,
        description: "Recognition for outstanding contribution to school cultural activities"
      }
    ];

    culturalEntries.forEach(entry => {
      competitions.push({
        id: id++,
        category: "cultural",
        color: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
        ...entry
      });
    });

    // Art category entries
    const artEntries = [
      {
        name: "Mehandi Art Mastery",
        year: "2018",
        image: mehandhi,
        description: "Intricate and beautiful mehandi designs showcasing traditional artistry and creativity"
      },
      {
        name: "Traditional Kolam Art",
        year: "2017",
        image: kolam,
        description: "Stunning traditional kolam designs reflecting cultural heritage and artistic skills"
      },
      {
        name: "Kolam Design Excellence",
        year: "2018",
        image: kolam2,
        description: "Creative and symmetrical kolam patterns demonstrating artistic precision"
      },
      {
        name: "Rangoli Art Creation",
        year: "2020",
        image: rangoli,
        description: "Vibrant and colorful rangoli designs showcasing creativity and artistic vision"
      },
      {
        name: "Glass Painting Artistry",
        year: "2020",
        image: glasspaint,
        description: "Beautiful glass painting artwork displaying color harmony and artistic technique"
      },
      {
        name: "Creative Art Expression",
        year: "2017",
        image: art2,
        description: "Innovative art composition showing creativity and artistic development"
      },
      {
        name: "Kalai Art Exhibition",
        year: "2019",
        image: kalai,
        description: "Traditional art exhibition piece reflecting cultural values and artistic skills"
      },
      {
        name: "Artistic Achievement",
        year: "2018",
        image: medal3,
        description: "Recognition for exceptional artistic talent and creative expression"
      }
    ];

    artEntries.forEach(entry => {
      competitions.push({
        id: id++,
        category: "art",
        color: "linear-gradient(135deg, #f97316 0%, #dc2626 100%)",
        ...entry
      });
    });

    // Academic category entries - English
    const academicEnglishEntries = [
      {
        name: "English Elocution Excellence",
        year: "2018",
        image: english,
        description: "Outstanding English elocution performance with excellent pronunciation and confidence"
      },
      {
        name: "English Oral Presentation",
        year: "2017",
        image: engoral,
        description: "Impressive English oral presentation showcasing communication skills and knowledge"
      }
    ];

    academicEnglishEntries.forEach(entry => {
      competitions.push({
        id: id++,
        category: "academic",
        color: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
        ...entry
      });
    });

    // Academic category entries - Math
    const academicMathEntries = [
      {
        name: "Mathematics Olympiad",
        year: "2018",
        image: maths,
        description: "Excellent problem-solving skills demonstrated in mathematics olympiad competition"
      }
    ];

    academicMathEntries.forEach(entry => {
      competitions.push({
        id: id++,
        category: "academic",
        color: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
        ...entry
      });
    });

    // Academic category entries - Science
    const academicScienceEntries = [
      {
        name: "Science Exhibition Project",
        year: "2018",
        image: science,
        description: "Innovative science project demonstrating research skills and scientific understanding"
      }
    ];

    academicScienceEntries.forEach(entry => {
      competitions.push({
        id: id++,
        category: "academic",
        color: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
        ...entry
      });
    });

    // Academic category entries - Social Studies
    const academicSocialEntries = [
      {
        name: "Social Studies Quiz",
        year: "2018",
        image: social,
        description: "Excellent knowledge demonstration in inter-class social studies quiz competition"
      },
      {
        name: "History Knowledge Competition",
        year: "2018",
        image: social2,
        description: "Outstanding performance in history knowledge competition showing deep understanding"
      }
    ];

    academicSocialEntries.forEach(entry => {
      competitions.push({
        id: id++,
        category: "academic",
        color: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
        ...entry
      });
    });

    // Academic category entries - Tamil
    const academicTamilEntries = [
      {
        name: "Tamil Oral Presentation",
        year: "2020",
        image: tamiloral,
        description: "Excellent Tamil language presentation showcasing fluency and cultural knowledge"
      },
      {
        name: "Tamil-English Translation",
        year: "2017",
        image: tameng,
        description: "Outstanding bilingual skills demonstrated in language translation competition"
      },
      {
        name: "Tamil Debate Championship",
        year: "2018",
        image: tamildebte,
        description: "Impressive debating skills and Tamil language proficiency in debate competition"
      },
      {
        name: "Tamil Poetry Recitation",
        year: "2018",
        image: tamil,
        description: "Beautiful Tamil poetry recitation with excellent expression and pronunciation"
      },
      {
        name: "Tamil Essay Writing",
        year: "2018",
        image: tamil1,
        description: "Creative and well-structured Tamil essay showcasing writing skills and creativity"
      }
    ];

    academicTamilEntries.forEach(entry => {
      competitions.push({
        id: id++,
        category: "academic",
        color: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
        ...entry
      });
    });

    // Additional Academic entries
    competitions.push({
      id: id++,
      name: "5th Grade Excellence Award",
      category: "academic",
      year: "5th",
      image: fifthGrade,
      description: "Outstanding academic performance and overall excellence throughout 5th grade",
      color: "linear-gradient(135deg, #10b981 0%, #059669 100%)"
    });

    // Explicitly add all qp images as academic achievements
    const qpEntries = [
      { name: "Tamil", image: qp1, year: "2021" },
      { name: "Tamil", image: qp2, year: "2020" },
      { name: "Maths", image: qp3, year: "2019" },
      { name: "Maths", image: qp4, year: "2019" },
      { name: "Tamil", image: qp5, year: "2019" },
      { name: "History", image: qp6, year: "2019" },
      { name: "Botany", image: qp7, year: "2019" },
      { name: "Geography", image: qp8, year: "2019" },
      { name: "Botany", image: qp9, year: "2019" },
      { name: "Tamil", image: qp10, year: "2019" },
      { name: "Maths", image: qp11, year: "2019" },
      { name: "Geography", image: qp12, year: "2019" },
      { name: "Chemistry", image: qp13, year: "2019" },
      { name: "Tamil", image: qp14, year: "2019" },
      { name: "Tamil", image: qp15, year: "2019" },
      { name: "Botany", image: qp16, year: "2019" },
      { name: "Maths", image: qp17, year: "2019" },
      { name: "Computer", image: qp18, year: "9th" },
      { name: "History", image: qp19, year: "2019" },
      { name: "Civics", image: qp20, year: "2020" },
      { name: "Zoology", image: qp21, year: "2020" },
      { name: "Zoology", image: qp22, year: "2020" },
      { name: "Geography", image: qp23, year: "2020" },
      { name: "Physical Science", image: qp24, year: "2020" },
      { name: "Tamil", image: qp25, year: "2020" },
      { name: "Maths", image: qp26, year: "2020" },
      { name: "Maths", image: qp27, year: "2020" },
      { name: "Tamil", image: qp28, year: "2021" },
    ];

    qpEntries.forEach(entry => {
      competitions.push({
        id: id++,
        category: "academic",
        color: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
        description: `Excellent performance and achievement in ${entry.name.toLowerCase()} demonstrating academic excellence`,
        ...entry
      });
    });

    return competitions;
  };

  const competitions = generateCompetitions();

  const categories = [
    { id: 'all', name: 'All Achievements', icon: Trophy },
    { id: 'sports', name: 'Sports', icon: Award },
    { id: 'cultural', name: 'Cultural', icon: Star },
    { id: 'academic', name: 'Academic', icon: Calendar },
    { id: 'art', name: 'Art', icon: Palette }
  ];

  const filteredCompetitions = selectedCategory === 'all' 
    ? competitions 
    : competitions.filter(comp => comp.category === selectedCategory);

  const cardStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    backdropFilter: 'blur(15px)',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    overflow: 'hidden',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'pointer',
    position: 'relative',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
    width: '100%',
    maxWidth: isMobile ? '100%' : '380px'
  };

  const imageContainerStyle = {
    height: isMobile ? '220px' : '280px',
    background: 'linear-gradient(135deg, #374151 0%, #1f2937 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden'
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #581c87 30%, #7c3aed 70%, #0f172a 100%)',
      fontFamily: "'Inter', 'Arial', sans-serif",
      position: 'relative'
    }}>
      {/* Image Modal - Only Image Display */}
      {selectedImage && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.95)',
            backdropFilter: 'blur(20px)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fadeIn 0.3s ease-out'
          }}
          onClick={handleCloseModal}
        >
          {/* Close Button */}
          <button
            onClick={handleCloseModal}
            style={{
              position: 'absolute',
              top: isMobile ? '20px' : '30px',
              right: isMobile ? '20px' : '30px',
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '50%',
              width: isMobile ? '45px' : '50px',
              height: isMobile ? '45px' : '50px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              color: 'white',
              zIndex: 10001
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.2)';
              e.target.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
              e.target.style.transform = 'scale(1)';
            }}
          >
            <X size={isMobile ? 18 : 20} />
          </button>

          {/* Loading Spinner */}
          {!imageLoaded && (
            <div style={{
              position: 'absolute',
              color: 'white',
              fontSize: isMobile ? '0.9rem' : '1rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '15px'
            }}>
              <div style={{
                width: isMobile ? '35px' : '40px',
                height: isMobile ? '35px' : '40px',
                border: '3px solid rgba(255, 255, 255, 0.3)',
                borderTop: '3px solid #8b5cf6',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></div>
              Loading...
            </div>
          )}

          {/* Full Image Display - Responsive Size */}
          <img
            src={selectedImage.image}
            alt={selectedImage.name}
            onLoad={handleImageLoad}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: isMobile ? '90%' : '600px',
              maxHeight: isMobile ? '400px' : '500px',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain',
              borderRadius: '10px',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
              opacity: imageLoaded ? 1 : 0,
              transition: 'opacity 0.3s ease',
              border: '2px solid rgba(255, 255, 255, 0.1)'
            }}
          />
        </div>
      )}

      {/* Back Arrow Button */}
      <button
        onClick={handleBack}
        onMouseEnter={() => setBackHovered(true)}
        onMouseLeave={() => setBackHovered(false)}
        style={{
          position: 'fixed',
          top: isMobile ? '15px' : '30px',
          left: isMobile ? '15px' : '30px',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          gap: isMobile ? '6px' : '10px',
          padding: isMobile ? '10px 16px' : '12px 20px',
          background: backHovered 
            ? 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)' 
            : 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(15px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '50px',
          color: 'white',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          fontSize: isMobile ? '0.9rem' : '1rem',
          fontWeight: '600',
          boxShadow: backHovered 
            ? '0 8px 25px rgba(139, 92, 246, 0.4)' 
            : '0 4px 15px rgba(0, 0, 0, 0.2)',
          transform: backHovered ? 'translateY(-2px) scale(1.05)' : 'translateY(0) scale(1)'
        }}
      >
        <ArrowLeft size={isMobile ? 18 : 20} />
        <span>{isMobile ? '' : 'Back'}</span>
      </button>

      {/* Animated Background Elements */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0
      }}>
        {[...Array(isMobile ? 10 : 20)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 3 + 2}s ease-in-out infinite alternate`
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div style={{ 
        textAlign: 'center', 
        padding: isMobile ? '80px 15px 40px' : '100px 20px 60px', 
        position: 'relative', 
        zIndex: 1 
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          marginBottom: isMobile ? '20px' : '30px' 
        }}>
          <Sparkles size={isMobile ? 45 : 60} color="#fbbf24" style={{ animation: 'pulse 2s infinite' }} />
        </div>
        
        <h1 style={{
          fontSize: isMobile ? '2.2rem' : 'clamp(3rem, 8vw, 5rem)',
          fontWeight: '900',
          background: 'linear-gradient(90deg, #fbbf24, #ec4899, #8b5cf6, #06d6a0)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: isMobile ? '20px' : '30px',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
          letterSpacing: isMobile ? '-1px' : '-2px',
          padding: isMobile ? '0 10px' : '0'
        }}>
          {isMobile ? 'MY ACHIEVEMENTS' : 'MY ACHIEVEMENTS'}
        </h1>
        
        <p style={{ 
          fontSize: isMobile ? '1rem' : 'clamp(1.2rem, 3vw, 1.8rem)', 
          color: '#e2e8f0', 
          marginBottom: isMobile ? '30px' : '50px',
          fontWeight: '300',
          letterSpacing: isMobile ? '0.5px' : '1px',
          padding: isMobile ? '0 15px' : '0'
        }}>
          {isMobile ? '✨ Journey of Excellence ✨' : '✨ Journey of Excellence & Success ✨'}
        </p>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: isMobile ? '25px' : '60px', 
          marginBottom: isMobile ? '40px' : '80px', 
          flexWrap: 'wrap' 
        }}>
          <div style={{ textAlign: 'center', padding: isMobile ? '15px' : '20px' }}>
            <div style={{ 
              fontSize: isMobile ? '1.8rem' : 'clamp(2rem, 5vw, 3.5rem)', 
              fontWeight: '900', 
              color: '#fbbf24',
              textShadow: '0 0 20px rgba(251, 191, 36, 0.5)'
            }}>
              {competitions.length}
            </div>
            <div style={{ 
              color: '#cbd5e1', 
              fontSize: isMobile ? '0.9rem' : '1.1rem', 
              fontWeight: '500' 
            }}>
              Total Achievements
            </div>
          </div>
          <div style={{ textAlign: 'center', padding: isMobile ? '15px' : '20px' }}>
            <div style={{ 
              fontSize: isMobile ? '1.8rem' : 'clamp(2rem, 5vw, 3.5rem)', 
              fontWeight: '900', 
              color: '#ec4899',
              textShadow: '0 0 20px rgba(236, 72, 153, 0.5)'
            }}>
              4
            </div>
            <div style={{ 
              color: '#cbd5e1', 
              fontSize: isMobile ? '0.9rem' : '1.1rem', 
              fontWeight: '500' 
            }}>
              Categories
            </div>
          </div>
          <div style={{ textAlign: 'center', padding: isMobile ? '15px' : '20px' }}>
            <div style={{ 
              fontSize: isMobile ? '1.8rem' : 'clamp(2rem, 5vw, 3.5rem)', 
              fontWeight: '900', 
              color: '#8b5cf6',
              textShadow: '0 0 20px rgba(139, 92, 246, 0.5)'
            }}>
              2
            </div>
            <div style={{ 
              color: '#cbd5e1', 
              fontSize: isMobile ? '0.9rem' : '1.1rem', 
              fontWeight: '500' 
            }}>
              Years
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div style={{ 
        maxWidth: '900px', 
        margin: '0 auto', 
        padding: isMobile ? '0 15px 40px' : '0 20px 60px', 
        position: 'relative', 
        zIndex: 1 
      }}>
        <div style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          justifyContent: 'center', 
          gap: isMobile ? '12px' : '20px' 
        }}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: isMobile ? '8px' : '12px',
                padding: isMobile ? '12px 18px' : '16px 28px',
                background: selectedCategory === category.id 
                  ? 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)' 
                  : 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(15px)',
                border: selectedCategory === category.id 
                  ? '2px solid rgba(139, 92, 246, 0.5)' 
                  : '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '50px',
                color: 'white',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                fontSize: isMobile ? '0.9rem' : '1.1rem',
                fontWeight: '600',
                boxShadow: selectedCategory === category.id 
                  ? '0 8px 25px rgba(139, 92, 246, 0.4)' 
                  : '0 4px 15px rgba(0, 0, 0, 0.2)',
                transform: selectedCategory === category.id 
                  ? isMobile 
                    ? 'translateY(-2px) scale(1.03)' 
                    : 'translateY(-3px) scale(1.05)' 
                  : 'translateY(0) scale(1)',
                width: isMobile ? 'calc(50% - 6px)' : 'auto',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                if (selectedCategory !== category.id) {
                  e.target.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.target.style.transform = isMobile 
                    ? 'translateY(-1px) scale(1.01)' 
                    : 'translateY(-2px) scale(1.02)';
                  e.target.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.3)';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedCategory !== category.id) {
                  e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
                }
              }}
            >
              <category.icon size={isMobile ? 18 : 22} />
              {isMobile ? category.name.split(' ')[0] : category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Competitions Grid */}
      <div style={{ 
        maxWidth: '1400px', 
        margin: '0 auto', 
        padding: isMobile ? '0 15px 60px' : '0 20px 100px', 
        position: 'relative', 
        zIndex: 1 
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile 
            ? '1fr' 
            : 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: isMobile ? '20px' : '30px',
          justifyItems: 'center',
          padding: isMobile ? '0 10px' : '0'
        }}>
          {filteredCompetitions.map((competition, index) => (
            <div
              key={competition.id}
              style={{
                ...cardStyle,
                transform: hoveredIndex === index && !isMobile
                  ? 'translateY(-15px) scale(1.03)' 
                  : hoveredIndex === index && isMobile
                  ? 'translateY(-5px) scale(1.01)'
                  : 'translateY(0) scale(1)',
                boxShadow: hoveredIndex === index 
                  ? '0 25px 50px rgba(0, 0, 0, 0.4)' 
                  : '0 8px 32px rgba(0, 0, 0, 0.2)',
              }}
              onMouseEnter={() => !isMobile && setHoveredIndex(index)}
              onMouseLeave={() => !isMobile && setHoveredIndex(null)}
              onClick={(e) => handleImageClick(competition, e)}
            >
              {/* Image Container */}
              <div style={imageContainerStyle}>
                {/* Zoom Icon Overlay */}
                <div style={{
                  position: 'absolute',
                  top: isMobile ? '10px' : '15px',
                  right: isMobile ? '10px' : '15px',
                  background: 'rgba(0, 0, 0, 0.7)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '50%',
                  width: isMobile ? '40px' : '45px',
                  height: isMobile ? '40px' : '45px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: hoveredIndex === index || isMobile ? 1 : 0,
                  transition: 'all 0.3s ease',
                  zIndex: 2
                }}>
                  <ZoomIn size={isMobile ? 18 : 20} color="white" />
                </div>

                <img
                  src={competition.image}
                  alt={competition.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'all 0.4s ease',
                    transform: hoveredIndex === index && !isMobile ? 'scale(1.1)' : 'scale(1)',
                    filter: hoveredIndex === index && !isMobile ? 'brightness(1.1)' : 'brightness(1)'
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; color: #94a3b8; padding: 20px;">
                        <div style="font-size: ${isMobile ? '2rem' : '3rem'}; margin-bottom: ${isMobile ? '10px' : '15px'};">🏆</div>
                        <div style="font-size: ${isMobile ? '1rem' : '1.1rem'}; font-weight: 600; text-align: center;">${competition.name}</div>
                      </div>
                    `;
                  }}
                />

                {/* Gradient Overlay */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '50%',
                  background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.8))',
                  opacity: hoveredIndex === index || isMobile ? 1 : 0.7,
                  transition: 'opacity 0.3s ease'
                }} />
              </div>

              {/* Content */}
              <div style={{ padding: isMobile ? '20px' : '30px' }}>
                {/* Category Badge */}
                <div style={{
                  display: 'inline-block',
                  padding: isMobile ? '6px 12px' : '8px 16px',
                  background: competition.color,
                  borderRadius: '25px',
                  fontSize: isMobile ? '0.75rem' : '0.85rem',
                  fontWeight: '700',
                  color: 'white',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  marginBottom: isMobile ? '15px' : '20px',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
                }}>
                  {competition.category}
                </div>

                {/* Title */}
                <h3 style={{
                  fontSize: isMobile ? '1.2rem' : '1.4rem',
                  fontWeight: '700',
                  color: 'white',
                  marginBottom: isMobile ? '12px' : '15px',
                  lineHeight: '1.3',
                  textShadow: '1px 1px 2px rgba(0, 0, 0, 0.5)'
                }}>
                  {competition.name}
                </h3>

                {/* Description */}
                <p style={{
                  color: '#cbd5e1',
                  fontSize: isMobile ? '0.9rem' : '1rem',
                  lineHeight: isMobile ? '1.5' : '1.6',
                  marginBottom: isMobile ? '20px' : '25px',
                  opacity: 0.9,
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {competition.description}
                </p>

                {/* Footer */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: isMobile ? '15px' : '20px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: isMobile ? '6px' : '8px',
                    color: '#fbbf24',
                    fontSize: isMobile ? '0.9rem' : '1rem',
                    fontWeight: '600'
                  }}>
                    <Calendar size={isMobile ? 16 : 18} />
                    {competition.year}
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: isMobile ? '6px' : '8px',
                    color: '#8b5cf6',
                    fontSize: isMobile ? '0.8rem' : '0.9rem',
                    fontWeight: '600'
                  }}>
                    <Trophy size={isMobile ? 14 : 16} />
                    Achievement
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results Message */}
        {filteredCompetitions.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: isMobile ? '50px 20px' : '80px 20px',
            color: '#94a3b8',
            fontSize: isMobile ? '1rem' : '1.2rem'
          }}>
            <div style={{ 
              fontSize: isMobile ? '3rem' : '4rem', 
              marginBottom: isMobile ? '15px' : '20px' 
            }}>
              🔍
            </div>
            <div>No achievements found in this category.</div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        textAlign: 'center',
        padding: isMobile ? '40px 15px' : '60px 20px',
        background: 'rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(15px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: isMobile ? '20px' : '30px',
          marginBottom: isMobile ? '20px' : '30px',
          flexWrap: 'wrap'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? '8px' : '10px',
            color: '#fbbf24',
            fontSize: isMobile ? '0.9rem' : '1.1rem',
            fontWeight: '600'
          }}>
            <Star size={isMobile ? 18 : 20} />
            {isMobile ? 'Excellence' : 'Excellence'}
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? '8px' : '10px',
            color: '#ec4899',
            fontSize: isMobile ? '0.9rem' : '1.1rem',
            fontWeight: '600'
          }}>
            <Award size={isMobile ? 18 : 20} />
            {isMobile ? 'Dedication' : 'Dedication'}
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? '8px' : '10px',
            color: '#8b5cf6',
            fontSize: isMobile ? '0.9rem' : '1.1rem',
            fontWeight: '600'
          }}>
            <Trophy size={isMobile ? 18 : 20} />
            {isMobile ? 'Success' : 'Success'}
          </div>
        </div>

        <p style={{
          color: '#94a3b8',
          fontSize: isMobile ? '0.85rem' : '1rem',
          fontWeight: '500',
          letterSpacing: isMobile ? '0.5px' : '1px',
          padding: isMobile ? '0 10px' : '0',
          lineHeight: isMobile ? '1.4' : '1.5'
        }}>
          "Success is not final, failure is not fatal: it is the courage to continue that counts."
        </p>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes pulse {
          0%, 100% { 
            opacity: 1; 
            transform: scale(1); 
          }
          50% { 
            opacity: 0.8; 
            transform: scale(1.05); 
          }
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-20px); }
        }

        /* Responsive Design */
        @media (max-width: 1200px) {
          .grid {
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          }
        }
        
        @media (max-width: 768px) {
          .header {
            padding: 70px 15px 30px !important;
          }
          
          .header h1 {
            font-size: 2rem !important;
          }
          
          .stats {
            gap: 20px !important;
          }
          
          .stat-item {
            padding: 12px !important;
          }
          
          .category-buttons {
            flex-direction: column;
            align-items: center;
          }
          
          .category-button {
            width: 90% !important;
            margin: 5px 0;
          }
          
          .competition-card {
            margin: 0 10px;
          }
          
          .image-container {
            height: 200px !important;
          }
          
          .modal-image {
            max-width: 95% !important;
            max-height: 350px !important;
          }
        }
        
        @media (max-width: 480px) {
          .header {
            padding: 60px 10px 20px !important;
          }
          
          .header h1 {
            font-size: 1.8rem !important;
            letter-spacing: 0px !important;
          }
          
          .stats {
            gap: 15px !important;
            flex-direction: column;
          }
          
          .stat-item {
            width: 80%;
            max-width: 200px;
          }
          
          .back-button {
            top: 10px !important;
            left: 10px !important;
            padding: 8px 14px !important;
            font-size: 0.8rem !important;
          }
          
          .competition-grid {
            padding: 0 5px !important;
            gap: 15px !important;
          }
          
          .card-content {
            padding: 15px !important;
          }
          
          .footer {
            padding: 30px 10px !important;
          }
          
          .footer-values {
            flex-direction: column;
            gap: 15px !important;
          }
        }
        
        @media (max-width: 320px) {
          .header h1 {
            font-size: 1.6rem !important;
          }
          
          .category-button {
            padding: 10px 15px !important;
            font-size: 0.8rem !important;
          }
          
          .card-title {
            font-size: 1.1rem !important;
          }
          
          .card-description {
            font-size: 0.85rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default SchoolCompetitionPortfolio;