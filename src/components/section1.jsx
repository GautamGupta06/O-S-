import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import img1 from "../assets/img1.png";
import img2 from "../assets/img2.webp";
import img3 from "../assets/img3.webp";

gsap.registerPlugin(ScrollTrigger);

const images = [img1, img2, img3];

export default function Section1() {
  const triggerRef = useRef(null); 
  const pinRef = useRef(null);     
  const colsRef = useRef([]);
  const totalSlices = 4;
  const slideHeight = 600; // Increased height as requested

  useEffect(() => {
    const ctx = gsap.context(() => {
      const totalMove = (images.length - 1) * slideHeight;

      ScrollTrigger.create({
        trigger: triggerRef.current,
        // Start pinning when the top of the trigger reaches 20% of viewport
        start: "49% 20%", 
        end: `+=${totalMove * 2}`, 
        pin: pinRef.current,
        pinSpacing: true, 
        scrub: 1,
        // Using a timeline inside the scrollTrigger is often more stable than onUpdate
        animation: gsap.timeline()
          .to(colsRef.current.filter(Boolean), {
            y: (i) => {
              const isDown = i % 2 === 1;
              return isDown ? totalMove : -totalMove;
            },
            ease: "none"
          }),
        invalidateOnRefresh: true, 
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-gray-700 w-full min-h-screen">
      {/* 1. TRIGGER WRAPPER */}
      <div ref={triggerRef} className="relative w-full">
        
        {/* 2. PINNED CONTENT */}
        <div ref={pinRef} className="w-full flex flex-col items-center bg-gray-900 overflow-hidden">
          
          {/* --- Section 1: Hero --- */}
          <section className="relative w-full h-[65vh]">
            <img 
              className="h-full w-full object-cover rounded-b-xl" 
              src="https://www.greenply.com:5001/originalfile1769165698904-875.jpg" 
              alt="background" 
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black/30">
              <h1 className="text-5xl font-bold ">Oα𝗌𝗂𝗌 Sⱺᥣα𝖼𝖾</h1>
              <p className="text-lg opacity-70 mt-4">Creativity and Innovation</p>
            </div>
          </section>

          {/* --- Section 2: Slices --- */}
          <section className="w-full flex justify-center py-20 bg-gray-900 ">
            <div 
              className="flex w-[80%] overflow-hidden relative border border-cyan-500 shadow-[0_0_35px_rgba(6,182,212,0.5)] rounded-lg bg-gray-800" 
              style={{ height: `${slideHeight}px` }}
            >
              {[0, 1, 2, 3].map((sliceIndex) => {
                const isDown = sliceIndex % 2 === 1;
                const displayImages = isDown ? [...images].reverse() : images;
                const offset = (images.length - 1) * slideHeight;

                return (
                  <div key={sliceIndex} className="flex-1 h-full overflow-hidden">
                    <div 
                      ref={(el) => (colsRef.current[sliceIndex] = el)}
                      className="will-change-transform flex flex-col"
                      style={{ marginTop: isDown ? `-${offset}px` : "0px" }}
                    >
                      {displayImages.map((img, i) => (
                        <div key={i} style={{ height: `${slideHeight}px` }} className="w-full shrink-0">
                          <div
                            className="w-full h-full bg-no-repeat bg-cover"
                            style={{
                              backgroundImage: `url(${img})`,
                              backgroundSize: `${totalSlices * 100}% 100%`,
                              backgroundPosition: `${(sliceIndex / (totalSlices - 1)) * 100}% center`,
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}