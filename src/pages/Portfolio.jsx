import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import SectionIntro from '../components/SectionIntro'

const projects = [
  { title: 'we manage and handle your accounts', type: 'E-commerce', slug: 'ecommerce', img: '/uploads/tiktokshop-card.png', desc: 'Complete online store ecosystem for TikTok Shop, eBay, Amazon, Etsy, Walmart with conversion-focused UX.' },
  { title: 'Custom Development Systems', type: 'Development', slug: 'development', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80', desc: 'Full stack business platform engineered with secure backend APIs and enterprise-ready architecture.' },
  { title: 'Search Engine Optimization', type: 'SEO', slug: 'seo', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80', desc: 'Technical SEO implementation with performance optimization, schema strategy, and analytics growth.' },
  { title: 'Social Media Graphics & Content Handling', type: 'Graphic Designing', slug: 'graphic-designing', img: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=1400&q=80', desc: 'We handle client social media pages with consistent graphic design, content creation, ad creatives, and visual brand management.' },
  { title: 'Codingal Instructor Portfolio', type: 'Online Tutor', slug: 'online-tutor', img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80', desc: 'Instructor-focused delivery for coding classes, student mentoring, session planning, and practical programming learning outcomes.' },
]

function Portfolio() {
  return (
    <>
      <PageHero
        tag="Portfolio"
        title="Proof-driven work across high-growth digital domains."
        desc="Explore category-focused case snapshots in e-commerce (TikTok Shop, eBay, Amazon, Etsy, Walmart), development, SEO, graphic designing, and online tutor systems."
        image="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=80"
        images={[
          'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1400&q=80',
        ]}
        thumbs={[
          'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=500&q=80',
          'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=500&q=80',
          'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=500&q=80',
        ]}
        slideContent={[
          {
            tag: 'Portfolio',
            title: 'Proof-driven work across high-growth digital domains.',
            desc: 'Case snapshots in e-commerce, development, SEO, graphic designing, and online tutor systems.',
          },
          {
            tag: 'Enterprise Outcomes',
            title: 'Products built with measurable business impact.',
            desc: 'We deliver systems that improve conversion, operations, and long-term scalability.',
          },
          {
            tag: 'Marketplace Success',
            title: 'Commerce and growth stacks that perform globally.',
            desc: 'Integrated experiences for TikTok Shop, eBay, Amazon, Etsy, Walmart, and custom channels.',
          },
        ]}
      />
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <SectionIntro
          tag="Case Highlights"
          title="Case-study style outcomes with real business impact."
          desc="Dedicated portfolio sections for e-commerce (TikTok Shop, eBay, Amazon, Etsy, Walmart), development, SEO, graphic designing, and online tutor solutions."
        />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((item, idx) => (
          <motion.div
              key={`${item.type}-${item.title}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-cyan-300/45"
            >
              <Link to={`/portfolio/${item.slug}`} className="block">
                <img src={item.img} alt={item.title} className="h-48 w-full object-cover" loading="lazy" />
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.16em] text-cyan-300">{item.type}</p>
                  <h3 className="mt-2 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm text-slate-300">{item.desc}</p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    Click to open {item.type} page
                  </p>
                </div>
              </Link>
            </motion.div>
        ))}
      </div>
      </section>
    </>
  )
}

export default Portfolio
