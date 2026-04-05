'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section aria-label="Hero" className="relative overflow-hidden bg-[#191C27] pt-16 pb-32">
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#00bfff] to-[#8a2be2] sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}>
        </motion.div>
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none lg:grid lg:grid-cols-2 lg:gap-x-16 lg:gap-y-6 xl:grid-cols-1 xl:grid-rows-1 lg:items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-24 max-w-xl lg:mt-0 xl:col-[1] xl:row-[1] z-10"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 text-sm font-semibold text-blue-400 mb-8 tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Pakistan&apos;s Trusted Odoo ERP Partner
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl leading-tight">
              Unify Your Business with{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-500">
                Global ERP Solutions
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              We help enterprises across Pakistan eliminate operational silos, automate financial workflows, and scale with confidence — through expert{' '}
              <strong className="text-white font-semibold">Odoo implementation and customization</strong>{' '}
              tailored to your industry.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" aria-hidden="true" />
                End-to-end ERP deployment — from discovery to go-live
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" aria-hidden="true" />
                Fully cloud-based, accessible from anywhere, on any device
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" aria-hidden="true" />
                Dedicated local support team based in Karachi
              </li>
            </ul>
            <div className="mt-10 flex items-center gap-x-6">
              <Link href="/#contact" className="rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all flex items-center gap-2">
                Request a Free Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/#features" className="text-sm font-semibold leading-6 text-gray-300 hover:text-blue-400 transition-colors">
                Explore Modules <span aria-hidden="true">→</span>
              </Link>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 sm:mt-24 lg:mt-0 xl:col-[2] xl:row-[1] flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-lg lg:max-w-xl xl:max-w-2xl transform transition-transform duration-500 hover:scale-105">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 opacity-20 blur-xl"></div>
              <Image 
                src="/images/hero-graphic.png" 
                alt="Abstract ERP Digital Transformation Graphic" 
                width={800} 
                height={600} 
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="relative rounded-2xl shadow-2xl border border-gray-800 w-full h-auto object-cover" 
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
