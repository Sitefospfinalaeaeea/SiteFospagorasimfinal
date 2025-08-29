import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselImage {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

interface HeroCarouselProps {
  images: CarouselImage[];
  autoplayDelay?: number;
  transitionDuration?: number;
  showText?: boolean;
  showButton?: boolean;
}

const HeroCarousel: React.FC<HeroCarouselProps> = ({
  images,
  autoplayDelay = 5000,
  transitionDuration = 800,
  showText = true,
  showButton = true
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Autoplay functionality
  useEffect(() => {
    if (isHovered || images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, autoplayDelay);

    return () => clearInterval(interval);
  }, [isHovered, autoplayDelay, images.length]);

  // Handle slide change with transition lock
  const handleSlideChange = useCallback((newIndex: number) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    setCurrentIndex(newIndex);
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, transitionDuration);
  }, [isTransitioning, transitionDuration]);

  const goToPrevious = () => {
    const newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    handleSlideChange(newIndex);
  };

  const goToNext = () => {
    const newIndex = (currentIndex + 1) % images.length;
    handleSlideChange(newIndex);
  };

  const goToSlide = (index: number) => {
    handleSlideChange(index);
  };

  // Calculate slide position and transforms based on reference image
  const getSlideTransform = (index: number) => {
    const diff = index - currentIndex;
    const totalSlides = images.length;
    
    // Normalize the difference to handle wrap-around
    let normalizedDiff = diff;
    if (Math.abs(diff) > totalSlides / 2) {
      normalizedDiff = diff > 0 ? diff - totalSlides : diff + totalSlides;
    }
    
    if (normalizedDiff === 0) {
      // Center card - prominent and straight
      return {
        transform: 'translateX(0%) translateZ(120px) rotateY(0deg) scale(1.15)',
        zIndex: 20,
        opacity: 1,
        filter: 'brightness(1) contrast(1.05)'
      };
    } else if (normalizedDiff === -1) {
      // Left card - rotated and positioned like in reference
      return {
        transform: 'translateX(-35%) translateZ(-40px) rotateY(25deg) rotateX(5deg) scale(0.95)',
        zIndex: 15,
        opacity: 0.9,
        filter: 'brightness(0.9)'
      };
    } else if (normalizedDiff === 1) {
      // Right card - rotated and positioned like in reference
      return {
        transform: 'translateX(35%) translateZ(-40px) rotateY(-25deg) rotateX(5deg) scale(0.95)',
        zIndex: 15,
        opacity: 0.9,
        filter: 'brightness(0.9)'
      };
    } else {
      // Hidden cards
      const direction = normalizedDiff > 0 ? 1 : -1;
      return {
        transform: `translateX(${direction * 120}%) translateZ(-200px) rotateY(${-direction * 45}deg) scale(0.6)`,
        zIndex: 5,
        opacity: 0,
        filter: 'brightness(0.7)'
      };
    }
  };

  // Touch/swipe handling for mobile
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      goToNext();
    } else if (isRightSwipe) {
      goToPrevious();
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-[100vh] bg-gradient-to-b from-[#032024] to-[#174e61] overflow-hidden pt-8"
      role="region"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background overlay with subtle pattern */}
      <div className="absolute inset-0 bg-black/10 z-0"></div>
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle at 25% 25%, white 2px, transparent 2px)',
        backgroundSize: '50px 50px'
      }}></div>
      
      {/* Main content container */}
      <div className="relative z-10 container mx-auto px-4 py-16 md:py-20 lg:py-24">
        {/* Header text */}
        {showText && (
          <div className="text-center text-white mb-16 md:mb-20 lg:mb-24">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Você perdeu seus filhos <br />
              <span className="text-[#43a879]">para o mundo?</span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-6 max-w-4xl mx-auto leading-relaxed">
              O Instituto FOSP foi criado para ajudar você a trazê-los de volta.
            </p>
            <p className="text-base md:text-lg lg:text-xl max-w-4xl mx-auto opacity-90">
              A rebeldia, o afastamento de Deus e a destruição da família não são normais, são ataques espirituais. 
              E existe uma arma poderosa para vencê-los!
            </p>
          </div>
        )}

        {/* 3D Carousel Container */}
        <div className="relative max-w-6xl mx-auto">
          {/* Carousel viewport with enhanced 3D perspective */}
          <div 
            className="relative h-96 md:h-[450px] lg:h-[520px] xl:h-[580px]"
            style={{ 
              perspective: '1200px',
              perspectiveOrigin: 'center center'
            }}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            {/* Slides container */}
            <div 
              className="relative w-full h-full flex items-center justify-center"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {images.map((image, index) => {
                const slideStyle = getSlideTransform(index);
                
                return (
                  <div
                    key={index}
                    className="absolute inset-0 flex items-center justify-center transition-all duration-700 ease-out cursor-pointer"
                    style={{
                      ...slideStyle,
                      transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                      transitionDuration: `${transitionDuration}ms`,
                      transformStyle: 'preserve-3d'
                    }}
                    onClick={() => index !== currentIndex && goToSlide(index)}
                  >
                    <div className="relative w-full max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl mx-auto">
                      {/* Image container without white background */}
                      <div className="relative overflow-hidden">
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-auto object-contain max-h-[480px]"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={goToPrevious}
            disabled={isTransitioning}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-30 bg-gradient-to-r from-[#032024] to-[#174e61] hover:from-[#041a1d] hover:to-[#134049] disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 md:p-3 rounded-full transition-all duration-200 shadow-xl backdrop-blur-sm border border-white/20"
            aria-label="Slide anterior"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          
          <button
            onClick={goToNext}
            disabled={isTransitioning}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-30 bg-gradient-to-r from-[#032024] to-[#174e61] hover:from-[#041a1d] hover:to-[#134049] disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 md:p-3 rounded-full transition-all duration-200 shadow-xl backdrop-blur-sm border border-white/20"
            aria-label="Próximo slide"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          {/* Dots navigation */}
          <div className="flex justify-center mt-8 space-x-3">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                disabled={isTransitioning}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index 
                    ? 'bg-[#43a879] scale-125 shadow-lg' 
                    : 'bg-white/50 hover:bg-white/70'
                } disabled:cursor-not-allowed`}
                aria-label={`Ir para slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* CTA Button */}
        {showButton && (
          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-[#43a879] to-[#2d8a5a] hover:from-[#3a9668] hover:to-[#267a4f] text-white px-10 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl border border-white/20">
              QUERO ME INSCREVER AGORA
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroCarousel;