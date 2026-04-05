'use client';

import { motion } from 'framer-motion';
import { INDUSTRIES_DATA } from '../constants/industries';
import Link from 'next/link';

const SEO_DESCRIPTIONS: Record<string, string> = {
  manufacturing:
    'Our cloud-based ERP for manufacturing companies in Pakistan unifies production scheduling, multi-level BOM management, and real-time inventory tracking into a single platform. Reduce raw material waste and eliminate costly production bottlenecks with intelligent automation. Purpose-built Odoo customization for factories of all sizes.',
  retail:
    'Global ERP Solutions delivers the best retail and e-commerce ERP software in Pakistan, seamlessly syncing your POS hardware, warehouse logistics, and online storefronts in real time. Eliminate manual stock errors and manage multi-store inventory from a single cloud-based dashboard. Designed for high-volume retail operations that demand accuracy.',
  construction:
    'Our ERP for construction companies provides dynamic job-costing, subcontractor lifecycle management, and on-site GPS asset tracking to protect your project margins. Integrated financial automation ensures every phase of your build stays on budget and on schedule. Trusted by heavy construction firms across Pakistan for its deep Odoo customization.',
  healthcare:
    'Manage patient records, doctor scheduling, and automated insurance billing within a single HIPAA-compliant, cloud-based business management platform. Our healthcare ERP reduces administrative overhead and ensures full regulatory compliance with zero data silos. The leading ERP software choice for hospitals and clinics in Pakistan.',
};

export function Solutions() {
  const industriesList = Object.values(INDUSTRIES_DATA);

  return (
    <section id="solutions-section" aria-label="Industry Solutions" className="bg-[#10121A] py-24 sm:py-32 overflow-hidden border-t border-gray-800 relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <div className="inline-flex items-center rounded-full bg-blue-500/10 px-4 py-1.5 text-sm font-bold text-blue-400 ring-1 ring-inset ring-blue-500/20 mb-6 tracking-wide uppercase">
            Industry Portals
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">Purpose-Built ERP Solutions</h2>
          <p className="mt-6 text-xl font-bold tracking-tight text-white drop-shadow-sm">
            Experience the power of Odoo, simplified by Global ERP Solutions.
          </p>
          <p className="mt-4 text-lg leading-8 text-gray-400">
            We don&apos;t believe in one-size-fits-all. Explore how our ERP architecture physically adapts to dominate your specific market conditions.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-2">
          {industriesList.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <article key={industry.id}>
                <Link href={`/solutions/${industry.id}`}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative flex flex-col sm:flex-row items-center sm:items-start gap-8 rounded-3xl bg-[#1A1D24] border border-gray-800/60 p-8 hover:bg-[#1E222B] hover:border-blue-500/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] hover:-translate-y-1 h-full"
                  >
                    <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${industry.bg} border border-white/5 group-hover:scale-110 transition-transform`}>
                      <Icon className={`h-8 w-8 ${industry.color}`} aria-hidden="true" />
                    </div>
                    <div className="flex flex-col text-center sm:text-left h-full">
                      <h3 className="text-xl font-bold text-white mb-3">{industry.name} ERP Software</h3>
                      <p className="text-sm text-gray-400 mb-6 line-clamp-3">
                        {SEO_DESCRIPTIONS[industry.id]}
                      </p>
                      <div className="mt-auto">
                        <span className="inline-flex items-center text-sm font-bold text-blue-400 group-hover:text-blue-300 transition-colors uppercase tracking-wider">
                          Explore Architecture <span aria-hidden="true" className="ml-1 group-hover:translate-x-1 transition-transform border border-transparent">→</span>
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
