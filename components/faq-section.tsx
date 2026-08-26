"use client";

import React, { useRef, useState } from "react";

type QA = { q: string; a: string };

const FAQ: QA[] = [
  {
    q: "What is AI VasifyTech Voice?",
    a: "AI VasifyTech Voice is an AI-powered calling platform built by VasifyTech. It conducts inbound and outbound phone conversations with human-like AI in 30+ Indian and global languages — replacing manual telecalling, basic IVRs, and outbound dialer workflows with conversational AI that captures outcomes and updates your CRM in real time.",
  },
  {
    q: "How is VasifyTech Voice different from Gnani, Bolna or Knowlarity?",
    a: "VasifyTech focuses on natural, human-like conversations across many Indian languages, and ships with pre-built industry personas and CRM integrations. Implementation is designed for enterprise compliance and auditability.",
  },
  {
    q: "Is VasifyTech Voice TRAI DLT and DPDP compliant?",
    a: "Yes — VasifyTech Voice supports DLT workflows and is designed to integrate with your compliance processes. We also provide guidance to remain DPDP-ready and to safeguard user data.",
  },
  {
    q: "Which Indian languages does VasifyTech Voice support?",
    a: "VasifyTech supports Hindi, English, Hinglish and many regional languages. We currently support 10+ major Indian languages and expand support per customer needs.",
  },
  {
    q: "Can VasifyTech integrate with our existing telephony & CRM?",
    a: "Yes — VasifyTech integrates with existing telephony providers and popular CRMs. We provide connectors and API hooks to sync call outcomes and events back into your systems.",
  },
  {
    q: "How fast can we go live?",
    a: "Depending on the complexity, VasifyTech can be deployed with a simple voice flow in under a day. Full enterprise rollouts with integrations typically take longer and are scoped per project.",
  },
  {
    q: "How much does VasifyTech Voice cost?",
    a: "Pricing depends on scale, languages, and SLAs. Contact our sales team for a tailored quote; we offer usage-based and subscription plans.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number>(0);
  const headersRef = useRef<Array<HTMLButtonElement | null>>([]);

  const toggle = (i: number) => setOpen((s) => (s === i ? -1 : i));

  const onKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const key = e.key;
    if (key === "ArrowDown" || key === "ArrowUp" || key === "Home" || key === "End") {
      e.preventDefault();
      const len = FAQ.length;
      let next = idx;
      if (key === "ArrowDown") next = (idx + 1) % len;
      if (key === "ArrowUp") next = (idx - 1 + len) % len;
      if (key === "Home") next = 0;
      if (key === "End") next = len - 1;
      headersRef.current[next]?.focus();
    } else if (key === "Enter" || key === " ") {
      e.preventDefault();
      toggle(idx);
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">Questions <span className="text-emerald-300">buyers</span> actually ask.</h2>
            <p className="mt-3 text-sm text-slate-600 max-w-md">Compliance, pricing, deployment, integrations — straight answers, no marketing fluff. If yours isn't here, ask us on the demo call.</p>

            <div className="mt-8">
              <div className="w-48 h-48 rounded-lg bg-slate-50 flex items-center justify-center text-2xl text-emerald-300">VasifyTech</div>
            </div>
          </div>

          <div>
            <div className="space-y-2">
              {FAQ.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={i} className="border-b border-slate-100 last:border-b-0">
                    <h3>
                      <button
                        ref={(el) => (headersRef.current[i] = el)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${i}`}
                        onKeyDown={(e) => onKeyDown(e, i)}
                        onClick={() => toggle(i)}
                        className="w-full flex items-center justify-between py-5 text-left text-slate-900 hover:text-emerald-300"
                      >
                        <span className="font-medium">{item.q}</span>
                        <span className="ml-4 flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-500">{isOpen ? '−' : '＋'}</span>
                      </button>
                    </h3>

                    <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-${i}`} className={`overflow-hidden transition-all duration-200 ${isOpen ? 'max-h-80 mt-2' : 'max-h-0'}`}>
                      <p className="text-sm text-slate-600 pb-5">{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


