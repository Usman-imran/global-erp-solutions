'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <div className="relative overflow-hidden bg-[#191C27] pt-16 pb-32">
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
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Accelerate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Digital Transformation</span>
            </h1>
            <p className="mt-6 text-xl font-bold tracking-tight text-white drop-shadow-sm">
              Experience the power of Odoo, simplified by Global ERP Solutions.
            </p>
            <p className="mt-4 text-lg tracking-tight text-gray-300">
              Unify your operations, streamline workflows, and drive unprecedented growth. The intelligent platform built for modern enterprises.
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <Link href="/#contact" className="rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all flex items-center gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/#features" className="text-sm font-semibold leading-6 text-white hover:text-blue-400 transition-colors">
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
    </div>
  );
}
