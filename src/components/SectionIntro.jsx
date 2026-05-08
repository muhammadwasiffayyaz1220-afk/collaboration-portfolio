import { motion } from 'framer-motion'

function SectionIntro({ tag, title, desc }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300/85">{tag}</p>
      <h2 className="text-3xl font-bold text-white md:text-5xl">{title}</h2>
      <p className="mt-4 text-slate-300">{desc}</p>
    </motion.div>
  )
}

export default SectionIntro
