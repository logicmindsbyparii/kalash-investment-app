// 'use client'

// import React, { useState, useEffect } from 'react'

// export default function Navigation() {
//   const [isScrolled, setIsScrolled] = useState(false)

//   useEffect(() => {
//     const handleScroll = () => {
//       // Triggers design shifts when user begins scrolling past the hero line
//       setIsScrolled(window.scrollY > 40)
//     }
//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [])

//   const scrollToSection = (id: string) => {
//     const element = document.getElementById(id)
//     if (element) {
//       // Compensates cleanly for the fixed navbar height to prevent typography clipping bugs
//       const offset = 80 
//       const bodyRect = document.body.getBoundingClientRect().top
//       const elementRect = element.getBoundingClientRect().top
//       const elementPosition = elementRect - bodyRect
//       const offsetPosition = elementPosition - offset

//       window.scrollTo({
//         top: offsetPosition,
//         behavior: 'smooth'
//       })
//     }
//   }

//   return (
//     <nav className={`fixed top-0 w-full z-50 transition-all duration-500 box-border ${
//       isScrolled 
//         ? 'bg-[#FDFBF7]/90 backdrop-blur-md shadow-lg shadow-stone-200/20 py-3 border-b border-stone-200/30' 
//         : 'bg-transparent py-5 border-b border-transparent'
//     }`}>
//       <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex items-center justify-between">
        
//         {/* Logo & Brand Identity */}
//         <div 
//           onClick={() => scrollToSection('home')}
//           className="flex items-center gap-3 select-none group cursor-pointer shrink-0"
//         >
//           {/* Framed container isolating logo_2.jpeg from harsh canvas blocks */}
//           <div className="w-11 h-11 md:w-12 md:h-12 rounded-full overflow-hidden bg-white border border-stone-200/60 shadow-sm p-1 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
//             <img 
//               src="/logo.jpeg" 
//               alt="Kalash Investment Logo" 
//               className="w-full h-full object-contain mix-blend-multiply"
//             />
//           </div>

//           {/* Typography Matrix for brand texts */}
//           <div className="flex flex-col justify-center">
//             <div className="flex items-center leading-none">
//               <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-stone-900">
//                 Kalash
//               </span>
//               <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-[#8B1E1E] ml-1">
//                 Investment
//               </span>
//             </div>
            
//             {/* Tagline configuration matching your brand asset parameters */}
//             <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-[0.18em] text-stone-400 leading-none mt-1.5 transition-colors group-hover:text-[#8B1E1E]">
//               mind your money
//             </span>
//           </div>
//         </div>

//         {/* Desktop Navigation Link Trackers */}
//         <div className="hidden md:flex items-center gap-1 bg-stone-100/50 border border-stone-200/20 rounded-full p-1">
//           <button
//             onClick={() => scrollToSection('insurance')}
//             className="px-5 py-2 text-stone-600 hover:text-[#8B1E1E] transition-colors text-xs font-bold rounded-full hover:bg-white"
//           >
//             Insurance
//           </button>
//           <button
//             onClick={() => scrollToSection('wealth')}
//             className="px-5 py-2 text-stone-600 hover:text-[#8B1E1E] transition-colors text-xs font-bold rounded-full hover:bg-white"
//           >
//             Wealth Hub
//           </button>
//           <button
//             onClick={() => scrollToSection('calculator')}
//             className="px-5 py-2 text-stone-600 hover:text-[#8B1E1E] transition-colors text-xs font-bold rounded-full hover:bg-white"
//           >
//             Calculator
//           </button>
//           <button
//             onClick={() => scrollToSection('testimonials')}
//             className="px-5 py-2 text-stone-600 hover:text-[#8B1E1E] transition-colors text-xs font-bold rounded-full hover:bg-white"
//           >
//             Testimonials
//           </button>
//         </div>

//         {/* Global Action Elements Container */}
//         <div className="flex items-center gap-4 shrink-0">
//           <button
//             onClick={() => scrollToSection('contact')}
//             className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 bg-[#8B1E1E] hover:bg-[#6B1515] text-white rounded-full font-bold text-xs uppercase tracking-widest hover:shadow-xl hover:shadow-[#8B1E1E]/10 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 border-none outline-none cursor-pointer"
//           >
//             Get Started
//           </button>
          
//           {/* Floating WhatsApp Action Handle */}
//           <a
//             href="https://wa.me/918888888888"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="w-10 h-10 bg-[#25D366] hover:bg-[#20ba56] rounded-full flex items-center justify-center text-white hover:shadow-lg hover:shadow-green-500/20 hover:scale-105 transition-all duration-200 outline-none decoration-none"
//             title="Chat on WhatsApp"
//           >
//             <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
//               <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397 0 11.93 0c3.165.001 6.14 1.233 8.377 3.469 2.237 2.236 3.466 5.21 3.466 8.377 0 6.582-5.337 11.93-11.87 11.93-2.01 0-3.987-.511-5.741-1.486L0 24zm6.262-3.722l.34.202c1.611.957 3.511 1.463 5.461 1.464 5.532 0 10.032-4.433 10.035-9.882.002-2.639-1.02-5.12-2.877-6.98C17.423 3.222 14.945 2 12.31 2 6.78 2 2.279 6.433 2.276 11.884c-.001 1.87.489 3.698 1.42 5.312l.221.383-.934 3.411 3.498-.917z"/>
//             </svg>
//           </a>
//         </div>

//       </div>
//     </nav>
//   )
// }

'use client'

import React, { useState, useEffect } from 'react'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Triggers design shifts when user begins scrolling past the hero line
      setIsScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      // Compensates cleanly for the fixed navbar height to prevent typography clipping bugs
      const offset = 80 
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 box-border ${
      isScrolled 
        ? 'bg-[#FDFBF7]/90 backdrop-blur-md shadow-lg shadow-stone-200/20 py-3 border-b border-stone-200/30' 
        : 'bg-transparent py-5 border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo & Brand Identity */}
        <div 
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-3 select-none group cursor-pointer shrink-0"
        >
          {/* Framed container isolating logo.jpeg from harsh canvas blocks */}
          <div className="w-11 h-11 md:w-12 md:h-12 rounded-full overflow-hidden bg-white border border-stone-200/60 shadow-sm p-1 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <img 
              src="/logo.jpeg" 
              alt="Kalash Investment Logo" 
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>

          {/* Typography Matrix for brand texts */}
          <div className="flex flex-col justify-center text-left">
            <div className="flex items-center leading-none">
              <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-stone-900">
                Kalash
              </span>
              <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-[#8B1E1E] ml-1">
                Investment
              </span>
            </div>
            
            {/* Tagline configuration matching your brand asset parameters */}
            <span className="text-[9px] md:text-[10px] uppercase font-bold tracking-[0.18em] text-stone-400 leading-none mt-1.5 transition-colors group-hover:text-[#8B1E1E]">
              mind your money
            </span>
          </div>
        </div>

        {/* Desktop Navigation Link Trackers */}
        <div className="hidden md:flex items-center gap-1 bg-stone-100/50 border border-stone-200/20 rounded-full p-1">
          <button
            onClick={() => scrollToSection('insurance')}
            className="px-5 py-2 text-stone-600 hover:text-[#8B1E1E] transition-colors text-xs font-bold rounded-full hover:bg-white cursor-pointer border-none outline-none"
          >
            Insurance
          </button>
          <button
            onClick={() => scrollToSection('wealth')}
            className="px-5 py-2 text-stone-600 hover:text-[#8B1E1E] transition-colors text-xs font-bold rounded-full hover:bg-white cursor-pointer border-none outline-none"
          >
            Wealth Hub
          </button>
          <button
            onClick={() => scrollToSection('calculator')}
            className="px-5 py-2 text-stone-600 hover:text-[#8B1E1E] transition-colors text-xs font-bold rounded-full hover:bg-white cursor-pointer border-none outline-none"
          >
            Calculator
          </button>
          <button
            onClick={() => scrollToSection('testimonials')}
            className="px-5 py-2 text-stone-600 hover:text-[#8B1E1E] transition-colors text-xs font-bold rounded-full hover:bg-white cursor-pointer border-none outline-none"
          >
            Testimonials
          </button>
        </div>

        {/* Global Action Elements Container */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            onClick={() => scrollToSection('contact')}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 bg-[#8B1E1E] hover:bg-[#6B1515] text-white rounded-full font-bold text-xs uppercase tracking-widest hover:shadow-xl hover:shadow-[#8B1E1E]/10 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 border-none outline-none cursor-pointer"
          >
            Get Started
          </button>
          
          {/* FIXED: Official WhatsApp Action Handle with fill-white vector rules */}
          <a
            href="https://wa.me/919825606528"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 bg-[#25D366] hover:bg-[#20ba56] rounded-full flex items-center justify-center text-white hover:shadow-lg hover:shadow-green-500/20 hover:scale-105 transition-all duration-200 outline-none decoration-none cursor-pointer"
            title="Chat on WhatsApp"
          >
            <svg 
              className="w-5 h-5 fill-white" 
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.505-5.724-1.46L0 24zm6.59-4.846c1.666.988 3.311 1.485 5.358 1.486 5.465 0 9.91-4.444 9.913-9.91.002-2.648-1.02-5.136-2.877-6.995C17.126 1.876 14.65 1.85 12.005 1.85 6.539 1.85 2.093 6.295 2.091 11.76c-.001 2.112.553 4.143 1.606 5.86l-.993 3.626 3.73-.977zM16.9 14.47c-.266-.134-1.58-.78-1.825-.87-.247-.09-.427-.135-.607.134-.18.27-.697.87-.855 1.05-.157.18-.315.203-.58.07-2.617-1.307-4.304-3.353-5.068-4.664-.202-.347.202-.322.577-1.07.06-.12.03-.224-.015-.314-.044-.09-.427-1.03-.585-1.41-.153-.368-.322-.317-.442-.323l-.377-.006c-.27 0-.709.1-1.077.5-.37.4-1.412 1.38-1.412 3.366 0 1.985 1.442 3.903 1.642 4.17.2.267 2.837 4.332 6.873 6.074 1 .43 1.785.688 2.395.882.1.033.195.03.268.019.265-.04 1.58-.646 1.803-1.27.224-.623.224-1.157.157-1.27-.067-.112-.247-.202-.513-.335z"/>
            </svg>
          </a>
        </div>

      </div>
    </nav>
  )
}