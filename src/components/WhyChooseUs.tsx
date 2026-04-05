'use client';

import { motion, Variants } from 'framer-motion';
import { Package, BadgeDollarSign, BarChart3, TrendingUp, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const VALUE_PILLARS = [
  {
    title: 'Inventory Management',
    description: "Gain real-time visibility across all stock locations with our cloud-based inventory management system. Eliminate over-purchasing, reduce carrying costs, and prevent stockouts with intelligent automated reordering.",
    icon: Package,
  },
  {
    title: 'Financial Automation',
    description: "Automate accounts payable, receivable, payroll, and multi-currency reconciliation within a single ERP platform. Our financial automation eliminates manual data entry and ensures 100% accuracy across all business entities.",
    icon: BadgeDollarSign,
  },
  {
    title: 'Real-time Reporting',
    description: "Access live dashboards and customizable reports covering sales, procurement, HR, and operations. Make faster, data-driven decisions with real-time reporting built directly into your Global ERP Solutions platform.",
    icon: BarChart3,
  },
  {
    title: 'Scalability',
    description: "Start with the modules you need today and expand as your business grows — with zero disruption. Our cloud-based ERP architecture scales seamlessly from SMEs to enterprise-level operations across Pakistan.",
    icon: TrendingUp,
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut" as any // <--- Yeh 'as any' add karne se TypeScript khamosh ho jayega
    }
  }
};

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" aria-label="Why Choose Us" className="bg-[#191C27] py-24 sm:py-32 overflow-hidden border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <div className="inline-flex items-center rounded-full bg-blue-500/10 px-4 py-1.5 text-sm font-bold text-blue-400 ring-1 ring-inset ring-blue-500/20 mb-6 tracking-wide uppercase">
            Implementation Experts
          </div>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl text-center drop-shadow-sm">
            Why Choose Global ERP Solutions as Your <span className="text-[#3B82F6]">Odoo Partner?</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            We don&apos;t just deploy software. We engineer scalable operational frameworks designed explicitly for growth.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none"
        >
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-4">
            {VALUE_PILLARS.map((pillar) => (
              <motion.div
                key={pillar.title}
                variants={itemVariants}
                className="group flex flex-col text-left p-8 rounded-2xl bg-[#14161F] border border-gray-800/60 border-l-[3px] border-l-[#3B82F6] hover:bg-[#1E222B] hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:border-blue-500/30 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#714B67]/10 border border-white/5 mb-6 group-hover:scale-110 transition-transform">
                  <pillar.icon className="h-7 w-7 text-[#714B67]" aria-hidden="true" />
                </div>
                <dt className="text-lg font-bold leading-7 text-white mb-3 tracking-tight">
                  {pillar.title}
                </dt>
                <dd className="text-sm leading-6 text-gray-400 flex-auto">
                  {pillar.description}
                </dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-24 flex flex-col sm:flex-row items-center justify-center gap-6 text-center"
        >
          <p className="text-lg font-bold text-gray-300 drop-shadow-sm">
            Stop struggling with rigid software. Let us simplify your business today.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-6 py-3 text-sm font-black tracking-wide text-white shadow-lg hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            Start Your Transformation <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
