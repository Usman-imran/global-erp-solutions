'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react';

type FormData = {
  name: string;
  email: string;
  company: string;
  industry: string;
  message: string;
  honeypot: string; // Anti-spam field
};

export function ContactForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    if (data.honeypot) return; // Silent discard for spam bots

    setSubmitError(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '420b0c01-480f-4f76-b53e-f589a37a442f',
          name: data.name,
          email: data.email,
          company: data.company,
          industry: data.industry,
          message: data.message,
        }),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.message || 'Submission failed. Please try again.');
      }

      setIsSuccess(true);
      reset();

      // Auto dismiss after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error(error);
      setSubmitError(error instanceof Error ? error.message : 'An unexpected error occurred.');
    }
  };

  return (
    <div id="contact" className="relative bg-[#0F172A] py-24 sm:py-32 overflow-hidden border-t border-gray-800">



      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center cursor-default">

          {/* Left Column: Context */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            {/* 24/7 Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-800/50 border border-slate-700/50 px-3 py-1.5 text-sm font-medium text-slate-300 w-fit mb-8 backdrop-blur-sm shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              Available 24/7
            </div>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6">
              Ready to Scale? <br /><span className="text-blue-500 drop-shadow-[0_0_25px_rgba(59,130,246,0.3)]">Let&apos;s Talk.</span>
            </h2>
            <p className="text-lg leading-8 text-slate-400 max-w-lg mb-12">
              Our enterprise architects are ready to construct your bespoke deployment schema. Reach out today to schedule your comprehensive infrastructure review.
            </p>

            <dl className="space-y-8">
              <div className="flex gap-x-5 items-center group">
                <dt className="flex-none">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
                    <Mail className="h-6 w-6 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" aria-hidden="true" />
                  </div>
                </dt>
                <dd className="text-base text-slate-300">
                  <span className="block font-semibold text-white tracking-wide">Direct Email</span>
                  globalerpsolution6@gmail.com
                </dd>
              </div>
              <div className="flex gap-x-5 items-center group">
                <dt className="flex-none">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
                    <Phone className="h-6 w-6 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" aria-hidden="true" />
                  </div>
                </dt>
                <dd className="text-base text-slate-300">
                  <span className="block font-semibold text-white tracking-wide">Enterprise Sales Line</span>
                  +92 319 4996340
                </dd>
              </div>
              <div className="flex gap-x-5 items-center group">
                <dt className="flex-none">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
                    <MapPin className="h-6 w-6 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" aria-hidden="true" />
                  </div>
                </dt>
                <dd className="text-base text-slate-300">
                  <span className="block font-semibold text-white tracking-wide">Global Headquarters</span>
                  Karachi,<br />Pakistan
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right Column: Premium Dark Glassmorphism Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#1E293B]/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-10 shadow-[0_0_40px_rgba(0,0,0,0.3)] relative"
          >
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center text-center h-full py-20"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-green-500/10 border border-green-500/20 mb-8 shadow-[0_0_30px_rgba(34,197,94,0.2)]"
                  >
                    <CheckCircle2 className="h-12 w-12 text-green-400 drop-shadow-[0_0_10px_rgba(34,197,94,0.6)]" />
                  </motion.div>
                  <h3 className="text-3xl font-black text-white mb-4">Thank you!</h3>
                  <p className="text-slate-300 text-lg max-w-sm">Our ERP consultant will reach out to you within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Honeypot Spam Protection */}
                    <input type="text" {...register('honeypot')} className="hidden" tabIndex={-1} autoComplete="off" />

                    <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label htmlFor="name" className="block text-sm font-semibold leading-6 text-[#F8FAFC] tracking-wide">Full Name</label>
                        <div className="mt-2.5">
                          <input
                            type="text"
                            id="name"
                            {...register('name', { required: 'Name is required' })}
                            className="block w-full rounded-xl border border-white/10 px-4 py-3 bg-[#1E293B] text-[#F8FAFC] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all sm:text-sm sm:leading-6"
                            placeholder="Jane Doe"
                          />
                          {errors.name && <p className="mt-1.5 text-xs font-medium text-rose-400">{errors.name.message}</p>}
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="email" className="block text-sm font-semibold leading-6 text-[#F8FAFC] tracking-wide">Work Email</label>
                        <div className="mt-2.5">
                          <input
                            type="email"
                            id="email"
                            {...register('email', {
                              required: 'Email is required',
                              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                            })}
                            className="block w-full rounded-xl border border-white/10 px-4 py-3 bg-[#1E293B] text-[#F8FAFC] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all sm:text-sm sm:leading-6"
                            placeholder="jane@company.com"
                          />
                          {errors.email && <p className="mt-1.5 text-xs font-medium text-rose-400">{errors.email.message}</p>}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-sm font-semibold leading-6 text-[#F8FAFC] tracking-wide">Company Name</label>
                        <div className="mt-2.5">
                          <input
                            type="text"
                            id="company"
                            {...register('company', { required: 'Company is required' })}
                            className="block w-full rounded-xl border border-white/10 px-4 py-3 bg-[#1E293B] text-[#F8FAFC] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all sm:text-sm sm:leading-6"
                            placeholder="Acme Corp"
                          />
                          {errors.company && <p className="mt-1.5 text-xs font-medium text-rose-400">{errors.company.message}</p>}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="industry" className="block text-sm font-semibold leading-6 text-[#F8FAFC] tracking-wide">Industry</label>
                        <div className="mt-2.5 relative">
                          <select
                            id="industry"
                            {...register('industry', { required: 'Please select an industry' })}
                            className="block w-full rounded-xl border border-white/10 px-4 py-3.5 bg-[#1E293B] text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all sm:text-sm sm:leading-6 appearance-none cursor-pointer"
                            defaultValue=""
                          >
                            <option value="" disabled className="text-gray-500">Select Industry...</option>
                            <option value="manufacturing" className="bg-[#0F172A]">Manufacturing</option>
                            <option value="retail" className="bg-[#0F172A]">Retail & E-Commerce</option>
                            <option value="construction" className="bg-[#0F172A]">Construction</option>
                            <option value="healthcare" className="bg-[#0F172A]">Healthcare Services</option>
                            <option value="other" className="bg-[#0F172A]">Other / Custom</option>
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                          </div>
                          {errors.industry && <p className="mt-1.5 text-xs font-medium text-rose-400">{errors.industry.message}</p>}
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="message" className="block text-sm font-semibold leading-6 text-[#F8FAFC] tracking-wide">How can we help?</label>
                        <div className="mt-2.5">
                          <textarea
                            id="message"
                            rows={4}
                            {...register('message', { required: 'Please provide some details' })}
                            className="block w-full rounded-xl border border-white/10 px-4 py-3 bg-[#1E293B] text-[#F8FAFC] placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all sm:text-sm sm:leading-6 resize-none"
                            placeholder="Briefly describe your ERP deployment requirements..."
                          />
                          {errors.message && <p className="mt-1.5 text-xs font-medium text-rose-400">{errors.message.message}</p>}
                        </div>
                      </div>
                    </div>

                    {submitError && (
                      <p className="text-sm font-medium text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-3">{submitError}</p>
                    )}

                    <div className="mt-10">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="block w-full rounded-xl bg-[#3B82F6] px-4 py-4 text-center text-base font-bold tracking-widest text-white hover:bg-blue-500 hover:shadow-[0_0_20px_#3B82F6] hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 uppercase"
                      >
                        {isSubmitting ? 'Transmitting Module...' : 'Request Consultation'}
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
