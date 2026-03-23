'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import { INDUSTRIES_DATA } from '../../../constants/industries';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, TrendingUp, CalendarCheck } from 'lucide-react';
import Link from 'next/link';

export default function IndustryPage({ params }: { params: Promise<{ industry: string }> }) {
  // Map dynamic ID against our detailed constants array
  const resolvedParams = use(params);
  const data = INDUSTRIES_DATA[resolvedParams.industry as keyof typeof INDUSTRIES_DATA];

  if (!data) {
    notFound();
  }

  const Icon = data.icon;

  return (
    <div className="min-h-screen bg-[#10121A] py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Breadcrumb Backlink */}
        <div className="mb-10">
          <Link href="/#solutions-section" className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" /> Return to Solutions
          </Link>
        </div>

        {/* Dynamic Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-16 border-b border-gray-800 pb-12"
        >
          <div className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl ${data.bg} ${data.color} shadow-lg shadow-white/5`}>
            <Icon className="h-10 w-10" />
          </div>
          <div>
            <div className="inline-flex items-center rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400 ring-1 ring-inset ring-blue-500/20 mb-3 uppercase tracking-wider">
              Industry Solution
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{data.name}</h1>
            <p className="mt-4 text-lg text-gray-400 max-w-2xl">
              Purpose-built solutions engineering tailored for the unique complexities of your market.
            </p>
          </div>
        </motion.div>

        {/* Content Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Narrative Column */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* The Challenge */}
            <motion.section
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="text-rose-500">01.</span> The Challenge
              </h2>
              <div className="bg-[#191C27] border border-gray-800 rounded-2xl p-8">
                <p className="text-gray-400 mb-6 font-medium">Core operational pain points preventing scaling:</p>
                <ul className="space-y-5">
                  {data.challenges.map((challenge, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="mt-1 flex shrink-0 h-6 w-6 items-center justify-center rounded-full bg-rose-500/10 text-rose-500">
                        <span className="text-sm font-bold">✕</span>
                      </div>
                      <span className="text-gray-300 leading-relaxed">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.section>

            {/* The Global Solution */}
            <motion.section
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="text-blue-500">02.</span> The Global Solution
              </h2>
              <div className="bg-gradient-to-br from-[#191C27] to-[#14161F] border border-blue-900/30 rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-16 -mt-16 opacity-5 pointer-events-none">
                  <Icon className="h-64 w-64 text-white" />
                </div>
                <div className="relative z-10 flex gap-4">
                  <CheckCircle2 className="h-8 w-8 text-blue-500 shrink-0 mt-1" />
                  <p className="text-gray-300 text-lg leading-relaxed font-medium">
                    {data.solution}
                  </p>
                </div>
              </div>
            </motion.section>

          </div>

          {/* Right Column / Floating Assets */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* The Result / Benefit Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-gradient-to-br from-emerald-900/20 to-[#191C27] border border-emerald-500/20 rounded-2xl p-8 flex flex-col items-center text-center relative overflow-hidden group shadow-[0_0_30px_rgba(16,185,129,0.05)]"
            >
              <div className="absolute -inset-1 bg-gradient-to-tr from-emerald-500/10 to-transparent blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 mb-6">
                <TrendingUp className="h-8 w-8" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-2">The Result</p>
              <h3 className="text-3xl font-black text-white mb-3">{data.result.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{data.result.desc}</p>
            </motion.div>

          </div>
        </div>

        {/* Dedicated CTA */}
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-16 w-full rounded-2xl bg-gradient-to-br from-[#191C27] to-[#14161F] border border-blue-900/40 p-10 flex flex-col sm:flex-row items-center justify-between gap-8 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative overflow-hidden group"
        >
          {/* Subtle lighting overlay */}
          <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay pointer-events-none group-hover:bg-blue-500/10 transition-colors duration-500"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Transform your {data.name} operations.</h3>
            <p className="text-gray-400">Our engineers are standing by to architect your custom deployment.</p>
          </div>
          <Link href="/#contact" className="relative z-10 shrink-0 flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 py-4 text-base font-bold text-white shadow-lg hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all focus:outline-none focus:ring-4 focus:ring-blue-900">
            <CalendarCheck className="h-5 w-5" />
            Book a Specific Demo for {data.name}
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
