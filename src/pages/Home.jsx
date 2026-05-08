import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import heroDevelopment from '../assets/hero section images/home hero section images/full stack development.jpeg'
import heroEcom from '../assets/hero section images/home hero section images/ecom.jpeg'
import heroSeo from '../assets/hero section images/home hero section images/SEO.jpeg'
import heroGraphic from '../assets/hero section images/home hero section images/graphic designing.jpeg'

const homeHighlights = [
  {
    title: 'End-to-End Product Delivery',
    desc: 'From discovery and UX to deployment and scale support under one execution team.',
  },
  {
    title: 'Commerce and Marketplace Systems',
    desc: 'Integrated operations across TikTok Shop, eBay, Amazon, Etsy, and Walmart ecosystems.',
  },
  {
    title: 'Automation and AI Enablement',
    desc: 'Workflow automation, chatbot systems, and AI integrations for operational efficiency.',
  },
]

const homeServicePillars = [
  ['Development', 'MERN, MEAN, React Native, CRM/ERP, SAP, SaaS platforms.'],
  ['E-commerce', 'Store setup, marketplace sync, inventory workflows, and conversion optimization.'],
  ['SEO & Growth', 'Technical SEO, On Page, Off Page, AEO, GEO, and analytics-led strategy.'],
  ['Graphic Designing', 'Brand assets, ad creatives, social visuals, and UI visual systems.'],
]

const processSteps = ['Discovery', 'Planning', 'Design', 'Development', 'Testing', 'Launch']

const heroSlides = [
  {
    bg: heroDevelopment,
    thumb: heroDevelopment,
    kicker: 'Full Stack Development',
    title: 'Full stack products built to scale.',
    desc: 'MERN, MEAN, React Native, AI Chatbots, CRM, ERP, SAP, SaaS.',
  },
  {
    bg: heroEcom,
    thumb: heroEcom,
    kicker: 'E-commerce Development',
    title: 'Commerce systems engineered for conversion.',
    desc: 'TikTok Shop, eBay, Amazon, Etsy, Walmart marketplace workflows.',
  },
  {
    bg: heroSeo,
    thumb: heroSeo,
    kicker: 'SEO Optimization',
    title: 'Technical SEO with measurable growth.',
    desc: 'Technical SEO, On Page, Off Page, AEO, GEO.',
  },
  {
    bg: heroGraphic,
    thumb: heroGraphic,
    kicker: 'Graphic Designing',
    title: 'High-impact brand visuals for digital growth.',
    desc: 'Modern creatives for ads, social, and brand presence.',
  },
]

function Home() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % heroSlides.length)
    }, 5200)
    return () => clearInterval(timer)
  }, [])

  return (
    <>
      <section className="relative min-h-[calc(100vh-76px)] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={heroSlides[active].bg}
            src={heroSlides[active].bg}
            alt="Premium software engineering workspace"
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
              key={`hero-card-${active}`}
              initial={{ opacity: 0, y: 42 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-xl border border-white/85 bg-[#03060cd1] p-6 shadow-[0_22px_90px_rgba(0,0,0,0.58)] backdrop-blur-[2px] md:p-8"
            >
              <div className="pointer-events-none absolute -left-2 -top-2 h-8 w-40 border-l-4 border-t-4 border-white" />
              <div className="pointer-events-none absolute -bottom-2 -left-2 h-8 w-40 border-b-4 border-l-4 border-white" />

              <span className="text-lg font-medium text-white/95 md:text-2xl">
                {heroSlides[active].kicker}
              </span>
              <h1 className="mt-3 max-w-lg text-4xl font-extrabold leading-[1.05] text-white md:text-5xl">
                {heroSlides[active].title}
              </h1>
              <p className="mt-4 max-w-lg text-sm text-slate-100 md:text-base">
                {heroSlides[active].desc}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/portfolio" className="inline-flex items-center gap-2 border border-white bg-white px-6 py-2.5 text-sm font-extrabold uppercase tracking-wide text-slate-950 transition hover:bg-cyan-300">
                  Start Project <ArrowRight size={16} />
                </Link>
                <Link to="/portfolio" className="border border-white bg-black/45 px-6 py-2.5 text-sm font-extrabold uppercase tracking-wide text-white transition hover:bg-white/15">
                  View Work
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => setActive((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/45 p-3 text-white md:left-7"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => setActive((prev) => (prev + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-black/45 p-3 text-white md:right-7"
        >
          <ChevronRight size={18} />
        </button>

        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-4">
          {heroSlides.map((slide, idx) => (
            <motion.button
              key={slide.thumb}
              type="button"
              onClick={() => setActive(idx)}
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: 1,
                y: [0, -6, 0],
                scale: idx === active ? 1.08 : 1,
              }}
              transition={{
                opacity: { duration: 0.35, delay: idx * 0.08 },
                y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.15 },
                scale: { duration: 0.25 },
              }}
              whileHover={{ y: -8, scale: 1.12 }}
              whileTap={{ scale: 0.95 }}
              className={`h-20 w-20 overflow-hidden rounded-full border-4 transition ${idx === active ? 'border-cyan-300' : 'border-white/40'}`}
            >
              <img src={slide.thumb} alt="carousel preview" className="h-full w-full object-cover" loading="lazy" />
            </motion.button>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Why Choose Collaboration Portfolio</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold text-white md:text-4xl">
            Premium execution quality built for serious business growth.
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {homeHighlights.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.42, delay: idx * 0.08 }}
                className="rounded-2xl border border-white/10 bg-slate-950/40 p-5"
              >
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{item.desc}</p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Core Capabilities</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">Service pillars designed for scale.</h2>
          </div>
          <Link to="/services" className="hidden rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 md:inline-flex">
            Explore Services
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {homeServicePillars.map(([title, desc], idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <p className="text-lg font-semibold text-white">{title}</p>
              <p className="mt-2 text-sm text-slate-300">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl border border-cyan-300/20 bg-gradient-to-r from-cyan-500/10 via-blue-500/5 to-transparent p-7 md:p-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Execution Flow</p>
          <div className="mt-5 grid gap-3 md:grid-cols-6">
            {processSteps.map((step, idx) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-center text-sm font-medium text-slate-100"
              >
                {step}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  )
}

export default Home
