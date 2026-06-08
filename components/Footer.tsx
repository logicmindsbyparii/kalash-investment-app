// 'use client'

// import React from 'react'
// import { useRouter } from 'next/navigation'

// export default function Footer() {
//   const router = useRouter()

//   const scrollToSection = (id: string) => {
//     const element = document.getElementById(id)
//     if (element) {
//       element.scrollIntoView({ behavior: 'smooth' })
//     }
//   }

//   const navigateToLegal = (slug: string) => {
//     router.push(`/legal/${slug}`)
//   }

//   return (
//     <footer className="bg-[#8B1E1E] text-white pt-24 pb-12 w-full block relative z-20 clear-both border-t border-stone-900/10">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
//         {/* Main Footer Column Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16 w-full items-start">
          
//           {/* Column 1: Brand Info & Social Media Anchors */}
//           <div className="flex flex-col justify-start text-left">
//             <div 
//               onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }}
//               className="flex items-center gap-3 mb-6 bg-white/5 p-3 rounded-2xl border border-white/10 self-start cursor-pointer select-none"
//             >
//               <div className="w-10 h-10 rounded-xl overflow-hidden bg-white p-1 flex items-center justify-center shrink-0">
//                 <img src="/logo.jpeg" alt="Kalash Investment" className="w-full h-full object-contain" />
//               </div>
//               <div className="flex flex-col justify-center leading-none">
//                 <span className="font-serif text-xl font-bold text-white">Kalash Investment</span>
//                 <span className="text-[9px] uppercase font-bold tracking-[0.18em] text-white/60 mt-1">mind your money</span>
//               </div>
//             </div>
            
//             <p className="text-white/80 text-sm leading-relaxed mb-6 font-medium">
//               Your trusted partner in building lasting wealth through premium insurance solutions and strategic investment planning since 2012.
//             </p>
            
//             {/* Social Media SVG Handle Arrays: Mapped to real operational assets */}
//             <div className="flex gap-3">
//               {/* Facebook Anchor Link */}
//               <a 
//                 href="https://facebook.com/@kalashinvestments/" 
//                 target="_blank" 
//                 rel="noopener noreferrer" 
//                 className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/20 text-white transition-all hover:-translate-y-0.5"
//                 title="Follow us on Facebook"
//               >
//                 <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
//                   <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
//                 </svg>
//               </a>

//               {/* Instagram Anchor Link */}
//               <a 
//                 href="https://instagram.com/@kalashinvestments/" 
//                 target="_blank" 
//                 rel="noopener noreferrer" 
//                 className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/20 text-white transition-all hover:-translate-y-0.5"
//                 title="Follow us on Instagram"
//               >
//                 <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
//                   <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
//                 </svg>
//               </a>

//               {/* YouTube Anchor Link */}
//               <a 
//                 href="https://www.youtube.com/@kalashinvestment6952" 
//                 target="_blank" 
//                 rel="noopener noreferrer" 
//                 className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/20 text-white transition-all hover:-translate-y-0.5"
//                 title="Subscribe on YouTube"
//               >
//                 <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
//                   <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
//                 </svg>
//               </a>
//             </div>
//           </div>

//           {/* Column 2: Products Links */}
//           <div className="flex flex-col text-left">
//             <h4 className="font-serif text-lg font-bold text-white mb-6 tracking-wide border-b border-white/5 pb-2 uppercase">Products</h4>
//             <ul className="space-y-3 p-0 m-0 list-none">
//               <li>
//                 <button onClick={() => scrollToSection('insurance')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
//                   Insurance Solutions
//                 </button>
//               </li>
//               <li>
//                 <button onClick={() => scrollToSection('wealth')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
//                   Wealth Management
//                 </button>
//               </li>
//               <li>
//                 <button onClick={() => scrollToSection('wealth')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
//                   Investment Plans
//                 </button>
//               </li>
//               <li>
//                 <button onClick={() => scrollToSection('wealth')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
//                   Mutual Funds
//                 </button>
//               </li>
//             </ul>
//           </div>

//           {/* Column 3: Support Link Track */}
//           <div className="flex flex-col text-left">
//             <h4 className="font-serif text-lg font-bold text-white mb-6 tracking-wide border-b border-white/5 pb-2 uppercase">Support</h4>
//             <ul className="space-y-3 p-0 m-0 list-none">
//               <li>
//                 <a href="tel:1800KALASH" className="text-white/70 hover:text-white text-sm font-semibold block decoration-none transition-colors">1800-KALASH (25274)</a>
//               </li>
//               <li>
//                 <a href="mailto:support@kalash.com" className="text-white/70 hover:text-white text-sm font-semibold block decoration-none transition-colors">support@kalash.com</a>
//               </li>
//               <li>
//                 <button onClick={() => scrollToSection('contact')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
//                   Contact Us
//                 </button>
//               </li>
//               {/* <li>
//                 <button onClick={() => scrollToSection('testimonials')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
//                   FAQ
//                 </button>
//               </li> */}
//             </ul>
//           </div>

//           {/* Column 4: Legal Links */}
//           {/* <div className="flex flex-col text-left">
//             <h4 className="font-serif text-lg font-bold text-white mb-6 tracking-wide border-b border-white/5 pb-2 uppercase">Legal</h4>
//             <ul className="space-y-3 p-0 m-0 list-none">
//               <li>
//                 <button onClick={() => navigateToLegal('privacy-policy')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
//                   Privacy Policy
//                 </button>
//               </li>
//               <li>
//                 <button onClick={() => navigateToLegal('terms-conditions')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
//                   Terms & Conditions
//                 </button>
//               </li>
//               <li>
//                 <button onClick={() => navigateToLegal('disclaimers')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
//                   Disclaimers
//                 </button>
//               </li>
//               <li>
//                 <button onClick={() => navigateToLegal('compliance')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
//                   Compliance
//                 </button>
//               </li>
//             </ul>
//           </div> */}

//           {/* Column 5: Map & Address integrated into the vacant right space */}
//           <div className="flex flex-col w-full text-left lg:col-span-1">
//             <h4 className="font-serif text-lg font-bold text-white mb-6 tracking-wide border-b border-white/5 pb-2 uppercase">Our Office</h4>
            
//             {/* Embedded Iframe Container using your exact custom Google Maps configuration */}
//             <div className="w-full h-32 rounded-xl overflow-hidden relative shadow-md mb-4 bg-black/10 border border-white/10">
//               <iframe 
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.9831345766256!2d72.79386947934145!3d21.19282893021295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04dd470cb4ae3%3A0x6a1bd5a7a094f9e5!2sKalash%20Investment!5e0!3m2!1sen!2sin!4v1780903628060!5m2!1sen!2sin" 
//                 className="absolute inset-0 w-full h-full border-0 m-0 p-0 filter invert contrast-125 opacity-80 hover:opacity-100 transition-opacity duration-300"
//                 allowFullScreen={true} 
//                 loading="lazy" 
//                 referrerPolicy="no-referrer-when-downgrade"
//                 title="Office Location Map"
//               ></iframe>
//             </div>

//             {/* Address Details under the Map */}
//             <p className="text-white/90 text-xs font-semibold tracking-wide leading-relaxed m-0">  
//             UG - 16, Ascon Plaza, Nr. Bhulka Bhavan School, Adajan
//             </p>
//           </div>

//         </div>

//         {/* Separator Line */}
//         <div className="border-t border-white/10 my-8 w-full block"></div>

//         {/* Bottom Bar Content */}
//         <div className="flex flex-col lg:flex-row justify-between items-center gap-6 w-full">
//           <p className="text-white/60 text-xs text-center lg:text-left font-semibold tracking-wide">
//             © 2026 Kalash Investment. All rights reserved. SEBI Registered Investment Advisor.
//           </p>
          
//           {/* Sub-footer Regulatory Track Links */}
//           {/* <div className="flex flex-wrap gap-6 text-xs text-white/50 font-bold justify-center">
//             <button onClick={() => navigateToLegal('grievance-redressal')} className="hover:text-white transition-colors bg-transparent border-none p-0 outline-none font-bold text-xs cursor-pointer">
//               Grievance Redressal
//             </button>
//             <button onClick={() => navigateToLegal('rbi-ombudsman')} className="hover:text-white transition-colors bg-transparent border-none p-0 outline-none font-bold text-xs cursor-pointer">
//               RBI Ombudsman
//             </button>
//             <button onClick={() => navigateToLegal('irda-help')} className="hover:text-white transition-colors bg-transparent border-none p-0 outline-none font-bold text-xs cursor-pointer">
//               IRDA Help
//             </button>
//           </div> */}
//         </div>

//         {/* Signature Line centered elegantly at the bottom baseline gap */}
//         <div className="w-full text-center pt-4 border-t border-white/5 select-none shrink-0">
//           <p className="text-[10px] sm:text-xs tracking-[0.22em] uppercase font-bold text-white/30 m-0">
//             Design & Developed by{' '}
//             <a 
//               href="https://www.logicmindsbyparii.com/" 
//               target="_blank" 
//               rel="noopener noreferrer" 
//               className="text-white/50 font-black tracking-widest hover:text-white transition-colors duration-300 decoration-none inline-block hover:scale-105 transform"
//             >
//               Logic Minds By Parii
//             </a>
//           </p>
//         </div>

//       </div>
//     </footer>
//   )
// }

'use client'

import React from 'react'

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-[#8B1E1E] text-white pt-20 pb-10 w-full block relative z-20 clear-both border-t border-stone-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Column Grid Layout with Advanced Proportional Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-16 gap-y-12 mb-16 w-full items-start">
          
          {/* Column 1: Brand Info & Social Media Anchors (Takes 4 Columns) */}
          <div className="flex flex-col justify-start text-left lg:col-span-4">
            <div 
              onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              className="flex items-center gap-3 mb-6 bg-white/5 p-3 rounded-2xl border border-white/10 self-start cursor-pointer select-none transition-all hover:bg-white/10"
              title="Scroll to Top"
            >
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white p-1 flex items-center justify-center shrink-0">
                <img src="/logo.jpeg" alt="Kalash Investment" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col justify-center leading-none">
                <span className="font-serif text-xl font-bold text-white tracking-tight">Kalash Investment</span>
                <span className="text-[9px] uppercase font-bold tracking-[0.18em] text-white/60 mt-1.5">mind your money</span>
              </div>
            </div>
            
            <p className="text-white/80 text-sm leading-relaxed mb-6 font-medium max-w-sm">
              Your trusted partner in building lasting wealth through premium insurance solutions and strategic investment planning since 2012.
            </p>
            
            {/* Social Media SVG Icons Group */}
            <div className="flex gap-3">
              {/* Facebook */}
              <a 
                href="https://facebook.com/@kalashinvestments/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/20 text-white transition-all hover:-translate-y-0.5"
                title="Follow us on Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a 
                href="https://instagram.com/@kalashinvestments/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/20 text-white transition-all hover:-translate-y-0.5"
                title="Follow us on Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>

              {/* YouTube */}
              <a 
                href="https://www.youtube.com/@kalashinvestment6952" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/20 text-white transition-all hover:-translate-y-0.5"
                title="Subscribe on YouTube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Products Links (Takes 2 Columns) */}
          <div className="flex flex-col text-left lg:col-span-2">
            <h4 className="font-serif text-lg font-bold text-white mb-6 tracking-wide border-b border-white/10 pb-2 uppercase">Products</h4>
            <ul className="space-y-3.5 p-0 m-0 list-none">
              <li>
                <button onClick={() => scrollToSection('insurance')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
                  Insurance Solutions
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('wealth')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
                  Wealth Management
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('wealth')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
                  Investment Plans
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('wealth')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
                  Mutual Funds
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Support Link Track (Takes 2 Columns) */}
          <div className="flex flex-col text-left lg:col-span-2">
            <h4 className="font-serif text-lg font-bold text-white mb-6 tracking-wide border-b border-white/10 pb-2 uppercase">Support</h4>
            <ul className="space-y-3.5 p-0 m-0 list-none">
              <li>
                <a href="tel:1800KALASH" className="text-white/70 hover:text-white text-sm font-semibold block decoration-none transition-colors">1800-KALASH (25274)</a>
              </li>
              <li>
                <a href="mailto:support@kalash.com" className="text-white/70 hover:text-white text-sm font-semibold block decoration-none transition-colors">support@kalash.com</a>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="text-white/70 hover:text-white text-sm font-semibold border-none bg-transparent cursor-pointer p-0 text-left outline-none transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Map & Address Node (Takes 4 Columns for Expanded Breath) */}
          <div className="flex flex-col w-full text-left lg:col-span-4">
            <h4 className="font-serif text-lg font-bold text-white mb-6 tracking-wide border-b border-white/10 pb-2 uppercase">Our Office</h4>
            
            {/* Interactive map box */}
            <div className="w-full h-36 rounded-xl overflow-hidden relative shadow-md mb-4 bg-black/10 border border-white/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.9831345766256!2d72.79386947934145!3d21.19282893021295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04dd470cb4ae3%3A0x6a1bd5a7a094f9e5!2sKalash%20Investment!5e0!3m2!1sen!2sin!4v1780903628060!5m2!1sen!2sin" 
                className="absolute inset-0 w-full h-full border-0 m-0 p-0 filter invert contrast-125 opacity-85 hover:opacity-100 transition-opacity duration-300"
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location Map"
              ></iframe>
            </div>

            {/* Address parameters */}
            <p className="text-white/90 text-xs sm:text-sm font-semibold tracking-wide leading-relaxed m-0">  
              UG - 16, Ascon Plaza, Nr. Bhulka Bhavan School, Adajan, Surat - 395009
            </p>
          </div>

        </div>

        {/* Separator Boundary */}
        <div className="border-t border-white/10 my-6 w-full block"></div>

        {/* Bottom Baseline Bar */}
        <div className="flex flex-col justify-center items-center gap-4 w-full py-2">
          <p className="text-white/50 text-xs font-semibold tracking-wide text-center m-0">
            © 2026 Kalash Investment. All rights reserved. SEBI Registered Investment Advisor.
          </p>
        </div>

        {/* Brand Assignment Line centered beautifully at the bottom baseline gap */}
        <div className="w-full text-center pt-5 border-t border-white/5 select-none shrink-0 mt-4">
          <p className="text-[10px] sm:text-xs tracking-[0.22em] uppercase font-bold text-white/30 m-0">
            Design & Developed by{' '}
            <a 
              href="https://www.logicmindsbyparii.com/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white/40 font-black tracking-widest hover:text-white transition-colors duration-300 decoration-none inline-block hover:scale-105 transform origin-center"
            >
              Logic Minds By Parii
            </a>
          </p>
        </div>

      </div>
    </footer>
  )
}