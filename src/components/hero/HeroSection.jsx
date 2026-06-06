import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import banners from '../../mock/banners/banners.json';
import Button from '../common/Button';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto cycle slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  return (
    <section className="relative w-full h-[50vh] sm:h-[60vh] lg:h-[75vh] overflow-hidden bg-gray-900">
      
      {/* Slides */}
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`
            absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out
            ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}
          `}
        >
          {/* Background Image with Dark Overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[6000ms] ease-out scale-105"
            style={{ 
              backgroundImage: `url(${banner.image})`,
              transform: index === currentSlide ? 'scale(1.0)' : 'scale(1.05)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          
          {/* Banner Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-xl text-white space-y-4 md:space-y-6">
                
                {/* Badge */}
                {banner.badge && (
                  <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase bg-blue-600/90 text-white animate-bounce">
                    {banner.badge}
                  </span>
                )}
                
                {/* Header */}
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight leading-none animate-fadeIn">
                  {banner.title}
                </h1>
                
                {/* Subtitle */}
                <p className="text-sm sm:text-lg text-gray-200 leading-relaxed font-medium animate-fadeIn delay-100">
                  {banner.subtitle}
                </p>
                
                {/* CTA Button */}
                <div className="pt-2 animate-fadeIn delay-200">
                  <Link to={banner.ctaLink}>
                    <Button variant="primary" size="lg">
                      {banner.ctaText}
                    </Button>
                  </Link>
                </div>

              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Nav Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/30 hover:bg-black/50 text-white border border-white/10 backdrop-blur-sm transition-all active:scale-90"
        aria-label="Previous Slide"
      >
        <FiChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/30 hover:bg-black/50 text-white border border-white/10 backdrop-blur-sm transition-all active:scale-90"
        aria-label="Next Slide"
      >
        <FiChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2.5">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`
              h-2 rounded-full transition-all duration-300
              ${index === currentSlide ? 'w-8 bg-blue-600' : 'w-2 bg-white/40'}
            `}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

    </section>
  );
};

export default HeroSection;
