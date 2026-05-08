import { motion } from 'framer-motion'
import {
  BarChart3,
  Brush,
  Code2,
  Layers,
  LineChart,
  Globe,
  Megaphone,
  MonitorSmartphone,
  PenTool,
  Search,
  ServerCog,
  ShoppingBag,
  Store,
  TabletSmartphone,
} from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionIntro from '../components/SectionIntro'
import seoAnalyticsImg from '../assets/hero section images/home hero section images/SEO.jpeg'

const serviceSections = [
  {
    title: 'Development',
    desc: 'We build business websites, e-commerce platforms, mobile apps, ERP-grade systems, and enterprise software with delivery standards trusted by international clients.',
    items: [
      { icon: Code2, title: 'Business Website Engineering', detail: 'Corporate-grade websites focused on trust, conversion, SEO readiness, and brand authority.', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80' },
      { icon: ShoppingBag, title: 'E-commerce Websites & Apps', detail: 'High-converting e-commerce web and app experiences with scalable catalog, checkout, and user flow systems.', img: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1200&q=80' },
      { icon: MonitorSmartphone, title: 'Mobile App Development', detail: 'Cross-platform and native-like app delivery with high performance and enterprise-quality deployment standards.', img: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=80' },
      { icon: ServerCog, title: 'Backend, APIs & Integrations', detail: 'Secure backend architecture, API ecosystems, and complex third-party integrations for mission-critical products.', img: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=1200&q=80' },
      { icon: Layers, title: 'ERP, CRM & SAP Workflows', detail: 'Custom ERP/CRM modules, SAP-connected workflows, and process automation built for operational control.', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80' },
      { icon: Globe, title: 'SaaS & LMS Platforms', detail: 'Subscription-ready SaaS and LMS systems with roles, analytics, onboarding, and long-term scale architecture.', img: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80' },
      { icon: BarChart3, title: 'AI Bots, LLMs & RAG', detail: 'Production-ready AI assistants, LLM-powered workflows, and RAG solutions for smart business operations.', img: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80' },
      { icon: Megaphone, title: 'Proposal-Grade Execution Team', detail: 'Our senior team delivers with strong communication, strategic thinking, and premium implementation quality.', img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80' },
    ],
  },
  {
    title: 'E-commerce',
    desc: 'We professionally handle e-commerce accounts for EU market clients on eBay, Amazon, TikTok Shop, Etsy, and Walmart with complete A-to-Z operations ownership.',
    items: [
      { icon: ShoppingBag, title: 'A-to-Z Account Management', detail: 'From product research, listings, pricing, customer handling, and daily optimization to reporting, we execute complete marketplace operations end-to-end.', img: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1200&q=80' },
      { icon: Store, title: 'EU Market Operations', detail: 'We work on eBay, Amazon, TikTok Shop, Etsy, and Walmart accounts for Europe-focused businesses with compliance-first execution.', img: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&w=1200&q=80' },
      { icon: Layers, title: 'Performance & Profit Scaling', detail: 'Our operating model targets strong profitability, with growth plans aiming up to 45% ROI potential and scalable sales milestones such as $5,000+ monthly revenue.', img: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80' },
    ],
  },
  {
    title: 'SEO',
    desc: 'Data-driven SEO services to improve rankings, visibility, and qualified traffic.',
    items: [
      { icon: Search, title: 'Technical SEO', detail: 'Site audits, schema markup, indexability fixes, and Core Web Vitals improvements.', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80' },
      { icon: LineChart, title: 'On-Page & Content SEO', detail: 'Keyword mapping, page optimization, and intent-focused content strategy.', img: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1200&q=80' },
      { icon: BarChart3, title: 'SEO Analytics & Reporting', detail: 'Transparent growth dashboards with monthly KPI tracking and insights.', img: seoAnalyticsImg },
    ],
  },
  {
    title: 'Graphic Designing',
    desc: 'Premium visual design systems crafted for digital brands and campaigns.',
    items: [
      { icon: PenTool, title: 'Brand Identity Design', detail: 'Logo systems, brand guidelines, and professional visual language.', img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80' },
      { icon: Brush, title: 'Social & Marketing Creatives', detail: 'High-quality graphics for ads, social media, and campaign assets.', img: 'https://images.unsplash.com/photo-1561736778-92e52a7769ef?auto=format&fit=crop&w=1200&q=80' },
      { icon: TabletSmartphone, title: 'UI Visual Design', detail: 'Modern visual interfaces for websites, mobile apps, and dashboards.', img: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80' },
    ],
  },
]

function Services() {
  return (
    <>
      <PageHero
        tag="Services"
        title="Section-based service architecture built to scale."
        desc="Development, e-commerce (TikTok Shop, eBay, Amazon, Etsy, Walmart), SEO, and graphic design delivered with clear specialization and measurable outcomes."
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80"
        images={[
          'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1400&q=80',
        ]}
        thumbs={[
          'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=500&q=80',
          'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=500&q=80',
          'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=500&q=80',
        ]}
        slideContent={[
          {
            tag: 'Services',
            title: 'Section-based service architecture built to scale.',
            desc: 'Development, e-commerce, SEO, and graphic design delivered with clear specialization and measurable outcomes.',
          },
          {
            tag: 'Development',
            title: 'MERN, MEAN, React Native, CRM, ERP, SAP, SaaS.',
            desc: 'Full stack engineering for robust web, mobile, and enterprise business systems.',
          },
          {
            tag: 'Commerce & SEO',
            title: 'TikTok Shop, eBay, Amazon, Etsy, Walmart growth.',
            desc: 'Marketplace automation with SEO-focused visibility and conversion optimization.',
          },
        ]}
      />
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <SectionIntro
          tag="Service Divisions"
          title="Dedicated teams for every growth function."
          desc="Each category has dedicated scope, execution process, and detail-level service delivery."
        />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="mb-12 rounded-3xl border border-cyan-300/25 bg-cyan-500/5 p-6 md:p-8"
      >
        <h3 className="text-2xl font-bold text-white">Why clients trust us for collaboration proposals</h3>
        <p className="mt-3 text-slate-200">
          We do not deliver template-level work. We architect and execute business-grade systems across development,
          e-commerce, ERP/CRM, SAP-connected workflows, SaaS products, LMS platforms, and AI ecosystems (AI Bots, LLMs,
          and RAG). Our team has strong product thinking, technical depth, and premium delivery discipline.
        </p>
      </motion.div>
      <div className="space-y-16">
        {serviceSections.map((section, sectionIndex) => (
          <div key={section.title}>
            <div className="mb-7 flex items-center gap-4">
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Section 0{sectionIndex + 1}</p>
              <div className="h-px flex-1 bg-white/15" />
            </div>
            <h3 className="text-3xl font-bold text-white">{section.title}</h3>
            <p className="mt-3 max-w-3xl text-slate-300">{section.desc}</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {section.items.map((service, idx) => (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
                >
                  <img src={service.img} alt={service.title} className="h-40 w-full object-cover" loading="lazy" />
                  <div className="p-6">
                    <service.icon className="mb-4 text-cyan-300" size={24} />
                    <h4 className="text-xl font-bold text-white">{service.title}</h4>
                    <p className="mt-3 text-sm text-slate-300">{service.detail}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        ))}
      </div>
      </section>
    </>
  )
}

export default Services
