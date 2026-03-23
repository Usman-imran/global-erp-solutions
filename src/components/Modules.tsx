'use client';

import { useState, useEffect } from 'react';
import { CORE_MODULES } from '../constants/modules';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Cpu, SendHorizontal } from 'lucide-react';

export function Modules() {
  const [selectedModule, setSelectedModule] = useState<typeof CORE_MODULES[0] | null>(null);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);

  // Custom Form State
  const [reqData, setReqData] = useState({ company: '', email: '', requirements: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (selectedModule || isCustomModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    }
  }, [selectedModule, isCustomModalOpen]);

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Bespoke Architecture Request',
          email: reqData.email,
          company: reqData.company,
          industry: 'Custom Web Dev Request',
          message: reqData.requirements,
          honeypot: ''
        }),
      });

      if (!response.ok) throw new Error('API Fault');

      setIsSubmitting(false);
      setSuccess(true);
      setReqData({ company: '', email: '', requirements: '' });
      setTimeout(() => setSuccess(false), 4000);
    } catch(err) {
      console.error(err);
      setIsSubmitting(false);
      alert("Failed to submit requirements. Please ensure the Mail Server `.env` is configured.");
    }
  };

  return (
    <>
      <div id="features" className="bg-[#10121A] py-24 sm:py-32 border-y border-gray-800 overflow-hidden relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-base font-semibold leading-7 text-blue-400">Core Architecture</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Our Core ERP Modules</p>
            <p className="mt-6 text-lg leading-8 text-gray-400">
              A fully integrated suite of applications designed to modernize every aspect of your business operations.
            </p>
          </motion.div>

          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-12 lg:max-w-none lg:grid-cols-3">
              {CORE_MODULES.map((feature, index) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`group flex flex-col cursor-pointer relative rounded-2xl border ${feature.border} bg-[#191C27] p-8 shadow-sm hover:shadow-lg hover:-translate-y-2 hover:border-[#714B67]/40 transition-all duration-300`}
                  onClick={() => setSelectedModule(feature)}
                >
                  <div className="absolute top-6 right-6 rounded-full bg-[#714B67]/10 px-2.5 py-1 text-[10px] font-bold text-[#714B67] uppercase tracking-wider ring-1 ring-inset ring-[#714B67]/20 group-hover:bg-[#714B67]/20 transition-colors">
                    Powered by Odoo
                  </div>
                  <dt className="flex items-center gap-x-3 text-lg font-bold leading-7 text-white mt-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${feature.color} group-hover:scale-110 transition-transform`}>
                      <feature.icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    {feature.title}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-sm leading-6 text-gray-400">
                    <p className="flex-auto line-clamp-2">{feature.description}</p>
                    <p className="mt-6">
                      <span className="inline-flex items-center text-sm font-semibold leading-6 text-blue-400 group-hover:text-blue-300 transition-colors">
                        Learn more <span aria-hidden="true" className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                      </span>
                    </p>
                  </dd>
                </motion.div>
              ))}

              {/* Unique 7th Card - Custom ERP Module */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.2, delay: 0.2 }}
                whileHover={{ scale: 1.05, boxShadow: "0px 0px 30px 5px rgba(56, 189, 248, 0.4)", transition: { duration: 0.2, delay: 0 } }}
                onClick={() => setIsCustomModalOpen(true)}
                className="group relative flex flex-col cursor-pointer overflow-hidden rounded-2xl p-[2px] transition-all duration-300 lg:col-span-3 sm:max-w-xl sm:mx-auto lg:max-w-none hover:z-10"
              >
                {/* Spinning Mesh Background Mask */}
                <span className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#0e0f15_0%,#3b82f6_50%,#0e0f15_100%)] opacity-80" />

                <div className="relative h-full w-full rounded-[14px] bg-[#10121A]/95 backdrop-blur-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 overflow-hidden z-10">
                  {/* Internal Glow Mesh */}
                  <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-500/20 via-blue-600/10 to-transparent blur-2xl group-hover:opacity-100 transition-opacity duration-500 opacity-60 pointer-events-none" />

                  <dt className="flex items-center gap-x-4">
                    <div className="flex shrink-0 h-16 w-16 items-center justify-center rounded-xl bg-blue-500/10 text-cyan-400 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] transition-shadow duration-300">
                      <Cpu className="h-8 w-8 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" aria-hidden="true" />
                    </div>
                  </dt>
                  <dd className="flex flex-auto flex-col text-left">
                    <h3 className="text-xl font-bold leading-7 text-white drop-shadow-sm mb-2">Odoo Custom App Development</h3>
                    <p className="text-base leading-6 text-gray-300 max-w-2xl">
                      If Odoo doesn&apos;t directly support a feature natively, our engineers construct a custom module designed specifically for your workflow.
                    </p>
                    <p className="mt-4">
                      <span className="inline-flex items-center text-sm font-semibold leading-6 text-cyan-400 group-hover:text-cyan-300 transition-colors">
                        Request a custom consultation <span aria-hidden="true" className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                      </span>
                    </p>
                  </dd>
                </div>
              </motion.div>
            </dl>
          </div>
        </div>
      </div>

      {/* Standard Interactive Modal System */}
      <AnimatePresence>
        {selectedModule && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 pb-20 sm:pb-6 font-sans">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedModule(null)}
              className="absolute inset-0 bg-[#0a0c10]/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#191C27] border border-gray-700 shadow-2xl p-6 sm:p-10 z-10"
            >
              <button
                onClick={() => setSelectedModule(null)}
                className="absolute right-6 top-6 rounded-md p-2 text-gray-400 hover:bg-white/10 hover:text-white transition-colors focus:outline-none"
              >
                <X className="h-6 w-6" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl ${selectedModule.color}`}>
                  <selectedModule.icon className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{selectedModule.title}</h3>
                  <p className="text-blue-400 text-sm font-medium mt-1">Core Module Details</p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-gray-300 text-base leading-relaxed mb-8">
                  {selectedModule.description}
                </p>

                <h4 className="text-lg font-semibold text-white mb-4 border-b border-gray-800 pb-2">Included Features</h4>
                <ul className="space-y-4">
                  {selectedModule.detailedFeatures.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * idx }}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-500" />
                      <span className="leading-6 pt-0.5">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-6 border-t border-gray-800">
                <button
                  onClick={() => setSelectedModule(null)}
                  className="w-full sm:w-auto px-6 py-3 rounded-md bg-blue-600 font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors focus:outline-none"
                >
                  Close Details
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Consultation Modal Sub-System */}
      <AnimatePresence>
        {isCustomModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 pb-20 sm:pb-6 font-sans">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCustomModalOpen(false)}
              className="absolute inset-0 bg-[#0a0c10]/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0 }}
              className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#14161F] border border-cyan-900 shadow-[0_0_50px_rgba(34,211,238,0.1)] p-6 sm:p-10 z-10"
            >
              <button
                onClick={() => setIsCustomModalOpen(false)}
                className="absolute right-6 top-6 rounded-md p-2 text-gray-400 hover:bg-white/10 hover:text-white transition-colors focus:outline-none"
              >
                <X className="h-6 w-6" />
              </button>

              <div className="text-center mb-8">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/10 mb-4 shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                  <Cpu className="h-8 w-8 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Bespoke Development</h3>
                <p className="text-gray-400 text-sm">Describe your workflow anomaly and our architects will construct a solution.</p>
              </div>

              <form onSubmit={handleCustomSubmit} className="space-y-6">
                <div>
                  <label htmlFor="company" className="block text-sm font-medium leading-6 text-gray-300">Company Name</label>
                  <div className="mt-2">
                    <input
                      required
                      type="text"
                      name="company"
                      id="company"
                      value={reqData.company}
                      onChange={(e) => setReqData({ ...reqData, company: e.target.value })}
                      className="block w-full rounded-md border-0 bg-white/5 py-2.5 px-3.5 text-white shadow-sm ring-1 ring-inset ring-gray-700 focus:ring-2 focus:ring-inset focus:ring-cyan-500 sm:text-sm sm:leading-6"
                      placeholder="e.g. Global Tech Inc."
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="workflowEmail" className="block text-sm font-medium leading-6 text-gray-300">Work Email</label>
                  <div className="mt-2">
                    <input
                      required
                      type="email"
                      name="email"
                      id="workflowEmail"
                      value={reqData.email}
                      onChange={(e) => setReqData({ ...reqData, email: e.target.value })}
                      className="block w-full rounded-md border-0 bg-white/5 py-2.5 px-3.5 text-white shadow-sm ring-1 ring-inset ring-gray-700 focus:ring-2 focus:ring-inset focus:ring-cyan-500 sm:text-sm sm:leading-6"
                      placeholder="alex@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="requirements" className="block text-sm font-medium leading-6 text-gray-300">Specific Requirements</label>
                  <div className="mt-2">
                    <textarea
                      required
                      rows={4}
                      name="requirements"
                      id="requirements"
                      value={reqData.requirements}
                      onChange={(e) => setReqData({ ...reqData, requirements: e.target.value })}
                      className="block w-full rounded-md border-0 bg-white/5 py-2.5 px-3.5 text-white shadow-sm ring-1 ring-inset ring-gray-700 focus:ring-2 focus:ring-inset focus:ring-cyan-500 sm:text-sm sm:leading-6"
                      placeholder="Briefly describe the module or feature you need built..."
                    />
                  </div>
                </div>

                <div className="mt-8 flex justify-end flex-col sm:flex-row gap-4 items-center">
                  {success && (
                    <motion.p
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-sm text-cyan-400 font-medium"
                    >
                      Request logged successfully.
                    </motion.p>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-md bg-cyan-600 px-6 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-cyan-500 hover:shadow-[0_0_15px_rgba(34,211,238,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
                  >
                    {isSubmitting ? 'Processing...' : 'Submit Request'}
                    {!isSubmitting && <SendHorizontal className="w-4 h-4" />}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
