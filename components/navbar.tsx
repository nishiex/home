"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="  dark:bg-black/40  border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M21 16.5a.75.75 0 0 0-.82-.67c-1.3.2-2.56.3-3.73.3-1.17 0-2.49-.02-3.96-.07a.75.75 0 0 0-.7.3l-1.1 1.5a15.5 15.5 0 0 1-7.6-7.6l1.5-1.1a.75.75 0 0 0 .3-.7C5.96 3.57 5.98 2.25 6.18.95A.75.75 0 0 0 5.5 0H3a.75.75 0 0 0-.75.75C2.25 12.4 11.6 21.75 22.25 22.5A.75.75 0 0 0 23 21v-2.5a.75.75 0 0 0-.75-.75z" fill="white"/>
              </svg>
            </span>
            <span className="font-bold text-lg tracking-wide text-white">VASIFY</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6 text-sm text-white/95">
              <a href="#" className="flex items-center gap-1 hover:text-emerald-300">Services
                <svg className="ml-1" width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#" className="hover:text-emerald-300">Products</a>
              <a href="#" className="text-emerald-400 font-medium">Free Guide</a>
              <a href="#" className="hover:text-emerald-300">₹ Pricing</a>
              <a href="#" className="hover:text-emerald-300">Blogs</a>
            </div>

            <div className="flex items-center gap-4">
             <a href="#" className="inline-flex items-center bg-white text-emerald-500 px-4 py-2 rounded-full shadow hover:opacity-95">Contact Us</a>
            </div>
          </div>

          <div className="md:hidden">
            <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="p-2 rounded-md text-white">
              {open ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div className="md:hidden bg-black/80 border-t border-white/5">
          <div className="px-6 py-4 space-y-3">
            <a href="#" className="block text-white">Services</a>
            <a href="#" className="block text-white">Products</a>
            <a href="#" className="block text-white">₹ Pricing</a>
            <a href="#" className="block text-white">Blogs</a>
            <a href="#" className="block bg-emerald-500 text-white text-center rounded-md px-4 py-2">Contact Us</a>
          </div>
        </div>
      )}
    </header>
  );
}
