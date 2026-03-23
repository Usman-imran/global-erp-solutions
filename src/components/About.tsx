/* eslint-disable @next/next/no-html-link-for-pages */
'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Zap, Layers, ShieldCheck } from 'lucide-react';

const valueCards = [
  {
    id: 1,
    title: 'Next-Gen Architecture',
    description: 'Leveraging Next.js and Cloud-Native tech for lightning-fast performance.',
    icon: Zap,
  },
  {
    id: 2,
    title: 'Agile Customization',
    description: 'We don’t force you into a box. Our modules adapt to your unique business flow.',
    icon: Layers,
  },
  {
    id: 3,
    title: 'Data Integrity',
    description: 'Built with modern security protocols to keep your business data safe and encrypted.',
    icon: ShieldCheck,
  }
];

export function About() {
  return (
    <div id="about" className="relative bg-[#14161F] py-24 sm:py-32 overflow-hidden border-t border-gray-800">
      {/* Subtle Background Element */}
      <div className="absolute inset-0 z-0">
        <div className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 opacity-20 blur-3xl" aria-hidden="true">
          <div className="aspect-[1024/768] w-[64rem] bg-gradient-to-tr from-[#1E2524] to-[#1a2d42]" />
        </div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-20 lg:items-center">
          
          {/* Left Column: Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <div className="inline-flex items-center rounded-full bg-blue-500/10 px-4 py-1.5 text-sm font-bold text-blue-400 ring-1 ring-inset ring-blue-500/20 mb-6 tracking-wide uppercase">
              The Modern Choice
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight">
              The New Standard in Business Management.
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-300 max-w-2xl">
              At GLOBAL ERP SOLUTIONS, we are redefining how enterprises operate as absolute experts in <strong className="text-blue-500 font-bold">Seamless Odoo Implementation and Customization</strong>. We noticed that traditional ERPs are slow and rigid, so we architected a deployment framework that is fast, intuitive, and truly scalable.
            </p>
            <div className="mt-8 flex items-center justify-center lg:justify-start gap-x-6">
              <a 
                href="/#features" 
                className="group inline-flex items-center gap-2 rounded-md bg-blue-600 border border-blue-500 px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 tracking-wide"
              >
                Learn More 
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Value Propositions Grid */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex flex-col gap-5 sm:gap-6"
          >
            {valueCards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 + (index * 0.15) }}
                className="group relative overflow-hidden rounded-2xl bg-[#1A1D24] border border-slate-800 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] hover:border-blue-500/30 hover:bg-[#1E222B] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex shrink-0 h-14 w-14 items-center justify-center rounded-xl border border-white/5 bg-gradient-to-br from-blue-500 to-[#714B67] shadow-inner shadow-white/20 text-white group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(113,75,103,0.6)] transition-all duration-300">
                  <card.icon className="h-7 w-7" />
                </div>
                <div className="flex flex-col text-left">
                  <dt className="text-lg font-bold text-white">
                    {card.title}
                  </dt>
                  <dd className="mt-1 text-base leading-6 text-gray-400">
                    {card.description}
                  </dd>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </div>
  );
}
