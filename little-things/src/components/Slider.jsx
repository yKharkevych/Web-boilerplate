import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { slides } from '../data/slides'
import '../styles/Slider.scss'

export const Slider = () => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const currentSlide = slides[currentIndex]
    const [isPaused, setIsPaused] = useState(false)

    function nextSlide() {
        setCurrentIndex(prev => (prev + 1) % slides.length)
    }

    function prevSlide() {
        setCurrentIndex(prev => (prev - 1 + slides.length) % slides.length)
    }

    useEffect(() => {
        if (isPaused) return

        const interval = setInterval(() => {
            nextSlide()
        }, 5000)

        return () => clearInterval(interval)
    }, [currentIndex, isPaused])

    return (
        <section className="slider"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                    setIsPaused(false)
                }
            }}
        >
            <div className="slider-container">
                <button
                    className="slider-prev"
                    type="button"
                    onClick={prevSlide}
                    aria-label="Попередній слайд"
                >
                    <ChevronLeft size={24} />
                </button>

                <div className="slider-slide"  key={currentSlide.id}>
                    <img
                        className="slider-image"
                        src={`${import.meta.env.BASE_URL}${currentSlide.image}`}
                        alt={currentSlide.alt}
                    />

                    <div className="slider-content">
                        <h2 className="slider-title">
                            {currentSlide.title}
                        </h2>

                        <p className="slider-description">
                            {currentSlide.description}
                        </p>
                    </div>
                </div>

                <button
                    className="slider-next"
                    type="button"
                    onClick={nextSlide}
                    aria-label="Наступний слайд"
                >
                    <ChevronRight size={24} />
                </button>
            </div>

            <div className="slider-dots">
                {slides.map((slide, index) => (
                    <button
                        key={slide.id}
                        className={`slider-dot ${index === currentIndex ? 'active' : ''}`}
                        type="button"
                        onClick={() => setCurrentIndex(index)}
                        aria-label={`Перейти до слайда ${index + 1}`}
                        aria-pressed={index === currentIndex}
                    />
                ))}
            </div>
        </section>
    )
}