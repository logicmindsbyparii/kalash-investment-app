// 'use client'

// import React, { useEffect, useRef } from 'react'
// import gsap from 'gsap'

// export default function HeroSection() {
//   const headingRef = useRef(null)
//   const subheadingRef = useRef(null)
//   const buttonsRef = useRef(null)

//   useEffect(() => {
//     // Animate heading
//     gsap.fromTo(
//       headingRef.current,
//       { opacity: 0, y: 60 },
//       { opacity: 1, y: 0, duration: 1.2, ease: 'power4.out' }
//     )

//     // Animate subheading
//     gsap.fromTo(
//       subheadingRef.current,
//       { opacity: 0, y: 40 },
//       { opacity: 1, y: 0, duration: 1.2, delay: 0.3, ease: 'power4.out' }
//     )

//     // Animate buttons
//     gsap.fromTo(
//       buttonsRef.current,
//       { opacity: 0, y: 30 },
//       { opacity: 1, y: 0, duration: 1.2, delay: 0.6, ease: 'power4.out' }
//     )
//   }, [])

//   const scrollToSection = (id: string) => {
//     const element = document.getElementById(id)
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' })
//     }
//   }

//   return (
//     <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
//       {/* Background gradient elements */}
//       <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
//       <div className="absolute bottom-20 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>

//       <div className="max-w-4xl mx-auto px-4 md:px-6 text-center z-10">
//         {/* Badge */}
//         <div className="inline-block mb-6">
//           <span className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium">
//             <span className="w-2 h-2 bg-accent rounded-full"></span>
//             Wealth Management Excellence
//           </span>
//         </div>

//         {/* Heading */}
//         <h1
//           ref={headingRef}
//           className="text-5xl md:text-7xl font-serif font-bold text-primary mb-6 leading-tight text-balance"
//         >
//           Cultivating Wealth, Securing Generations
//         </h1>

//         {/* Subheading */}
//         <p
//           ref={subheadingRef}
//           className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed text-pretty"
//         >
//           At Kalash Investment, we believe in building lasting financial security. Our comprehensive suite of insurance and wealth solutions protects what matters most and grows your legacy.
//         </p>

//         {/* CTA Buttons */}
//         <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 justify-center">
//           <button
//             onClick={() => scrollToSection('insurance')}
//             className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 hover:bg-primary/90"
//           >
//             Explore Investments
//           </button>
//           <button
//             onClick={() => scrollToSection('calculator')}
//             className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold text-lg hover:bg-primary/5 transition-all duration-300"
//           >
//             Calculate Premium
//           </button>
//         </div>

//         {/* Stats */}
//         <div className="grid grid-cols-3 gap-6 mt-16 md:mt-20">
//           <div className="space-y-2">
//             <p className="text-3xl md:text-4xl font-bold text-primary">₹10Cr+</p>
//             <p className="text-sm text-muted-foreground">Assets Managed</p>
//           </div>
//           <div className="space-y-2">
//             <p className="text-3xl md:text-4xl font-bold text-primary">5000+</p>
//             <p className="text-sm text-muted-foreground">Happy Clients</p>
//           </div>
//           <div className="space-y-2">
//             <p className="text-3xl md:text-4xl font-bold text-primary">25+</p>
//             <p className="text-sm text-muted-foreground">Years Experience</p>
//           </div>
//         </div>
//       </div>

//       {/* Scroll indicator */}
//       <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
//         <svg className="w-6 h-6 text-primary" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
//           <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
//         </svg>
//       </div>
//     </section>
//   )
// }



// 'use client'

// import { useEffect, useRef } from 'react';
// import { gsap } from 'gsap';

// function Hero() {
//   const stats = [
//     // { value: '₹500Cr+', label: 'Assets Managed' },
//     { value: '1500+', label: 'Happy Families' },
//     { value: '23+', label: 'Years Trust' },
//     { value: '98%', label: 'Claim Settlement' },
//   ]

//   const headingRef = useRef<HTMLHeadingElement>(null);
//   const textRef = useRef<HTMLParagraphElement>(null);
//   const buttonsRef = useRef<HTMLDivElement>(null);
//   const badgeRef = useRef<HTMLDivElement>(null);
  
//   const bgOrbTopRef = useRef<HTMLDivElement>(null);
//   const bgOrbBottomRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1 } });
    
//     tl.fromTo(badgeRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, delay: 0.2 })
//       .fromTo(headingRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, '-=0.7')
//       .fromTo(textRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, '-=0.8')
//       .fromTo(buttonsRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0 }, '-=0.8');

//     gsap.to(bgOrbTopRef.current, {
//       x: '+=50',
//       y: '+=30',
//       scale: 1.12,
//       duration: 8,
//       repeat: -1,
//       yoyo: true,
//       ease: 'sine.inOut'
//     });

//     gsap.to(bgOrbBottomRef.current, {
//       x: '-=40',
//       y: '-=50',
//       scale: 1.08,
//       duration: 10,
//       repeat: -1,
//       yoyo: true,
//       ease: 'sine.inOut',
//       delay: 0.5
//     });
//   }, []);

//   return (
//     <section id="home" className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-cream flex flex-col justify-center w-full block clear-both">
      
//       {/* Background Ambient Blur Shapes */}
//       <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
//         <div 
//           ref={bgOrbTopRef}
//           className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] max-w-[600px] rounded-full bg-[#8B1E1E]/5 blur-[120px]"
//         ></div>
//         <div 
//           ref={bgOrbBottomRef}
//           className="absolute bottom-[10%] left-[-10%] w-[45vw] h-[45vw] max-w-[500px] rounded-full bg-emerald/5 blur-[100px]"
//         ></div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
//         {/* Core Layout Split Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
          
//           {/* Left Text Block Workspace */}
//           <div className="lg:col-span-7 flex flex-col justify-center text-left">
//             <div ref={badgeRef} className="inline-flex items-center gap-2.5 bg-white border border-[#8B1E1E]/10 shadow-sm rounded-full px-4 py-2 mb-6 self-start select-none">
//               <span className="w-2 h-2 rounded-full bg-emerald animate-pulse"></span>
//               <span className="text-xs font-bold text-[#8B1E1E] uppercase tracking-wider">Trusted Since 2012</span>
//             </div>
            
//             <h1 ref={headingRef} className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-[4.75rem] font-bold leading-[1.12] mb-6 text-text-primary tracking-tight">
//               Cultivating Wealth,<br/>
//               <span className="text-[#8B1E1E]">Securing</span> Generations
//             </h1>
            
//             <p ref={textRef} className="text-base sm:text-lg text-text-secondary leading-relaxed mb-8 max-w-xl font-medium">
//               Your trusted partner in building lasting wealth through premium insurance solutions and strategic investment planning.
//             </p>
            
//             {/* CTA Buttons Row - Fixed With Crimson Styling Blocks */}
//             <div ref={buttonsRef} className="flex flex-wrap gap-4 items-center justify-start">
//               <a 
//                 href="#insurance" 
//                 className="inline-block px-8 py-3.5 bg-[#8B1E1E] text-white hover:bg-[#721818] font-semibold text-sm tracking-wide rounded-full shadow-lg shadow-[#8B1E1E]/20 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-center no-underline cursor-pointer border-none outline-none"
//               >
//                 Explore Investments
//               </a>
//               <a 
//                 href="#calculator" 
//                 className="inline-block px-8 py-3.5 bg-transparent border-2 border-[#8B1E1E] text-[#8B1E1E] hover:bg-[#8B1E1E]/5 font-semibold text-sm tracking-wide rounded-full transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-center no-underline cursor-pointer outline-none"
//               >
//                 Calculate Premium
//               </a>
//             </div>
//           </div>

//           {/* Right Graphical Canvas Panel */}
//           <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
//             <div className="relative w-64 h-64 sm:w-80 sm:h-80 xl:w-96 xl:h-96 aspect-square flex items-center justify-center">
//               <div className="absolute inset-0 rounded-full border border-dashed border-[#8B1E1E]/15 animate-[spin_45s_linear_infinite]"></div>
//               <div className="absolute inset-6 rounded-full border border-emerald/10 animate-[spin_35s_linear_infinite_reverse]"></div>
              
//               <div className="absolute inset-12 rounded-full bg-white shadow-2xl border border-stone-100 flex items-center justify-center p-8 z-10 transition-transform duration-500 hover:scale-[1.03]">
//                 <div className="w-full h-full rounded-full bg-cream-dark/20 p-4 flex items-center justify-center overflow-hidden">
//                   <img src="/logo.jpeg" alt="Kalash Investment Identity" className="w-full h-full object-contain mix-blend-multiply drop-shadow-sm" />
//                 </div>
//               </div>
//             </div>
//           </div>

//         </div>

//         {/* Separated Stats Matrix - Structured alignment layout */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-16 lg:mt-24 w-full">
//           {stats.map((stat, i) => (
//             <div key={i} className="text-center p-6 sm:p-8 bg-white/90 rounded-2xl shadow-md border border-gray-100/60 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
//               <p className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#8B1E1E] mb-1.5">{stat.value}</p>
//               <p className="text-[10px] sm:text-xs font-bold text-text-muted uppercase tracking-widest">{stat.label}</p>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   )
// }

// export default Hero;

'use client'

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

function Hero() {
  // Balanced data matching exactly 3 metrics to fill the row perfectly
  const stats = [
    { value: '1500+', label: 'Happy Families' },
    { value: '23+', label: 'Years Trust' },
    { value: '98%', label: 'Claim Settlement' },
  ]

  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  
  const bgOrbTopRef = useRef<HTMLDivElement>(null);
  const bgOrbBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1 } });
    
    tl.fromTo(badgeRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, delay: 0.2 })
      .fromTo(headingRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, '-=0.7')
      .fromTo(textRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, '-=0.8')
      .fromTo(buttonsRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0 }, '-=0.8');

    gsap.to(bgOrbTopRef.current, {
      x: '+=50',
      y: '+=30',
      scale: 1.12,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    gsap.to(bgOrbBottomRef.current, {
      x: '-=40',
      y: '-=50',
      scale: 1.08,
      duration: 10,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 0.5
    });
  }, []);

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-cream flex flex-col justify-center w-full block clear-both">
      
      {/* Background Ambient Blur Shapes */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div 
          ref={bgOrbTopRef}
          className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] max-w-[600px] rounded-full bg-[#8B1E1E]/5 blur-[120px]"
        ></div>
        <div 
          ref={bgOrbBottomRef}
          className="absolute bottom-[10%] left-[-10%] w-[45vw] h-[45vw] max-w-[500px] rounded-full bg-emerald/5 blur-[100px]"
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Core Layout Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
          
          {/* Left Text Block Workspace */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <div ref={badgeRef} className="inline-flex items-center gap-2.5 bg-white border border-[#8B1E1E]/10 shadow-sm rounded-full px-4 py-2 mb-6 self-start select-none">
              <span className="w-2 h-2 rounded-full bg-emerald animate-pulse"></span>
              <span className="text-xs font-bold text-[#8B1E1E] uppercase tracking-wider">Trusted Since 2012</span>
            </div>
            
            <h1 ref={headingRef} className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-[4.75rem] font-bold leading-[1.12] mb-6 text-text-primary tracking-tight">
              Cultivating Wealth,<br/>
              <span className="text-[#8B1E1E]">Securing</span> Generations
            </h1>
            
            <p ref={textRef} className="text-base sm:text-lg text-text-secondary leading-relaxed mb-8 max-w-xl font-medium">
              Your trusted partner in building lasting wealth through premium insurance solutions and strategic investment planning.
            </p>
            
            {/* CTA Buttons Row */}
            <div ref={buttonsRef} className="flex flex-wrap gap-4 items-center justify-start">
              <a 
                href="#insurance" 
                className="inline-block px-8 py-3.5 bg-[#8B1E1E] text-white hover:bg-[#721818] font-semibold text-sm tracking-wide rounded-full shadow-lg shadow-[#8B1E1E]/20 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-center no-underline cursor-pointer border-none outline-none"
              >
                Explore Investments
              </a>
              <a 
                href="#calculator" 
                className="inline-block px-8 py-3.5 bg-transparent border-2 border-[#8B1E1E] text-[#8B1E1E] hover:bg-[#8B1E1E]/5 font-semibold text-sm tracking-wide rounded-full transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-center no-underline cursor-pointer outline-none"
              >
                Calculate Premium
              </a>
            </div>
          </div>

          {/* Right Graphical Canvas Panel */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 xl:w-96 xl:h-96 aspect-square flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-dashed border-[#8B1E1E]/15 animate-[spin_45s_linear_infinite]"></div>
              <div className="absolute inset-6 rounded-full border border-emerald/10 animate-[spin_35s_linear_infinite_reverse]"></div>
              
              <div className="absolute inset-12 rounded-full bg-white shadow-2xl border border-stone-100 flex items-center justify-center p-8 z-10 transition-transform duration-500 hover:scale-[1.03]">
                <div className="w-full h-full rounded-full bg-cream-dark/20 p-4 flex items-center justify-center overflow-hidden">
                  <img src="/logo.jpeg" alt="Kalash Investment Identity" className="w-full h-full object-contain mix-blend-multiply drop-shadow-sm" />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* FIXED: Swapped md:grid-cols-4 to md:grid-cols-3 to center the cards perfectly */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 lg:mt-24 w-full">
          {stats.map((stat, i) => (
            <div 
              key={i} 
              className="text-center p-8 bg-white/90 rounded-2xl shadow-md border border-gray-100/60 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <p className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#8B1E1E] mb-2">{stat.value}</p>
              <p className="text-xs font-bold text-text-muted uppercase tracking-widest leading-none">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Hero;