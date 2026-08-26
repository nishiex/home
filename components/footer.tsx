import React from "react";

export default function Footer() {
  return (
    <footer className="relative text-white mt-16" 
    
    >
      {/* footer main only - CTA moved to separate component */}

      {/* Footer main */}
      <div className="footer-bg mt-12 pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-slate-300">
            <div className="md:col-span-1">
              <p className="text-slate-200">India's premium AI voice agent platform — built by VasifyTech Solutions Pvt Ltd. Headquartered in Dani Sanjay Apartment, 102, near Datta Mandir Road, Kandivali West, Mumbai, Maharashtra 400067. Deployed across 100+ Indian cities.</p>

              <div className="mt-6">
                <div className="text-sm text-slate-300 mb-2">Follow us on</div>
                <div className="flex gap-3">
                  <a href="#" className="w-8 h-8 rounded-full bg-white/8 flex items-center justify-center">
                    {/* Facebook */}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M22 12.07C22 6.48 17.52 2 12 2S2 6.48 2 12.07c0 4.99 3.66 9.13 8.44 9.93v-7.03H8.08v-2.9h2.36V9.41c0-2.33 1.38-3.62 3.5-3.62.99 0 2.03.18 2.03.18v2.23h-1.14c-1.12 0-1.47.7-1.47 1.42v1.7h2.5l-.4 2.9h-2.1V22c4.78-.8 8.44-4.94 8.44-9.93z" fill="#fff" opacity="0.9"/></svg>
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-white/8 flex items-center justify-center">
                    {/* Instagram */}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="#fff" strokeWidth="1.2"/></svg>
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-white/8 flex items-center justify-center">
                    {/* X/Twitter */}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0016.5 3c-2.5 0-4.5 2.26-4 4.7A12.94 12.94 0 013 4s-4 9 5 13a13 13 0 01-8 2c9 5 20 0 20-11.5v-.5A7.72 7.72 0 0023 3z" fill="#fff"/></svg>
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-white/8 flex items-center justify-center">
                    {/* YouTube */}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M23 7s-.2-1.5-.8-2.2c-.7-.9-1.5-.9-1.9-1C17.6 3 12 3 12 3s-5.6 0-8.3.8c-.4.1-1.2.1-1.9 1C1.2 5.5 1 7 1 7S1 8.7 1.2 9.7c.2 1 .6 1.6 1 2.1.4.5 1 .9 1.9 1.2C6.3 13.9 12 14 12 14s5.6 0 8.3-.8c.8-.2 1.5-.6 1.9-1.2.4-.5.8-1.1 1-2.1.2-1 .2-2.7.2-2.7zM10 11V6l5 2.5-5 2.5z" fill="#fff"/></svg>
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-white/8 flex items-center justify-center">
                    {/* LinkedIn */}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4.98 3.5a2.5 2.5 0 11.02 5 2.5 2.5 0 01-.02-5zM3 9h4v12H3zM9 9h3.6v1.6h.1c.5-.9 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6V21h-4v-5.1c0-1.2 0-2.7-1.7-2.7-1.7 0-2 1.4-2 2.6V21H9z" fill="#fff"/></svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="md:col-span-1">
              <h4 className="text-xs text-slate-400 mb-3">PRODUCT</h4>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">How it works</a></li>
                <li><a href="#" className="hover:text-white">Industries</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>

            <div className="md:col-span-1">
              <h4 className="text-xs text-slate-400 mb-3">VasifyTech ECOSYSTEM</h4>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-white">VasifyTech Voice</a></li>
                <li><a href="#" className="hover:text-white">VasifyTech Talent (AIHR)</a></li>
                <li><a href="#" className="hover:text-white">VasifyTech SD-WAN</a></li>
                <li><a href="#" className="hover:text-white">VasifyTech Data Centers</a></li>
              </ul>
            </div>

            <div className="md:col-span-1">
              <h4 className="text-xs text-slate-400 mb-3">Call Sales</h4>
              <div className="text-slate-100 font-semibold">+91 22 6953 9260</div>
              <div className="mt-3 text-slate-300">Email</div>
              <div className="text-slate-100 font-medium"><a href="mailto:connect@VasifyTech.in">connect@VasifyTech.in</a></div>
              <div className="mt-3 text-slate-300">HQ</div>
              <div className="text-slate-100">Dani Sanjay Apartment, 102, near Datta Mandir Road, Kandivali West, Mumbai, Maharashtra 400067</div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400">
            <div>© 2026 VasifyTech Solutions Pvt Ltd · Dani Sanjay Apartment, 102, near Datta Mandir Road, Kandivali West, Mumbai, Maharashtra 400067</div>
            <div className="mt-3 md:mt-0">Built with care · India</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

