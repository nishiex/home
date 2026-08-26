"use client";

import React, { useState, useCallback } from "react";import { Check } from 'lucide-react';


export default function IndustrySection() {
  const industryData = [
    {
      name: "Finance & Accounting",
      title: "AI Voice Agent for Finance & Accounting",
      image: "/images/frame-bg.png",
      features: [
        "Automate invoice reminders and payment follow-ups effortlessly",
        "Deliver instant balance or transaction updates via voice",
        "Notify clients of policy or rate changes in real time",
        "Handle vendor payment inquiries automatically, 24/7",
        "Collect financial feedback & satisfaction insights from clients",
      ],
    },
    {
      name: "Healthcare",
      title: "AI Voice Agent for Healthcare",
      image: "/images/frame-bg.png",
      features: [
        "Automate appointment reminders and confirmations",
        "Collect patient feedback and satisfaction insights",
        "Triage basic patient queries before routing to staff",
      ],
    },
    {
      name: "Real Estate",
      title: "AI Voice Agent for Real Estate",
      image: "/images/frame-bg.png",
      features: [
        "Schedule property visits and follow-ups",
        "Qualify leads with natural conversations",
        "Send property updates and reminders",
      ],
    },
    {
      name: "Enterprise",
      title: "AI Voice Agent for Enterprise",
      image: "/images/frame-bg.png",
      features: [
        "Automate internal voice workflows",
        "Integrate with enterprise CRMs",
        "Maintain compliance and audit logs",
      ],
    },
    {
      name: "Banking",
      title: "AI Voice Agent for Banking",
      image: "/images/frame-bg.png",
      features: [
        "Deliver instant balance and transaction updates",
        "Notify clients of suspicious activity",
        "Assist with simple transaction queries",
      ],
    },
    {
      name: "E-Commerce",
      title: "AI Voice Agent for E-Commerce",
      image: "/images/frame-bg.png",
      features: [
        "Handle order status and shipment queries",
        "Collect post-purchase feedback",
        "Initiate returns and refunds workflows",
      ],
    },
    {
      name: "Hospitality",
      title: "AI Voice Agent for Hospitality",
      image: "/images/frame-bg.png",
      features: [
        "Manage bookings and confirmations",
        "Collect guest feedback",
        "Provide quick local recommendations",
      ],
    },
    {
      name: "Schools",
      title: "AI Voice Agent for Schools",
      image: "/images/frame-bg.png",
      features: [
        "Send attendance reminders",
        "Schedule parent-teacher calls",
        "Collect consent and feedback",
      ],
    },
    {
      name: "Restaurants",
      title: "AI Voice Agent for Restaurants",
      image: "/images/frame-bg.png",
      features: [
        "Take reservations and confirmations",
        "Handle order queries",
        "Collect diner feedback",
      ],
    },
  ];

  const [selected, setSelected] = useState(0);

  const onKeyNav = useCallback((e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, industryData.length - 1));
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    }
  }, [industryData.length]);

  const current = industryData[selected];

  return (
    <section className="relative py-20 industry-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-white">
              Optimize operations with industry-specific <span className="text-emerald-300">VasifyTech Voice Agents</span>.
            </h2>
            <p className="mt-3 text-sm text-slate-200 max-w-lg">
              From banking to hospitality, VasifyTech ships with industry-aware conversation flows, compliance posture, and CRM integrations — deployed in under a day.
            </p>
          </div>
          <div className="text-slate-300 text-sm">&nbsp;</div>
        </div>

        <div className="mt-8 relative">
          <div className="rounded-2xl border border-white/10 overflow-hidden bg-[rgba(9,10,25,0.6)] p-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Left nav */}
              <nav className="md:col-span-3 p-2" aria-label="Industries">
                <ul className="space-y-2" role="tablist" onKeyDown={onKeyNav}>
                  {industryData.map((it, i) => {
                    const active = i === selected;
                    return (
                      <li key={it.name}>
                        <button
                          role="tab"
                          aria-selected={active}
                          aria-controls={`industry-panel-${i}`}
                          tabIndex={0}
                          onClick={() => setSelected(i)}
                          className={`w-full text-left px-4 py-3 rounded-md flex items-center justify-between transition-colors text-sm ${
                            active ? "bg-gradient-to-r from-emerald-600 to-emerald-500 text-white" : "text-slate-200 hover:bg-white/5"
                          }`}
                        >
                          <span>{it.name}</span>
                          <span className="text-slate-300">›</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {/* Mascot placeholder */}
                <div className="mt-6 hidden md:block">
                  <div className="w-40 h-40 rounded-xl bg-white/5 flex items-center justify-center text-3xl text-emerald-400">VasifyTech</div>
                </div>
              </nav>

              {/* Right content */}
              <div className="md:col-span-9 p-4">
                <h3 id={`industry-panel-${selected}`} className="text-2xl text-white font-semibold mb-4">
                  {current.title}
                </h3>

                <div className="rounded-lg overflow-hidden bg-slate-800">
                  <img src={current.image} alt={current.title} className="w-full h-56 object-cover" />
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {current.features.map((f, idx) => (
                    <div key={idx} className="p-4 rounded-lg bg-slate-900/60 border border-white/5 flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-200 flex items-center justify-center">
                        <Check size={14} strokeWidth={2} style={{ color: '#064e3b' }} />
                      </div>
                      <div className="text-sm text-slate-200">{f}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Small mascot overlapping bottom-left of the card on mobile */}
          <div className="absolute -left-6 -bottom-10 md:-left-8 md:-bottom-12 pointer-events-none">
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-white/5 flex items-center justify-center text-2xl text-emerald-400">VasifyTech</div>
          </div>
        </div>
      </div>
    </section>
  );
}



