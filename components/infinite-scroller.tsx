"use client";

import { useEffect, useRef } from "react";

function InfiniteScroller({
  children,
  speed = 0.06,
  className = "",
}) {
  const trackRef = useRef(null);
  const animationRef = useRef(null);
  const positionRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;

    if (!track || track.children.length === 0) return;

    let lastTime = performance.now();

    const animate = (time) => {
      const delta = time - lastTime;
      lastTime = time;

      positionRef.current -= speed * delta;

      const firstItem = track.children[0];

      if (firstItem) {
        const itemWidth = firstItem.getBoundingClientRect().width;

        const styles = getComputedStyle(track);
        const gap =
          parseFloat(styles.columnGap || styles.gap) || 0;

        const moveWidth = itemWidth + gap;

        if (Math.abs(positionRef.current) >= moveWidth) {
          positionRef.current += moveWidth;
          track.appendChild(firstItem);
        }
      }

      track.style.transform = `translate3d(${positionRef.current}px, 0, 0)`;

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, [speed]);

  return (
    <div
      className={`
        relative
        w-full
        max-w-full
        overflow-hidden
        ${className}
      `}
    >
      <div
        ref={trackRef}
        className="
          flex
          w-max
          items-center
          gap-4
          px-2
          sm:gap-6
          sm:px-4
          will-change-transform
        "
      >
        {children}
      </div>
    </div>
  );
}

export default function VoiceAgentSection({
  Features,
  CenterPreview,
  CTA,
}) {
  return (
    <main
      className="
        relative
        flex
        min-h-screen
        w-full
        items-center
        justify-center
        overflow-hidden
        bg-cover
        bg-center
        bg-no-repeat
        pt-16
        sm:pt-20
        md:pt-24
      "
      style={{
        backgroundImage: "url('/images/frame-bg.png')",
      }}
    >
      {/* Main Content */}
      <div
        className="
          relative
          z-10
          mx-auto
          flex
          w-full
          max-w-7xl
          flex-col
          items-center
          justify-center
          px-4
          py-10
          sm:px-6
          sm:py-16
          md:py-24
        "
      >
        {/* ============================= */}
        {/* Heading */}
        {/* ============================= */}

        <div className="w-full text-center">

          {/* Badge */}
          <div
            className="
              mx-auto
              inline-flex
              max-w-full
              items-center
              justify-center
              rounded-full
              bg-emerald-900/40
              px-3
              py-1
              text-center
              text-[10px]
              leading-4
              text-emerald-100
              sm:px-4
              sm:text-sm
            "
          >
            Built for Indian enterprises · 10+ languages · Private LLM
          </div>

          {/* Small Heading */}
          <h3
            className="
              mt-4
              text-lg
              font-medium
              text-white
              sm:text-2xl
              md:text-3xl
            "
          >
            Build and deploy
          </h3>

          {/* Main Heading */}
          <h1
            className="
              mx-auto
              mt-2
              max-w-4xl
              text-3xl
              font-extrabold
              leading-tight
              text-white
              sm:text-4xl
              md:text-6xl
            "
          >
            VasifyTech Voice Agent in Minutes
          </h1>

          {/* Description */}
          <p
            className="
              mx-auto
              mt-3
              max-w-2xl
              px-1
              text-xs
              leading-5
              text-emerald-100/80
              sm:mt-4
              sm:px-0
              sm:text-base
              sm:leading-6
            "
          >
            VasifyTech Voice picks up every call, holds a real
            conversation in Hindi, Hinglish 10+ other languages,
            captures the outcome, and updates your CRM — 24×7,
            at a fraction of human-agent cost.
          </p>
        </div>

        {/* ============================= */}
        {/* Features / Phone / CTA */}
        {/* ============================= */}

        <div className="mt-8 w-full sm:mt-10 md:mt-12">

          {/* ============================= */}
          {/* DESKTOP */}
          {/* ============================= */}

          <div
            className="
              hidden
              w-full
              items-start
              gap-6
              md:grid
              md:grid-cols-3
              lg:gap-8
            "
          >
            {/* Features */}
            <div className="flex min-w-0 w-full justify-center">
              {Features}
            </div>

            {/* Phone Preview */}
            <div className="flex min-w-0 w-full justify-center">
              {CenterPreview}
            </div>

            {/* CTA */}
            <div className="flex min-w-0 w-full justify-center">
              {CTA}
            </div>
          </div>

          {/* ============================= */}
          {/* MOBILE */}
          {/* ============================= */}

          <div
            className="
              mt-6
              block
              w-full
              max-w-full
              overflow-hidden
              md:hidden
            "
          >
            <InfiniteScroller
              speed={0.06}
              className="
                min-h-[300px]
                w-full
                sm:min-h-[360px]
              "
            >

              {/* Features */}
              <div
                className="
                  flex
                  w-[82vw]
                  max-w-[340px]
                  shrink-0
                  items-center
                  justify-center
                  sm:w-[75vw]
                  sm:max-w-[380px]
                "
              >
                {Features}
              </div>

              {/* Phone */}
              <div
                className="
                  flex
                  w-[82vw]
                  max-w-[340px]
                  shrink-0
                  items-center
                  justify-center
                  sm:w-[75vw]
                  sm:max-w-[380px]
                "
              >
                {CenterPreview}
              </div>

              {/* CTA */}
              <div
                className="
                  flex
                  w-[82vw]
                  max-w-[340px]
                  shrink-0
                  items-center
                  justify-center
                  sm:w-[75vw]
                  sm:max-w-[380px]
                "
              >
                {CTA}
              </div>

            </InfiniteScroller>
          </div>
        </div>
      </div>
    </main>
  );
}