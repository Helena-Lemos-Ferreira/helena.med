'use client'

import { useState, useEffect } from 'react'

interface CarouselProps {
  images: string[]
  autoPlay?: boolean
  autoPlayInterval?: number
}

export default function Carousel({ images, autoPlay = true, autoPlayInterval = 5000 }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (!autoPlay || images.length <= 1) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, autoPlayInterval)

    return () => clearInterval(interval)
  }, [autoPlay, autoPlayInterval, images.length])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length)
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
  }

  if (!images || images.length === 0) {
    return null
  }

  return (
    <div className="carousel-container" style={{
      position: 'relative',
      width: '100%',
      height: '400px',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 8px 32px rgba(0, 123, 191, 0.15)',
      border: '2px solid var(--unifacef-blue)'
    }}>
      {/* Slides */}
      <div className="carousel-slides" style={{
        display: 'flex',
        width: `${images.length * 100}%`,
        height: '100%',
        transform: `translateX(-${currentIndex * (100 / images.length)}%)`,
        transition: 'transform 0.5s ease-in-out'
      }}>
        {images.map((image, index) => (
          <div
            key={index}
            className="carousel-slide"
            style={{
              width: `${100 / images.length}%`,
              height: '100%',
              position: 'relative',
              backgroundImage: `url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              alignItems: 'end'
            }}
          >
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="carousel-arrow carousel-arrow-left"
            style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(255, 255, 255, 0.9)',
              border: '2px solid var(--unifacef-blue)',
              borderRadius: '50%',
              width: '48px',
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '20px',
              color: 'var(--unifacef-blue)',
              transition: 'all 0.3s ease',
              zIndex: 3
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--unifacef-blue)'
              e.currentTarget.style.color = 'white'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)'
              e.currentTarget.style.color = 'var(--unifacef-blue)'
            }}
          >
            ←
          </button>
          <button
            onClick={goToNext}
            className="carousel-arrow carousel-arrow-right"
            style={{
              position: 'absolute',
              right: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(255, 255, 255, 0.9)',
              border: '2px solid var(--unifacef-blue)',
              borderRadius: '50%',
              width: '48px',
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '20px',
              color: 'var(--unifacef-blue)',
              transition: 'all 0.3s ease',
              zIndex: 3
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--unifacef-blue)'
              e.currentTarget.style.color = 'white'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)'
              e.currentTarget.style.color = 'var(--unifacef-blue)'
            }}
          >
            →
          </button>
        </>
      )}

      {/* Indicators */}
      {images.length > 1 && (
        <div className="carousel-indicators" style={{
          position: 'absolute',
          bottom: '16px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '8px',
          zIndex: 3
        }}>
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className="carousel-indicator"
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                border: '2px solid white',
                background: index === currentIndex ? 'white' : 'transparent',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}