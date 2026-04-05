'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Instagram, ArrowUp, Phone, Mail, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Footer() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0F19] text-gray-400 border-t border-gray-900">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8">

        {/* Responsive Grid: 4 columns desktop, 2 tablet, 1 mobile */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/images/logo.png" alt="Global ERP Logo" width={32} height={32} className="rounded-full shadow-sm" />
              <span className="text-4xl font-black tracking-tight text-white drop-shadow-sm">
                Global ERP
              </span>
            </Link>
            <p className="text-sm leading-[1.6] text-gray-500 max-w-xs pr-4">
              Redefining enterprise operations with next-generation cloud architecture, massive scalability, and uncompromising security protocols.
            </p>
            <div className="flex space-x-6 pt-2">
              <a href="https://www.facebook.com/profile.php?id=61586772213060" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#3B82F6] transition-all duration-300 hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.8)]">
                <span className="sr-only">Facebook</span>
                <Facebook className="h-6 w-6" />
              </a>
              <a href="https://www.instagram.com/muneebjawed455?igsh=MWU2aGY2dXBsaTNyNA%3D%3D" target= "_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#3B82F6] transition-all duration-300 hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.8)]">
                <span className="sr-only">Instagram</span>
                <Instagram className="h-6 w-6" />
              </a>
              <a href="https://x.com/muneeb4886" target= "_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#3B82F6] transition-all duration-300 hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.8)]">
                <span className="sr-only">Twitter</span>
                <Twitter className="h-6 w-6" />
              </a>
              <a href="https://www.linkedin.com/in/usman-imran-a978022b4" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#3B82F6] transition-all duration-300 hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.8)]">
                <span className="sr-only">LinkedIn</span>
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Solutions (Industry Links) */}
          <div>
            <h3 className="text-sm font-bold leading-6 text-white tracking-[0.25em] uppercase">Solutions</h3>
            <ul role="list" className="mt-8 space-y-5">
              <li>
                <Link href="/solutions/manufacturing" className="text-sm leading-6 text-gray-500 hover:text-[#3B82F6] hover:underline hover:underline-offset-4 decoration-[#3B82F6]/50 decoration-1 transition-all">
                  Manufacturing (MRP)
                </Link>
              </li>
              <li>
                <Link href="/solutions/retail" className="text-sm leading-6 text-gray-500 hover:text-[#3B82F6] hover:underline hover:underline-offset-4 decoration-[#3B82F6]/50 decoration-1 transition-all">
                  Retail & E-commerce
                </Link>
              </li>
              <li>
                <Link href="/solutions/construction" className="text-sm leading-6 text-gray-500 hover:text-[#3B82F6] hover:underline hover:underline-offset-4 decoration-[#3B82F6]/50 decoration-1 transition-all">
                  Construction
                </Link>
              </li>
              <li>
                <Link href="/solutions/healthcare" className="text-sm leading-6 text-gray-500 hover:text-[#3B82F6] hover:underline hover:underline-offset-4 decoration-[#3B82F6]/50 decoration-1 transition-all">
                  Healthcare Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold leading-6 text-white tracking-[0.25em] uppercase">Company</h3>
            <ul role="list" className="mt-8 space-y-5">
              <li>
                <Link href="/#about" className="text-sm leading-6 text-gray-500 hover:text-[#3B82F6] hover:underline hover:underline-offset-4 decoration-[#3B82F6]/50 decoration-1 transition-all">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#features" className="text-sm leading-6 text-gray-500 hover:text-[#3B82F6] hover:underline hover:underline-offset-4 decoration-[#3B82F6]/50 decoration-1 transition-all">
                  ERP Modules
                </Link>
              </li>
              <li>
                <a href="#" className="text-sm leading-6 text-gray-500 hover:text-[#3B82F6] hover:underline hover:underline-offset-4 decoration-[#3B82F6]/50 decoration-1 transition-all">
                  Our Process
                </a>
              </li>
              <li>
                <a href="#" className="text-sm leading-6 text-gray-500 hover:text-[#3B82F6] hover:underline hover:underline-offset-4 decoration-[#3B82F6]/50 decoration-1 transition-all">
                  Data Security
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold leading-6 text-white tracking-[0.25em] uppercase mb-8">Contact</h3>
            <ul role="list" className="space-y-6">
              <li className="flex items-start gap-4 text-sm leading-[1.6] text-gray-500">
                <MapPin className="h-5 w-5 text-[#3B82F6] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-gray-300">Global Headquarters</span>
                  Karachi,<br />Pakistan
                </div>
              </li>
              <li className="flex items-start gap-4 text-sm leading-[1.6] text-gray-500">
                <Mail className="h-5 w-5 text-[#3B82F6] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-gray-300">Email</span>
                  <a href="mailto:globalerpsolution6@gmail.com" className="hover:text-[#3B82F6] hover:underline hover:underline-offset-4 decoration-[#3B82F6]/50 decoration-1 transition-all">globalerpsolution6@gmail.com</a>
                </div>
              </li>
              <li className="flex items-start gap-4 text-sm leading-[1.6] text-gray-500">
                <Phone className="h-5 w-5 text-[#3B82F6] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-gray-300">Sales Line</span>
                  <a href="tel:+923194996340" className="hover:text-[#3B82F6] hover:underline hover:underline-offset-4 decoration-[#3B82F6]/50 decoration-1 transition-all tracking-wide">+92 319 4996340</a>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-gray-800/80 pt-8 sm:mt-20 lg:mt-24 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs leading-5 text-gray-600">
            &copy; 2026 GLOBAL ERP SOLUTIONS. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            <a href="#" className="text-xs leading-5 text-gray-600 hover:text-[#3B82F6] hover:underline hover:underline-offset-4 decoration-[#3B82F6]/50 decoration-1 transition-all">Terms of Service</a>
            <a href="#" className="text-xs leading-5 text-gray-600 hover:text-[#3B82F6] hover:underline hover:underline-offset-4 decoration-[#3B82F6]/50 decoration-1 transition-all">Privacy Policy</a>
            <a href="#" className="text-xs leading-5 text-gray-600 hover:text-[#3B82F6] hover:underline hover:underline-offset-4 decoration-[#3B82F6]/50 decoration-1 transition-all">Security</a>
          </div>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            className="fixed bottom-8 right-8 z-[100]"
          >
            <button
              onClick={scrollToTop}
              className="group flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl shadow-blue-900/40 hover:bg-blue-500 hover:shadow-blue-500/50 transition-all focus:outline-none focus:ring-4 focus:ring-blue-900"
              aria-label="Back to top"
            >
              <ArrowUp className="h-6 w-6 group-hover:-translate-y-1 transition-transform" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
