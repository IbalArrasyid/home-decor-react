import { useEffect, useMemo, useState } from 'react'
import './Hero.css'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

const defaultSlides = [
  {
    id: 's1',
    image:
      'src/assets/img/CLEARANCE-SALE-2025-PC-2.jpg',
    // title: 'Expert Advice',
    // headline: 'FREE HOME VISITS',
    // sub: 'FOR MEASUREMENTS & DESIGN CONSULTANCY',
    // cta: { label: 'Call Us', href: '#' },
  },
  {
    id: 's2',
    image:
      'https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=2000&auto=format&fit=crop',
    title: 'New Collections',
    headline: 'CURTAINS & FABRICS',
    sub: 'Find textures that match your style',
    cta: { label: 'Shop Now', href: '#' },
  },
  {
    id: 's3',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2000&auto=format&fit=crop',
    title: 'Seasonal Offers',
    headline: 'UP TO 40% OFF',
    sub: 'On selected wallpapers and rugs',
    cta: { label: 'Explore', href: '#' },
  },
]

function Hero({ slides = defaultSlides, autoPlayMs = 6000, height = 520 }) {
  const [index, setIndex] = useState(0)
  const total = slides.length

  const safeSlides = useMemo(() => (Array.isArray(slides) && slides.length ? slides : defaultSlides), [slides])

  const go = (dir) => {
    setIndex((prev) => {
      if (dir === 'next') return (prev + 1) % total
      if (dir === 'prev') return (prev - 1 + total) % total
      return prev
    })
  }

  useEffect(() => {
    const id = window.setInterval(() => go('next'), autoPlayMs)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlayMs, total])

  return (
    <section className="hd-hero" style={{ height }}>
      <div className="hd-hero__viewport" aria-roledescription="carousel">
        <div
          className="hd-hero__track"
          style={{ transform: `translateX(-${index * 100}vw)` }}
        >
          {safeSlides.map((s) => (
            <div
              className="hd-hero__slide"
              key={s.id}
              role="group"
              aria-label={s.headline}
              style={{ backgroundImage: `url(${s.image})`, height }}
            >
              <div className="hd-hero__overlay">
                <div className="hd-hero__content">
                  {s.title && <div className="hd-hero__eyebrow">{s.title}</div>}
                  {s.headline && <h2 className="hd-hero__headline">{s.headline}</h2>}
                  {s.sub && <div className="hd-hero__sub">{s.sub}</div>}
                  {s.cta?.label && (
                    <a className="hd-hero__btn" href={s.cta.href || '#'}>
                      {s.cta.label}
                      <span className="hd-hero__btnarrow">➜</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="hd-hero__nav hd-hero__nav--prev" aria-label="Previous" onClick={() => go('prev')}>
          <FiChevronLeft />
        </button>
        <button className="hd-hero__nav hd-hero__nav--next" aria-label="Next" onClick={() => go('next')}>
          <FiChevronRight />
        </button>

        <div className="hd-hero__dots" role="tablist" aria-label="Slide selectors">
          {safeSlides.map((s, i) => (
            <button
              key={s.id}
              className={`hd-hero__dot ${i === index ? 'is-active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero


