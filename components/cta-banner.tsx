import React from "react";

export default function CtaBanner() {
  return (
    <div className="mx-auto max-w-6xl px-6 -mt-20">
      <div className="cta-banner rounded-3xl p-10 text-center shadow-2xl">
        <h2 className="text-2xl md:text-3xl font-semibold text-white">Hear <span className="text-emerald-300">VasifyTech hold a live</span> conversation. Then decide.</h2>
        <p className="mt-3 text-sm text-slate-300 max-w-2xl mx-auto">Book a 20-minute demo. We'll play a live AI conversation in your preferred language, walk through a real campaign dashboard, and quote a deployment plan for your call volume.</p>

        <div className="mt-6 flex items-center justify-center gap-4">
          <a href="#" className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-400 text-white text-sm shadow">Schedule a Demo Call</a>
          <a href="#" className="inline-block px-5 py-2 rounded-full bg-slate-100 text-slate-900 text-sm">Start FREE Trial - 17mins</a>
        </div>
      </div>
    </div>
  );
}


