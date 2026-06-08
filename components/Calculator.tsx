// 'use client'

// import React, { useState, useMemo } from 'react'

// export default function Calculator() {
//   const [principal, setPrincipal] = useState(50000)
//   const [monthlyInvestment, setMonthlyInvestment] = useState(10000)
//   const [years, setYears] = useState(10)
//   const [rate, setRate] = useState(12)

//   const calculations = useMemo(() => {
//     // Simple compound interest calculation
//     const monthlyRate = rate / 100 / 12
//     const months = years * 12

//     // Future value of initial principal
//     const principalFV = principal * Math.pow(1 + monthlyRate, months)

//     // Future value of annuity (monthly investments)
//     const monthlyFV = monthlyInvestment * (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate

//     const totalFutureValue = principalFV + monthlyFV
//     const totalInvestment = principal + monthlyInvestment * months
//     const gains = totalFutureValue - totalInvestment

//     return {
//       totalInvestment: Math.round(totalInvestment),
//       totalGains: Math.round(gains),
//       totalValue: Math.round(totalFutureValue),
//       monthlyInvestmentGains: Math.round(monthlyFV - monthlyInvestment * months)
//     }
//   }, [principal, monthlyInvestment, years, rate])

//   return (
//     <section id="calculator" className="py-20 md:py-32 bg-gradient-to-b from-card/50 to-background">
//       <div className="max-w-4xl mx-auto px-4 md:px-6">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
//             Wealth Calculator
//           </h2>
//           <p className="text-lg text-muted-foreground">
//             See how your investments can grow with our interactive calculator
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//           {/* Inputs */}
//           <div className="space-y-8">
//             {/* Principal */}
//             <div>
//               <div className="flex justify-between items-center mb-3">
//                 <label className="font-semibold text-foreground">Initial Investment</label>
//                 <span className="text-2xl font-bold text-primary">₹{principal.toLocaleString('en-IN')}</span>
//               </div>
//               <input
//                 type="range"
//                 min="10000"
//                 max="1000000"
//                 step="10000"
//                 value={principal}
//                 onChange={(e) => setPrincipal(Number(e.target.value))}
//                 className="w-full h-3 bg-card rounded-lg appearance-none cursor-pointer accent-primary"
//               />
//               <div className="flex justify-between text-xs text-muted-foreground mt-2">
//                 <span>₹10K</span>
//                 <span>₹10L</span>
//               </div>
//             </div>

//             {/* Monthly Investment */}
//             <div>
//               <div className="flex justify-between items-center mb-3">
//                 <label className="font-semibold text-foreground">Monthly Investment</label>
//                 <span className="text-2xl font-bold text-primary">₹{monthlyInvestment.toLocaleString('en-IN')}</span>
//               </div>
//               <input
//                 type="range"
//                 min="1000"
//                 max="100000"
//                 step="1000"
//                 value={monthlyInvestment}
//                 onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
//                 className="w-full h-3 bg-card rounded-lg appearance-none cursor-pointer accent-primary"
//               />
//               <div className="flex justify-between text-xs text-muted-foreground mt-2">
//                 <span>₹1K</span>
//                 <span>₹1L</span>
//               </div>
//             </div>

//             {/* Time Period */}
//             <div>
//               <div className="flex justify-between items-center mb-3">
//                 <label className="font-semibold text-foreground">Investment Period</label>
//                 <span className="text-2xl font-bold text-primary">{years} Years</span>
//               </div>
//               <input
//                 type="range"
//                 min="1"
//                 max="40"
//                 step="1"
//                 value={years}
//                 onChange={(e) => setYears(Number(e.target.value))}
//                 className="w-full h-3 bg-card rounded-lg appearance-none cursor-pointer accent-primary"
//               />
//               <div className="flex justify-between text-xs text-muted-foreground mt-2">
//                 <span>1 Year</span>
//                 <span>40 Years</span>
//               </div>
//             </div>

//             {/* Interest Rate */}
//             <div>
//               <div className="flex justify-between items-center mb-3">
//                 <label className="font-semibold text-foreground">Expected Annual Return</label>
//                 <span className="text-2xl font-bold text-primary">{rate}%</span>
//               </div>
//               <input
//                 type="range"
//                 min="5"
//                 max="20"
//                 step="0.5"
//                 value={rate}
//                 onChange={(e) => setRate(Number(e.target.value))}
//                 className="w-full h-3 bg-card rounded-lg appearance-none cursor-pointer accent-primary"
//               />
//               <div className="flex justify-between text-xs text-muted-foreground mt-2">
//                 <span>5%</span>
//                 <span>20%</span>
//               </div>
//             </div>
//           </div>

//           {/* Results */}
//           <div className="bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 rounded-2xl p-8">
//             <h3 className="text-2xl font-bold text-primary mb-8">Your Projection</h3>

//             <div className="space-y-6">
//               {/* Total Value */}
//               <div className="bg-white rounded-xl p-6 shadow-lg">
//                 <p className="text-sm font-medium text-muted-foreground mb-1">Total Value</p>
//                 <p className="text-4xl font-bold text-primary">
//                   ₹{calculations.totalValue.toLocaleString('en-IN')}
//                 </p>
//               </div>

//               {/* Investment vs Gains */}
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="bg-white rounded-xl p-6 shadow-lg">
//                   <p className="text-xs font-medium text-muted-foreground mb-1">Total Invested</p>
//                   <p className="text-2xl font-bold text-accent">
//                     ₹{calculations.totalInvestment.toLocaleString('en-IN')}
//                   </p>
//                 </div>
//                 <div className="bg-white rounded-xl p-6 shadow-lg">
//                   <p className="text-xs font-medium text-muted-foreground mb-1">Gains</p>
//                   <p className="text-2xl font-bold text-green-600">
//                     ₹{calculations.totalGains.toLocaleString('en-IN')}
//                   </p>
//                 </div>
//               </div>

//               {/* Progress Bar */}
//               <div className="bg-white rounded-xl p-6">
//                 <div className="flex justify-between items-center mb-3">
//                   <span className="text-xs font-semibold text-foreground">Investment Breakdown</span>
//                   <span className="text-xs text-muted-foreground">
//                     {((calculations.totalGains / calculations.totalValue) * 100).toFixed(1)}% Gains
//                   </span>
//                 </div>
//                 <div className="flex h-4 rounded-full overflow-hidden bg-card">
//                   <div
//                     className="bg-accent"
//                     style={{
//                       width: `${(calculations.totalInvestment / calculations.totalValue) * 100}%`
//                     }}
//                   ></div>
//                   <div
//                     className="bg-primary"
//                     style={{
//                       width: `${(calculations.totalGains / calculations.totalValue) * 100}%`
//                     }}
//                   ></div>
//                 </div>
//                 <div className="flex justify-between mt-3 text-xs">
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 rounded-full bg-accent"></div>
//                     <span className="text-muted-foreground">Principal</span>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <div className="w-3 h-3 rounded-full bg-primary"></div>
//                     <span className="text-muted-foreground">Gains</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <button className="w-full mt-8 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 hover:shadow-lg">
//               Start Investing Now
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }


'use client'

import React, { useState, useMemo } from 'react'

export default function Calculator() {
  const [principal, setPrincipal] = useState(50000)
  const [monthlyInvestment, setMonthlyInvestment] = useState(10000)
  const [years, setYears] = useState(10)
  const [rate, setRate] = useState(12)

  const calculations = useMemo(() => {
    const monthlyRate = rate / 100 / 12
    const months = years * 12

    // Future value of initial principal
    const principalFV = principal * Math.pow(1 + monthlyRate, months)

    // Future value of annuity (monthly investments)
    const monthlyFV = monthlyInvestment * (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate

    const totalFutureValue = principalFV + monthlyFV
    const totalInvestment = principal + monthlyInvestment * months
    const gains = totalFutureValue - totalInvestment

    return {
      totalInvestment: Math.round(totalInvestment),
      totalGains: Math.round(gains),
      totalValue: Math.round(totalFutureValue),
      monthlyInvestmentGains: Math.round(monthlyFV - monthlyInvestment * months)
    }
  }, [principal, monthlyInvestment, years, rate])

  const fmt = (n: number) => 
    new Intl.NumberFormat('en-IN', { 
      style: 'currency', 
      currency: 'INR', 
      maximumFractionDigits: 0 
    }).format(n)

  // Safe layout bounding calculation for the progress bar tracking track
  const investedPct = useMemo(() => {
    if (!calculations.totalValue) return 0
    return Math.max(5, Math.min(95, (calculations.totalInvestment / calculations.totalValue) * 100))
  }, [calculations])

  // Drives screen layout window directly to the email contact form section bounds
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      const offset = 85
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
    /* py-28 handles luxurious section separation. 'clear-both block w-full' eliminates collision lines */
    <section id="calculator" className="py-28 bg-[#F7F4EB]/30 border-b border-stone-200/30 relative z-10 w-full block clear-both">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        
        {/* Isolated Form Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <p className="text-xs font-bold text-emerald uppercase tracking-[0.25em] mb-3">Financial Tools</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-crimson mb-4 leading-tight">
            Wealth Calculator
          </h2>
          <div className="w-16 h-1 bg-crimson rounded-full mb-5"></div>
          <p className="text-sm sm:text-base text-text-secondary max-w-2xl mx-auto font-medium leading-relaxed">
            See how your investments can grow over time with the power of compound interest.
          </p>
        </div>

        {/* Master Row Grid Layout Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch w-full box-border">
          
          {/* Controls Input Box Sliders Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-100 shadow-xl shadow-stone-200/20 flex flex-col justify-center gap-8 w-full box-border">
            
            {/* Control 1: Principal Initial Investment */}
            <div className="block w-full">
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs font-bold text-text-primary uppercase tracking-wider">Initial Investment</label>
                <span className="font-serif text-xl sm:text-2xl font-bold text-crimson leading-none">{fmt(principal)}</span>
              </div>
              <input
                type="range"
                min="10000"
                max="1000000"
                step="10000"
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer outline-none bg-stone-100"
              />
              <div className="flex justify-between text-[11px] font-bold tracking-wide text-text-muted mt-2">
                <span>Ref: ₹10K</span>
                <span>Ref: ₹10L</span>
              </div>
            </div>

            {/* Control 2: Monthly Recurring Capital */}
            <div className="block w-full">
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs font-bold text-text-primary uppercase tracking-wider">Monthly Investment</label>
                <span className="font-serif text-xl sm:text-2xl font-bold text-crimson leading-none">{fmt(monthlyInvestment)}</span>
              </div>
              <input
                type="range"
                min="1000"
                max="100000"
                step="1000"
                value={monthlyInvestment}
                onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer outline-none bg-stone-100"
              />
              <div className="flex justify-between text-[11px] font-bold tracking-wide text-text-muted mt-2">
                <span>Ref: ₹1K</span>
                <span>Ref: ₹1L</span>
              </div>
            </div>

            {/* Control 3: Time Period Iterations */}
            <div className="block w-full">
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs font-bold text-text-primary uppercase tracking-wider">Investment Period</label>
                <span className="font-serif text-xl sm:text-2xl font-bold text-crimson leading-none">{years} Years</span>
              </div>
              <input
                type="range"
                min="1"
                max="40"
                step="1"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer outline-none bg-stone-100"
              />
              <div className="flex justify-between text-[11px] font-bold tracking-wide text-text-muted mt-2">
                <span>Ref: 1 Year</span>
                <span>Ref: 40 Years</span>
              </div>
            </div>

            {/* Control 4: Annual Return Yield Percentage */}
            <div className="block w-full">
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs font-bold text-text-primary uppercase tracking-wider">Expected Annual Return</label>
                <span className="font-serif text-xl sm:text-2xl font-bold text-crimson leading-none">{rate}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="20"
                step="0.5"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer outline-none bg-stone-100"
              />
              <div className="flex justify-between text-[11px] font-bold tracking-wide text-text-muted mt-2">
                <span>Ref: 5%</span>
                <span>Ref: 20%</span>
              </div>
            </div>

          </div>

          {/* Result Output Visualization Display Card: Fully Protected Boundaries */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-100 shadow-xl shadow-stone-200/20 flex flex-col justify-between relative overflow-hidden w-full box-border min-h-[440px]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
            
            <h3 className="text-xl font-serif font-bold text-text-primary mb-6 relative z-10 text-left">Your Projection</h3>

            <div className="space-y-5 relative z-10 w-full block">
              
              {/* Massive Value Frame */}
              <div className="bg-stone-50 rounded-2xl p-5 border border-stone-100/60 text-left">
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1 leading-none">Total Value</p>
                <p className="text-3xl sm:text-4xl font-serif font-bold text-crimson leading-none">
                  {fmt(calculations.totalValue)}
                </p>
              </div>

              {/* Principle vs Growth Matrix Split */}
              <div className="grid grid-cols-2 gap-4 w-full block">
                <div className="bg-stone-50 rounded-2xl p-4 border border-stone-100/60 text-left">
                  <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1 leading-none">Total Invested</p>
                  <p className="text-lg sm:text-xl font-serif font-bold text-text-primary leading-none">
                    {fmt(calculations.totalInvestment)}
                  </p>
                </div>
                <div className="bg-emerald/5 rounded-2xl p-4 border border-emerald/10 text-left">
                  <p className="text-[10px] font-bold text-emerald uppercase tracking-wider mb-1 leading-none">Wealth Gains</p>
                  <p className="text-lg sm:text-xl font-serif font-bold text-emerald leading-none">
                    {fmt(calculations.totalGains)}
                  </p>
                </div>
              </div>

              {/* Progress Track Layer */}
              <div className="bg-stone-50 rounded-2xl p-5 border border-stone-100/60 w-full block">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-[11px] font-bold text-text-primary uppercase tracking-wide">Investment Breakdown</span>
                  <span className="text-xs font-bold text-emerald">
                    {calculations.totalValue > 0 ? ((calculations.totalGains / calculations.totalValue) * 100).toFixed(1) : 0}% Gains
                  </span>
                </div>
                
                <div className="flex h-3.5 rounded-full overflow-hidden bg-stone-200 shadow-inner w-full">
                  <div
                    className="bg-emerald transition-all duration-500 shadow-sm"
                    style={{ width: `${investedPct}%` }}
                  ></div>
                  <div
                    className="bg-crimson transition-all duration-500 shadow-sm"
                    style={{ width: `${100 - investedPct}%` }}
                  ></div>
                </div>
                
                <div className="flex justify-between mt-3 text-[10px] font-bold uppercase tracking-wider select-none">
                  <div className="flex items-center gap-1.5 text-emerald">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald"></div>
                    <span>Principal Capital</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-crimson">
                    <span>Compounded Gains</span>
                    <div className="w-2.5 h-2.5 rounded-full bg-crimson"></div>
                  </div>
                </div>
              </div>

            </div>

            {/* Form action anchor trigger link */}
            <div className="w-full shrink-0 pt-4 relative z-10">
              <button 
                onClick={scrollToContact}
                className="w-full px-6 py-3.5 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-primary/90 hover:shadow-xl transition-all duration-200 border-none outline-none cursor-pointer"
              >
                Start Investing Now
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}