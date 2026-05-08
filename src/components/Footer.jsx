import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
      className="border-t border-white/10"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 text-sm text-slate-300 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">Collaboration Portfolio</p>
          <p className="mt-3">Premium full stack collaboration portfolio for international digital brands.</p>
        </div>
        <div>
          <p className="font-semibold text-white">Navigation</p>
          <div className="mt-3 space-y-2">
            <Link to="/" className="block hover:text-cyan-300">Home</Link>
            <Link to="/services" className="block hover:text-cyan-300">Services</Link>
            <Link to="/portfolio" className="block hover:text-cyan-300">Portfolio</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold text-white">Specialties</p>
          <div className="mt-3 space-y-2">
            <p>Full Stack & SaaS</p>
            <p>Marketplace Automation</p>
            <p>ERP/CRM Integrations</p>
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Collaboration Portfolio. All rights reserved.
      </p>
    </motion.footer>
  )
}

export default Footer
