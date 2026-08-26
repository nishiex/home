import InfiniteScroller from "../components/infinite-scroller";
import AgentsGrid from "../components/agents-grid";
import IndustrySection from "../components/industry-section";
import WorkflowSection from "../components/workflow-section";
import FAQSection from "../components/faq-section";
import Footer from "../components/footer";
import CtaBanner from "../components/cta-banner";
import { CheckCircle } from 'lucide-react';
import Navbar from "@/components/navbar";

export default function Home() {
  const Features = (
    <ul className="space-y-4 text-white">
      <li className="flex items-start gap-[22px]">
        <span className="flex-shrink-0 w-7 h-7 rounded-full  flex items-center justify-center  font-bold">
          <CheckCircle size={32} strokeWidth={1.2} style={{ color: '#DEEFB7' }} />
        </span>
        <span>Real-time Human Like Voice</span>
      </li>

      <li className="flex items-start gap-[22px]">
        <span className="flex-shrink-0 w-7 h-7 rounded-full  flex items-center justify-center  font-bold">
          <CheckCircle size={32} strokeWidth={1.2} style={{ color: '#DEEFB7' }} />
        </span>
        <span>Powered by Private LLM</span>
      </li>

      <li className="flex items-start gap-[22px]">
        <span className="flex-shrink-0 w-7 h-7 rounded-full  flex items-center justify-center  font-bold">
          <CheckCircle size={32} strokeWidth={1.2} style={{ color: '#DEEFB7' }} />
        </span>
        <span>Enterprise-grade Security</span>
      </li>

      <li className="flex items-start gap-[22px]">
        <span className="flex-shrink-0 w-7 h-7 rounded-full  flex items-center justify-center  font-bold">
          <CheckCircle size={32} strokeWidth={1.2} style={{ color: '#DEEFB7' }} />
        </span>
        <span>Driven by AI Intelligence</span>
      </li>

      <li className="flex items-start gap-[22px]">
        <span className="flex-shrink-0 w-7 h-7 rounded-full  flex items-center justify-center  font-bold">
          <CheckCircle size={32} strokeWidth={1.2} style={{ color: '#DEEFB7' }} />
        </span>
        <span>Multiply Productivity 5x</span>
      </li>

      <li className="flex items-start gap-[22px]">
        <span className="flex-shrink-0 w-7 h-7 rounded-full  flex items-center justify-center  font-bold">
          <CheckCircle size={32} strokeWidth={1.2} style={{ color: '#DEEFB7' }} />
        </span>
        <span>Zero Missed Calls</span>
      </li>
    </ul>
  );

  const CenterPreview = (
    <div className="flex justify-center">
      <div className="w-full max-w-md bg-gradient-to-br from-[#042022]/80 to-[#003b1b]/60 border border-emerald-700/30 rounded-xl p-4 shadow-2xl">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm text-emerald-200 font-semibold">Customer Support Agent</div>
          <div className="text-xs text-emerald-300">VasifyTech Voice</div>
        </div>

        <div className="space-y-3">
          <div className="bg-black/60 text-white rounded-lg p-3">So I run a restaurant business, and I would like a solution for a restaurant business.</div>
          <div className="bg-emerald-600/90 text-black rounded-lg p-3">What did you share? Our video surveillance of the service would be a great fit for a restaurant. Does that sound right to you?</div>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-emerald-300">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">A</span>
            <span className="font-medium">4.7</span>
          </div>
          <div className="text-emerald-400">Live</div>
        </div>
      </div>
    </div>
  );

  const CTA = (
    <aside className="flex flex-col items-center gap-6">
      <div className="w-56 h-56 bg-white/5 rounded-2xl flex items-center justify-center text-white text-xl">Mascot Placeholder</div>

      <div className="w-full flex flex-col items-center gap-2">
        <div className="text-white text-lg font-semibold">FREE DEMO*</div>
        <a className="inline-block mt-2 bg-emerald-100 text-emerald-900 rounded-full px-5 py-2" href="tel:+910000000000">Call on +91 0000000000</a>
      </div>
    </aside>
  );

  return (
    <>
    <Navbar></Navbar>
      <main
  className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat pt-16 sm:pt-20"
  style={{ backgroundImage: "url('/images/frame-bg.png')" }}
>
  <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 py-10 sm:px-6 sm:py-16 md:py-24">

    {/* Heading */}
    <div className="w-full text-center">
      <div className="mx-auto inline-flex max-w-full items-center justify-center rounded-full bg-emerald-900/40 px-3 py-1 text-center text-[10px] leading-4 text-emerald-100 sm:px-4 sm:text-sm">
        Built for Indian enterprises · 10+ languages · Private LLM
      </div>

      <h3 className="mt-4 text-lg font-medium text-white sm:text-2xl md:text-3xl">
        Build and deploy
      </h3>

      <h1 className="mx-auto mt-2 max-w-4xl text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-6xl">
        VasifyTech Voice Agent in Minutes
      </h1>

      <p className="mx-auto mt-3 max-w-2xl px-1 text-xs leading-5 text-emerald-100/80 sm:mt-4 sm:px-0 sm:text-base sm:leading-6">
        VasifyTech Voice picks up every call, holds a real conversation in
        Hindi, Hinglish 10+ other languages, captures the outcome, and updates
        your CRM — 24×7, at a fraction of human-agent cost.
      </p>
    </div>

    {/* Content */}
    <div className="mt-8 w-full sm:mt-10 md:mt-12">

      {/* Desktop */}
      <div className="hidden items-start gap-6 md:grid md:grid-cols-3 lg:gap-8">
        <div className="min-w-0">
          {Features}
        </div>

        <div className="min-w-0">
          {CenterPreview}
        </div>

        <div className="min-w-0">
          {CTA}
        </div>
      </div>

      {/* Mobile */}
      <div className="block w-full md:hidden">
       <InfiniteScroller>
  <div className="w-full max-w-full shrink-0">
            {Features}
          </div>
        

       </InfiniteScroller>
        
          <div className="w-full max-w-full shrink-0">
            {CenterPreview}
          </div>

          <div className="w-full max-w-full shrink-0">
            {CTA}
          </div>
      </div>

    </div>
  </div>
</main>

      {/* Stats / problem section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">Every missed call is lost revenue.<br /><span className="text-emerald-300">Every bad IVR is a lost customer.</span></h2>
            </div>
            <div className="text-gray-600">Inbound teams can't answer at 11 PM. Outbound teams can't dial 10,000 leads a day. IVRs lose 40% of callers before they reach a human. Collections burns 70% of its time on right-party-contact attempts.</div>
          </div>

          <div className="mt-10">
            <div className="rounded-xl bg-sky-50 p-1 md:p-2">
              <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-sky-100 rounded-lg overflow-hidden bg-sky-50">
                <div className="p-8 text-center">
                  <div className="text-4xl md:text-5xl font-extrabold text-sky-900">40%</div>
                  <div className="mt-2 text-sm text-sky-700">of callers abandon IVRs before reaching a human</div>
                </div>

                <div className="p-8 text-center">
                  <div className="text-4xl md:text-5xl font-extrabold text-sky-900">3×</div>
                  <div className="mt-2 text-sm text-sky-700">higher pickup rates when calls happen on the prospect's schedule</div>
                </div>

                <div className="p-8 text-center">
                  <div className="text-4xl md:text-5xl font-extrabold text-sky-900">70%</div>
                  <div className="mt-2 text-sm text-sky-700">of collections-team time spent on RPC attempts that go to voicemail</div>
                </div>

                <div className="p-8 text-center">
                  <div className="text-4xl md:text-5xl font-extrabold text-sky-900">24/7</div>
                  <div className="mt-2 text-sm text-sky-700">Instant, Always-On Service</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button className="inline-block bg-gradient-to-r from-[#0b1020] to-[#3b5af6] text-white px-6 py-3 rounded-full shadow-lg">Schedule a Demo Call</button>
          </div>
        </div>
      </section>

      {/* Agents showcase */}
      <AgentsGrid />

      {/* Industry section (uses frame-bg.png as hero image and background) */}
      <IndustrySection />

      {/* Workflow section: Outbound / Inbound features */}
      <WorkflowSection />

      {/* FAQ section */}
      <FAQSection />

      {/* CTA banner (separate from footer) */}
      <CtaBanner />

      {/* Footer */}
      <Footer />
    </>
  );
}
