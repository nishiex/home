"use client";

import React, { useState } from "react";
import { Calendar, Clock, MessageSquare, RefreshCw, Truck, CreditCard, CheckCircle } from "lucide-react";

type Item = { title: string; desc: string; icon: JSX.Element };

const Outbound: Item[] = [
  {
    title: "Appointment Booking Agent",
    desc: "Handle appointment scheduling, confirmations and follow-ups with natural voice interactions across hospitals, clinics, salons & service businesses.",
    icon: <Calendar size={20} strokeWidth={1.2} className="text-slate-900" />,
  },
  {
    title: "Payment Reminders",
    desc: "RBI-compliant EMI & invoice reminders with promise-to-pay capture, payment link send-out, and audit-trailed call records.",
    icon: <Clock size={20} strokeWidth={1.2} className="text-slate-900" />,
  },
  {
    title: "Customer Follow-ups",
    desc: "Post-purchase, post-service satisfaction calls with friendly multilingual conversation and structured feedback capture.",
    icon: <MessageSquare size={20} strokeWidth={1.2} className="text-slate-900" />,
  },
  {
    title: "Outreach Campaigns",
    desc: "Exclusive discount offers, upsell campaigns, and re-engagement calls — VasifyTech adapts tone to each customer's purchase history.",
    icon: <RefreshCw size={20} strokeWidth={1.2} className="text-slate-900" />,
  },
  {
    title: "Delivery Updates",
    desc: "Proactive order confirmation, real-time delivery status, and reschedule coordination — keeping customers informed every step.",
    icon: <Truck size={20} strokeWidth={1.2} className="text-slate-900" />,
  },
  {
    title: "Subscription Renewals",
    desc: "Insurance, telecom, SaaS renewals — VasifyTech calls before churn happens, captures intent, and routes complex cases to humans.",
    icon: <RefreshCw size={20} strokeWidth={1.2} className="text-slate-900" />,
  },
];

const Inbound: Item[] = [
  {
    title: "Support Triage",
    desc: "Automate first-level support with intent detection and route complex issues to the right team.",
    icon: <MessageSquare size={20} strokeWidth={1.2} className="text-slate-900" />,
  },
  {
    title: "Order Status",
    desc: "Quick status checks for orders and deliveries via natural voice, reducing hold times and manual lookups.",
    icon: <Truck size={20} strokeWidth={1.2} className="text-slate-900" />,
  },
  {
    title: "Payments Support",
    desc: "Assist callers with payment confirmation, refunds, and basic billing inquiries with secure verification.",
    icon: <CreditCard size={20} strokeWidth={1.2} className="text-slate-900" />,
  },
  {
    title: "Reservation Changes",
    desc: "Inbound callers can modify bookings or reschedule without waiting for an agent.",
    icon: <Calendar size={20} strokeWidth={1.2} className="text-slate-900" />,
  },
  {
    title: "Feedback Capture",
    desc: "Collect structured NPS and CSAT feedback automatically at the end of calls.",
    icon: <CheckCircle size={20} strokeWidth={1.2} className="text-slate-900" />,
  },
];

export default function WorkflowSection() {
  const [mode, setMode] = useState<"outbound" | "inbound">("outbound");

  const items = mode === "outbound" ? Outbound : Inbound;

  return (
    <section className="workflow-bg py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">VasifyTech Voice AI Agent for Every function<br /><span className="text-emerald-300">in your business workflow</span></h2>
          <p className="mt-3 text-sm text-slate-600 max-w-2xl mx-auto">Hear how VasifyTech handles real-world calls across the most common outbound & inbound workflows in Indian business.</p>
        </div>

        <div className="mt-6 flex justify-center">
          <div className="inline-flex rounded-full bg-white p-1 border border-slate-200 shadow-sm">
            <button
              onClick={() => setMode("outbound")}
              className={`px-6 py-2 rounded-full transition text-sm ${mode === "outbound" ? "bg-gradient-to-r from-indigo-900 to-indigo-500 text-white" : "text-slate-600"}`}>
              Outbound
            </button>
            <button
              onClick={() => setMode("inbound")}
              className={`px-6 py-2 rounded-full transition text-sm ${mode === "inbound" ? "bg-gradient-to-r from-indigo-900 to-indigo-500 text-white" : "text-slate-600"}`}>
              Inbound
            </button>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-2xl p-8 shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {items.map((it, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-md bg-sky-50 flex items-center justify-center">{it.icon}</div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">{it.title}</h4>
                  <p className="mt-1 text-xs text-slate-600 max-w-sm">{it.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
