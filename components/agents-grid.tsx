import React from "react";
import { Phone } from "lucide-react";

type Agent = {
  title: string;
  description: string;
  accent: string; // tailwind bg color for header
};

const AGENTS: Agent[] = [
  {
    title: "Customer Support Agent",
    description:
      "Resolve repetitive customer queries to complex issues in seconds with AI-driven, human-like support.",
    accent: "from-sky-100 to-sky-50",
  },
  {
    title: "Sales Voice Agent",
    description:
      "Deliver instant, human-like conversations that qualify leads and book demos at scale.",
    accent: "from-violet-100 to-violet-50",
  },
  {
    title: "Lead Qualification Agent",
    description:
      "Automate high-intent lead qualification and route only qualified prospects to reps.",
    accent: "from-emerald-100 to-emerald-50",
  },
  {
    title: "HR Voice Agent",
    description:
      "Speed up hiring with automated pre-screening and friendly candidate calling that sounds natural.",
    accent: "from-amber-100 to-amber-50",
  },
  {
    title: "Appointment Booking Agent",
    description:
      "Handle scheduling, confirmations and follow-ups with natural voice interactions across businesses.",
    accent: "from-pink-100 to-pink-50",
  },
  {
    title: "Lead Follow-up Agent",
    description:
      "Multilingual, polite reminder & follow-up calls designed for BFSI and NBFC use cases.",
    accent: "from-lime-100 to-lime-50",
  },
];

export default function AgentsGrid() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left column: heading + mascot */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">
              Experience live <span className="text-emerald-700">VasifyTech Voice</span> Agents across every domain &amp; use case.
            </h2>

            <p className="text-sm text-slate-600 max-w-xl">
              Hear it before you buy it. Each agent is a real, production-ready persona — trained on the workflows that move your business forward.
            </p>

            <div className="mt-4 w-full md:w-80 lg:w-96 h-[360px] rounded-xl bg-white/40 shadow-inner flex items-center justify-center">
              {/* Mascot placeholder; replace with an image at /images/mascot.png */}
              <div className="w-56 h-56 bg-gradient-to-b from-white to-slate-100 rounded-full flex items-center justify-center text-4xl text-emerald-600">VasifyTech</div>
            </div>
          </div>

          {/* Right column: agents grid */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {AGENTS.map((a, idx) => (
                <article key={idx} className="rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden">
                  <div className={`h-32 p-4 flex items-end rounded-t-xl bg-gradient-to-b ${a.accent}`}>
                    <div className="flex items-end gap-3 w-full">
                      <div className="w-16 h-16 rounded-lg bg-white/80 flex items-center justify-center border border-white/60">
                        {/* Avatar placeholder */}
                        <div className="w-12 h-12 rounded-full bg-slate-200" />
                      </div>
                      <div className="ml-2 text-sm text-slate-800 font-semibold">{a.title}</div>
                    </div>
                  </div>

                  <div className="p-4">
                    <p className="text-xs text-slate-600 mb-4">{a.description}</p>

                    <a
                      href="tel:+910000000000"
                      className="inline-flex items-center gap-2 w-full justify-center text-sm py-2 px-3 rounded-md bg-white border border-slate-100 shadow-sm text-slate-800"
                    >
                      <Phone size={16} strokeWidth={1} className="text-slate-900" />
                      Start a Call
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
