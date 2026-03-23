'use client';

import { motion } from 'framer-motion';
import { Blocks, DollarSign, Smile } from 'lucide-react';

const ODOO_BENEFITS = [
  {
    title: 'Versatility',
    description: '10,000+ Apps to physically grow your business seamlessly.',
    icon: Blocks,
  },
  {
    title: 'Cost-Effective',
    description: 'Deploy at an absolute fraction of the cost of legacy systems like SAP or Oracle.',
    icon: DollarSign,
  },
  {
    title: 'User-Friendly',
    description: 'Modern, highly intuitive interface that your workforce will actually love to use.',
    icon: Smile,
  }
];

export function WhyOdoo() {
  return (
    <div id="why-odoo" className="bg-[#14161F] py-24 sm:py-32 overflow-hidden border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center mb-16"
        >
          <div className="inline-flex items-center rounded-full bg-[#714B67]/10 px-4 py-1.5 text-sm font-bold text-[#714B67] ring-1 ring-inset ring-[#714B67]/20 mb-6 tracking-wide uppercase">
            Platform Value 
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Why Odoo with <span className="text-blue-500">Global ERP?</span>
          </h2>
        </motion.div>
        
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {ODOO_BENEFITS.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group flex flex-col items-center text-center p-10 rounded-3xl bg-[#191C27] border border-gray-800/60 hover:border-[#714B67]/50 hover:shadow-[0_0_30px_rgba(113,75,103,0.15)] hover:-translate-y-2 transition-all duration-300"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#714B67]/10 border border-white/5 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="h-8 w-8 text-[#714B67]" aria-hidden="true" />
                </div>
                <dt className="text-xl font-bold leading-7 text-white mb-4">
                  {benefit.title}
                </dt>
                <dd className="text-base leading-7 text-gray-400">
                  {benefit.description}
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
