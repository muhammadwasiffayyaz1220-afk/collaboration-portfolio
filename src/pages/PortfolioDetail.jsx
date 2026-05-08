import { motion } from 'framer-motion'
import { Link, useParams } from 'react-router-dom'
import SectionIntro from '../components/SectionIntro'

const graphicGalleryImages = Object.entries(
  import.meta.glob('../assets/graphic designing images/*.{webp,png,jpg,jpeg}', {
    eager: true,
    import: 'default',
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src)

const developmentLinks = [
  { name: 'Ethletia', url: 'https://ethletia.com', img: '/uploads/ethletia-card.png' },
  { name: 'Kontn Cotton', url: 'https://kontncotton.com', img: '/uploads/kontncotton-card.png' },
  { name: 'Ammar Textile', url: 'https://ammartextile.com', img: '/uploads/ammartextile-card.png' },
  { name: 'Wasitex', url: 'https://wasitex.com', img: '/uploads/wasitex-card.png' },
  { name: 'Kurby AI', url: 'https://kurby.ai/', img: '/uploads/kurby-card.png' },
  { name: 'MeMusic', url: 'https://www.memusic.io/', img: '/uploads/memusic-card.png' },
  { name: 'Tour.video', url: 'https://tour.video/', img: '/uploads/tourvideo-card.png' },
  { name: 'RobotJet World', url: 'https://robotjetworld.com/', img: '/uploads/robotjet-card.png' },
]

const seoProofGallery = [
  { title: 'Traffic Analytics Snapshot', img: '/uploads/seo-traffic-1.png' },
  { title: 'Site Audit Health Overview', img: '/uploads/seo-audit-1.png' },
  { title: 'Performance & Trend Overview', img: '/uploads/seo-overview-1.png' },
  { title: 'Keyword & Visit Trend Report', img: '/uploads/seo-traffic-2.png' },
  { title: 'Search Visibility Breakdown', img: '/uploads/seo-traffic-3.png' },
  { title: 'Backlink Authority Insights', img: '/uploads/seo-backlinks-1.png' },
]

const sectionMap = {
  ecommerce: {
    title: 'E-commerce Section',
    desc: 'Marketplace account handling, product operations, and scale workflows for TikTok Shop, eBay, Amazon, Etsy, and Walmart.',
  },
  development: {
    title: 'Development Section',
    desc: 'Custom software engineering including MERN/MEAN, React Native, CRM/ERP, SAP, and SaaS platforms.',
  },
  seo: {
    title: 'SEO Section',
    desc: 'Technical SEO, On Page, Off Page, AEO, GEO, and visibility optimization strategy.',
  },
  'graphic-designing': {
    title: 'Graphic Designing Section',
    desc: 'Complete visual asset ecosystem including branding, social creatives, ad graphics, and campaign visuals.',
  },
  'online-tutor': {
    title: 'Online Tutor Section',
    desc: 'Learning platform interfaces, scheduling systems, and tutoring experience optimization.',
  },
}

function PortfolioDetail() {
  const { section } = useParams()
  const detail = sectionMap[section] || sectionMap.development

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-8">
        <Link to="/portfolio" className="text-sm font-semibold text-cyan-300 hover:text-cyan-200">
          ← Back to Portfolio
        </Link>
      </div>
      <SectionIntro tag="Portfolio Detail" title={detail.title} desc={detail.desc} />

      {section === 'development' && (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {developmentLinks.map((site, idx) => (
            <motion.a
              key={site.url}
              href={site.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/45 transition hover:border-cyan-300/50"
            >
              <img
                src={site.img || `https://image.thum.io/get/width/1200/noanimate/${site.url}`}
                alt={`${site.name} live preview`}
                className="h-44 w-full object-cover"
                loading="lazy"
              />
              <div className="p-4">
                <p className="text-sm font-semibold text-white">{site.name}</p>
                <p className="mt-1 text-xs text-cyan-300">{site.url}</p>
              </div>
            </motion.a>
          ))}
        </div>
      )}

      {section === 'ecommerce' && (
        <div className="grid gap-6 md:grid-cols-2">
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/45"
          >
            <img
              src="/uploads/tiktokshop-card.png"
              alt="TikTok Shop operations showcase"
              className="h-56 w-full object-cover"
              loading="lazy"
            />
          </motion.article>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <h3 className="text-xl font-bold text-white">TikTok Shop Account Handling</h3>
            <p className="mt-3 text-slate-300">
              We handle end-to-end account operations including listing management, creative optimization, campaign flow,
              daily performance tracking, and scaling strategy.
            </p>
            <p className="mt-4 text-sm text-cyan-300">
              Interested clients can review our actively managed live accounts during a meeting.
            </p>
          </motion.div>
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/45"
          >
            <img
              src="/uploads/ebay-card.png"
              alt="eBay account operations showcase"
              className="h-56 w-full object-cover"
              loading="lazy"
            />
          </motion.article>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <h3 className="text-xl font-bold text-white">eBay Account Management</h3>
            <p className="mt-3 text-slate-300">
              Our team handles eBay account growth from catalog structuring and listing optimization to analytics tracking
              and profitability-focused account scaling.
            </p>
            <p className="mt-4 text-sm text-cyan-300">
              Interested clients can review our actively managed live eBay accounts during a meeting.
            </p>
          </motion.div>
        </div>
      )}

      {section === 'graphic-designing' && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {graphicGalleryImages.map((imgSrc, idx) => (
            <motion.article
              key={imgSrc}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: (idx % 8) * 0.04 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
            >
              <img
                src={imgSrc}
                alt={`Graphic design asset ${idx + 1}`}
                className="h-56 w-full object-cover transition duration-500 hover:scale-105"
                loading="lazy"
              />
            </motion.article>
          ))}
        </div>
      )}

      {section === 'seo' && (
        <div className="space-y-8">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {seoProofGallery.map((item, idx) => (
              <motion.article
                key={item.img}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: (idx % 6) * 0.05 }}
                className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/45"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-48 w-full object-cover"
                  loading="lazy"
                />
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-300">Campaign analytics and growth proof snapshot.</p>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-cyan-300/25 bg-cyan-500/[0.06] p-6"
          >
            <h3 className="text-lg font-bold text-white">How we handle SEO end-to-end</h3>
            <p className="mt-3 text-slate-300">
              We manage Technical SEO, On-Page SEO, Off-Page SEO, AEO, and GEO with a performance-first process:
              deep audits, issue fixes, keyword architecture, content strategy, authority building, and weekly reporting.
              Our focus stays on ranking growth, qualified traffic, and measurable conversion uplift.
            </p>
            <p className="mt-4 text-sm text-cyan-300">
              Interested clients can review our actively managed live SEO dashboards and reports during a meeting.
            </p>
          </motion.div>
        </div>
      )}
    </section>
  )
}

export default PortfolioDetail
