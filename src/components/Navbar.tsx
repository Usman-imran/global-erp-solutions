/* eslint-disable @next/next/no-html-link-for-pages */
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-800 bg-[#191C27]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
              <Image src="/images/logo.png" alt="Global ERP Logo" width={32} height={32} className="rounded-full shadow-sm" />
              <span className="text-2xl font-bold tracking-tight text-[#F5F5F7]">
                Global ERP
              </span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <a href="/#about" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                About Us
              </a>
              <a href="/#features" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Modules
              </a>
              <a href="/#solutions-section" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Solutions
              </a>
              <a href="/#why-choose-us" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Why Choose Us
              </a>
              <a href="/#faq" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                FAQ
              </a>
              <a href="/#contact" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Contact Us
              </a>
            </div>
          </div>
          <div className="hidden md:block">
            <a
              href="/#contact"
              className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#191C27]"
            >
              Request a Demo
            </a>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-md bg-[#191C27] p-2 text-gray-400 hover:bg-gray-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#191C27]"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-800 bg-[#1A1D24] overflow-hidden"
          >
            <div className="space-y-1 px-4 pb-3 pt-2 sm:px-6">
              <a
                href="/#about"
                className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About Us
              </a>
              <a
                href="/#features"
                className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Modules
              </a>
              <a
                href="/#solutions-section"
                className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Solutions
              </a>
              <a
                href="/#why-choose-us"
                className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Why Choose Us
              </a>
              <a
                href="/#faq"
                className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                FAQ
              </a>
              <a
                href="/#contact"
                className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact Us
              </a>
            </div>
            <div className="border-t border-gray-800 p-4">
              <a
                href="/#contact"
                className="flex w-full items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-blue-500 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Request a Demo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
