// Componente Carrossel - Slideshow com controles e autoplay
import React, { useState, useEffect } from 'react';

const Carousel = ({ slides, autoPlay = true, interval = 5000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Navegação para o slide anterior
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Navegação para o próximo slide
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  // Autoplay do carrossel
  useEffect(() => {
    if (autoPlay && slides.length > 1) {
      const timer = setInterval(() => {
        nextSlide();
      }, interval);
      return () => clearInterval(timer);
    }
  }, [autoPlay, interval, slides.length]);

  if (!slides || slides.length === 0) return null;

  return (
    <div className="carousel">
      <div className="carousel-container">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`carousel-slide ${index === currentIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="carousel-overlay">
              <div className="carousel-content">
                <h2>{slide.title}</h2>
                <p>{slide.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Botões de navegação */}
      {slides.length > 1 && (
        <>
          <button className="carousel-btn prev" onClick={prevSlide}>
            <i className="ri-arrow-left-s-line"></i>
          </button>
          <button className="carousel-btn next" onClick={nextSlide}>
            <i className="ri-arrow-right-s-line"></i>
          </button>
        </>
      )}

      {/* Indicadores de slides */}
      <div className="carousel-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>

      <style jsx="true">{`
        .carousel {
          position: relative;
          width: 100%;
          height: 600px;
          overflow: hidden;
        }

        .carousel-container {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .carousel-slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          opacity: 0;
          transition: opacity 0.5s ease;
        }

        .carousel-slide.active {
          opacity: 1;
        }

        .carousel-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .carousel-content {
          text-align: center;
          color: white;
          max-width: 800px;
          padding: 20px;
        }

        .carousel-content h2 {
          font-size: 3rem;
          margin-bottom: 20px;
          animation: fadeInUp 0.8s ease;
        }

        .carousel-content p {
          font-size: 1.2rem;
          animation: fadeInUp 0.8s ease 0.2s both;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .carousel-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.3);
          backdrop-filter: blur(5px);
          border: none;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.3s ease;
          color: white;
          font-size: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .carousel-btn:hover {
          background: rgba(255, 255, 255, 0.5);
          transform: translateY(-50%) scale(1.1);
        }

        .prev {
          left: 20px;
        }

        .next {
          right: 20px;
        }

        .carousel-dots {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 10px;
        }

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.5);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dot.active {
          background: white;
          width: 30px;
          border-radius: 6px;
        }

        @media (max-width: 768px) {
          .carousel {
            height: 400px;
          }
          
          .carousel-content h2 {
            font-size: 1.8rem;
          }
          
          .carousel-btn {
            width: 35px;
            height: 35px;
            font-size: 18px;
          }
        }
      `}</style>
    </div>
  );
};

export default Carousel;