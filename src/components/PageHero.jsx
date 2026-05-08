import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

function PageHero({ tag, title, desc, image, images = [], thumbs = [], slideContent = [] }) {
  const slides = useMemo(() => (images.length ? images : [image]), [images, image])
  const previewThumbs = useMemo(() => (thumbs.length ? thumbs : slides), [thumbs, slides])
  const contentSlides = useMemo(() => {
    if (slideContent.length) return slideContent
    return slides.map(() => ({ tag, title, desc }))
  }, [slideContent, slides, tag, title, desc])
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (slides.length <= 1) return undefined
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length)
    }, 5200)
    return () => clearInterval(timer)
  }, [slides.length])

  const goPrev = () => setActive((prev) => (prev - 1 + slides.length) % slides.length)
  const goNext = () => setActive((prev) => (prev + 1) % slides.length)

  return (
    <section className="relative min-h-[calc(100vh-76px)] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.img
          key={slides[active]}
          src={slides[active]}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          initial={{ opacity: 0.25, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.2, scale: 1.05 }}
          transition={{ duration: 0.95, ease: 'easeInOut' }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-[#02060fcc] via-[#02060f99] to-[#02060f5a]" />
      <div className="absolute inset-0 bg-black/35" />

      <div className="relative mx-auto flex min-h-[calc(100vh-76px)] max-w-7xl items-center px-6 py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={`page-hero-card-${active}`}
            initial={{ opacity: 0, y: 42 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl border border-white/85 bg-[#03060cd1] p-6 shadow-[0_22px_90px_rgba(0,0,0,0.58)] backdrop-blur-[2px] md:p-8"
          >
            <div className="pointer-events-none absolute -left-2 -top-2 h-8 w-40 border-l-4 border-t-4 border-white" />
            <div className="pointer-events-none absolute -bottom-2 -left-2 h-8 w-40 border-b-4 border-l-4 border-white" />

            <span className="text-lg font-medium text-white/95 md:text-2xl">{contentSlides[active]?.tag || tag}</span>
            <h1 className="mt-3 max-w-lg text-4xl font-extrabold leading-[1.05] text-white md:text-5xl">
              {contentSlides[active]?.title || title}
            </h1>
            <p className="mt-4 max-w-lg text-sm text-slate-100 md:text-base">
              {contentSlides[active]?.desc || desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/45 p-3 text-white md:left-7"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={goNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/45 p-3 text-white md:right-7"
          >
            <ChevronRight size={18} />
          </button>

          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-4">
            {slides.map((slide, idx) => (
              <motion.button
                key={slide}
                type="button"
                onClick={() => setActive(idx)}
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: 1,
                  y: [0, -5, 0],
                  scale: idx === active ? 1.08 : 1,
                }}
                transition={{
                  opacity: { duration: 0.35, delay: idx * 0.06 },
                  y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.15 },
                  scale: { duration: 0.25 },
                }}
                whileHover={{ y: -8, scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                className={`h-16 w-16 overflow-hidden rounded-full border-4 transition ${idx === active ? 'border-cyan-300' : 'border-white/40'}`}
              >
                <motion.img
                  src={previewThumbs[idx] || slide}
                  alt="carousel preview"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  animate={{ scale: idx === active ? 1.08 : 1 }}
                  transition={{ duration: 0.35 }}
                />
              </motion.button>
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default PageHero
