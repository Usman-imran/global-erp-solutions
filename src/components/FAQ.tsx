'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    question: 'How much does ERP software cost in Pakistan?',
    answer:
      'ERP software costs in Pakistan vary based on the number of users, modules, and customization required. At Global ERP Solutions, we offer flexible pricing starting from affordable monthly subscriptions for SMEs to full enterprise deployments. Because we build on Odoo — an open-source platform — you avoid the massive licensing fees of legacy systems like SAP or Oracle, making it the most cost-effective ERP choice in Pakistan.',
  },
  {
    question: 'Can the ERP be customized for my specific business workflow?',
    answer:
      'Absolutely. Odoo Customization is our core specialty. Our development team builds bespoke modules and modifies existing Odoo applications to match your exact business processes — whether you are in manufacturing, retail, construction, or healthcare. No two businesses operate the same way, and our ERP reflects that.',
  },
  {
    question: 'Is your ERP cloud-based and accessible remotely?',
    answer:
      'Yes. Our cloud-based business management platform allows your team to access real-time data, reports, and operations from anywhere — on any device. Cloud deployment eliminates the need for expensive on-premise servers and ensures your data is backed up, secure, and always available, which is especially important for businesses with multiple branches across Pakistan.',
  },
  {
    question: 'How long does ERP implementation take?',
    answer:
      'A standard Odoo ERP implementation at Global ERP Solutions depends on your business size and the complexity of customization needed. We follow an agile, phased approach — getting your most critical modules live first — so your team starts seeing value quickly with zero disruption to ongoing operations.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" aria-label="Frequently Asked Questions" className="bg-[#10121A] py-24 sm:py-32 border-t border-gray-800">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center rounded-full bg-blue-500/10 px-4 py-1.5 text-sm font-bold text-blue-400 ring-1 ring-inset ring-blue-500/20 mb-6 tracking-wide uppercase">
            FAQs
          </div>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            Common Questions About <span className="text-[#3B82F6]">ERP in Pakistan</span>
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Everything you need to know about ERP costs, customization, and implementation.
          </p>
        </motion.div>

        <dl className="space-y-4">
          {FAQS.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="rounded-2xl bg-[#1A1D24] border border-gray-800/60 overflow-hidden"
            >
              <dt>
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left gap-4 hover:bg-[#1E222B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  aria-expanded={openIndex === index}
                >
                  <span className="text-base font-semibold text-white">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-blue-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </dt>
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.dd
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm leading-7 text-gray-400">
                      {faq.answer}
                    </p>
                  </motion.dd>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
