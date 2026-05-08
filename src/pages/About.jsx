import { motion } from 'framer-motion'
import { Building2, Globe2, Layers3, Users2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionIntro from '../components/SectionIntro'

function About() {
  return (
    <>
      <PageHero
        tag="About Agency"
        title="Strategic product engineering for global-scale businesses."
        desc="Collaboration Portfolio operates as an elite technology partner for companies that need precision, speed, and premium execution."
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80"
        images={[
          'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80',
        ]}
        thumbs={[
          'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=500&q=80',
          'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=500&q=80',
          'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=500&q=80',
        ]}
        slideContent={[
          {
            tag: 'About Agency',
            title: 'Strategic product engineering for global-scale businesses.',
            desc: 'Collaboration Portfolio operates as an elite technology partner for companies that need precision, speed, and premium execution.',
          },
          {
            tag: 'Global Delivery',
            title: 'International teams aligned with enterprise standards.',
            desc: 'We run structured workflows for startups, scaling brands, and enterprise stakeholders across regions.',
          },
          {
            tag: 'Long-Term Partner',
            title: 'Beyond launch, we optimize for sustained growth.',
            desc: 'Our focus stays on long-term product quality, performance, automation, and measurable business outcomes.',
          },
        ]}
      />
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <SectionIntro
          tag="Who We Are"
          title="Built for founders, teams, and enterprise leaders."
          desc="We blend strategy, design, and engineering into outcomes that move revenue and long-term growth."
        />
      <div className="grid gap-6 md:grid-cols-2">
        <motion.img
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80"
          alt="Professional software team collaboration"
          className="h-full min-h-[320px] w-full rounded-3xl border border-white/10 object-cover"
          loading="lazy"
        />
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl border border-white/10 bg-white/[0.03] p-7"
        >
          <p className="text-slate-300">
            We specialize in full stack engineering, custom SaaS architecture, AI workflows, and marketplace commerce
            ecosystems. Our teams combine senior-level product strategy, user experience, and development execution.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              [Building2, 'Enterprise-grade delivery'],
              [Users2, 'International client partnerships'],
              [Layers3, 'Product + commerce ecosystems'],
              [Globe2, 'Global standards and scalability'],
            ].map(([Icon, text], idx) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="rounded-xl border border-white/10 p-4"
              >
                <Icon className="mb-3 text-cyan-300" size={18} />
                <p className="text-sm text-slate-200">{text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      </section>
    </>
  )
}

export default About
