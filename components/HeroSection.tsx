'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Lottie from 'lottie-react'
// REMOVED: import lottieAnimation from '../../public/lotti.json'

function Hero() {
  const stats = [
    { value: '15,000+', label: 'Happy Families' },
    { value: '23+', label: 'Years Trust' },
    { value: '98%', label: 'Claim Settlement' },
  ]

  const headingRef = useRef<HTMLHeadingElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  
  const bgOrbTopRef = useRef<HTMLDivElement>(null)
  const bgOrbBottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1 } })
    
    tl.fromTo(badgeRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, delay: 0.2 })
      .fromTo(headingRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, '-=0.7')
      .fromTo(textRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, '-=0.8')
      .fromTo(buttonsRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0 }, '-=0.8')

    gsap.to(bgOrbTopRef.current, {
      x: '+=50', y: '+=30', scale: 1.12, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut'
    })

    gsap.to(bgOrbBottomRef.current, {
      x: '-=40', y: '-=50', scale: 1.08, duration: 10, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.5
    })
  }, [])

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-cream flex flex-col justify-center w-full block clear-both">
      
      {/* Background Ambient Blur Shapes */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div ref={bgOrbTopRef} className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] max-w-[600px] rounded-full bg-[#8B1E1E]/5 blur-[120px]"></div>
        <div ref={bgOrbBottomRef} className="absolute bottom-[10%] left-[-10%] w-[45vw] h-[45vw] max-w-[500px] rounded-full bg-emerald/5 blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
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
            
            <div ref={buttonsRef} className="flex flex-wrap gap-4 items-center justify-start">
              <a href="#insurance" className="inline-block px-8 py-3.5 bg-[#8B1E1E] text-white hover:bg-[#721818] font-semibold text-sm tracking-wide rounded-full shadow-lg shadow-[#8B1E1E]/20 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-center no-underline cursor-pointer border-none outline-none">
                Explore Investments
              </a>
              <a href="#calculator" className="inline-block px-8 py-3.5 bg-transparent border-2 border-[#8B1E1E] text-[#8B1E1E] hover:bg-[#8B1E1E]/5 font-semibold text-sm tracking-wide rounded-full transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-center no-underline cursor-pointer outline-none">
                Calculate Premium
              </a>
            </div>
          </div>

          {/* Right Graphical Canvas Panel with Active Lottie Integration */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 xl:w-96 xl:h-96 aspect-square flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-dashed border-[#8B1E1E]/15 animate-[spin_45s_linear_infinite]"></div>
              <div className="absolute inset-6 rounded-full border border-emerald/10 animate-[spin_35s_linear_infinite_reverse]"></div>
              
              <div className="absolute inset-12 rounded-full bg-white shadow-2xl border border-stone-100 flex items-center justify-center p-6 z-10 transition-transform duration-500 hover:scale-[1.03]">
                <div className="w-full h-full rounded-full bg-cream-dark/20 flex items-center justify-center overflow-hidden">
                  {/* FIXED: Passing string path directly via src prop to avoid file-system resolve loops */}
                  <Lottie 
                    path="/lotti.json" 
                    loop={true} 
                    autoplay={true}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Stats Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 lg:mt-24 w-full">
          {stats.map((stat, i) => (
            <div key={i} className="text-center p-8 bg-white/90 rounded-2xl shadow-md border border-gray-100/60 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <p className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#8B1E1E] mb-2">{stat.value}</p>
              <p className="text-xs font-bold text-text-muted uppercase tracking-widest leading-none">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Hero
