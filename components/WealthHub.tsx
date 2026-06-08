// 'use client'

// import React, { useState } from 'react'

// const wealthItems = [
//   {
//     id: 'overview',
//     title: 'Investment Solutions',
//     icon: '💼',
//     description: 'Comprehensive portfolio strategies designed to grow your wealth sustainably over time.'
//   },
//   {
//     id: 'sip',
//     title: 'Systematic Investment Plan',
//     icon: '📊',
//     description: 'Invest small amounts regularly to build substantial wealth with the power of compounding.'
//   },
//   {
//     id: 'mf',
//     title: 'Mutual Fund Portfolios',
//     icon: '🎯',
//     description: 'Professionally managed funds across equity, debt, and hybrid categories for balanced growth.'
//   },
//   {
//     id: 'real-estate',
//     title: 'Real Estate Investments',
//     icon: '🏢',
//     description: 'Secure your future with tangible real estate assets and rental income opportunities.'
//   }
// ]

// const sipBenefits = [
//   'Start with as low as ₹500/month',
//   'Rupee Cost Averaging benefit',
//   'Automatic investments on fixed dates',
//   'Tax-efficient growth through ELSS',
//   'Flexible withdrawal options'
// ]

// export default function WealthHub() {
//   const [activeItem, setActiveItem] = useState('overview')

//   return (
//     <section id="wealth" className="py-20 md:py-32 bg-background">
//       <div className="max-w-6xl mx-auto px-4 md:px-6">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
//             Wealth & Investment Hub
//           </h2>
//           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//             Grow your wealth with expert-guided investment solutions tailored to your goals
//           </p>
//         </div>

//         {/* Grid of items */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
//           {wealthItems.map(item => (
//             <button
//               key={item.id}
//               onClick={() => setActiveItem(item.id)}
//               className={`text-left p-6 rounded-xl border-2 transition-all duration-300 ${
//                 activeItem === item.id
//                   ? 'bg-primary/10 border-primary'
//                   : 'bg-card border-border hover:border-primary/50'
//               }`}
//             >
//               <div className="text-4xl mb-3">{item.icon}</div>
//               <h3 className={`font-bold text-lg mb-2 ${activeItem === item.id ? 'text-primary' : 'text-foreground'}`}>
//                 {item.title}
//               </h3>
//               <p className={`text-sm ${activeItem === item.id ? 'text-primary/80' : 'text-muted-foreground'}`}>
//                 {item.description}
//               </p>
//             </button>
//           ))}
//         </div>

//         {/* Detailed Content */}
//         <div className="bg-gradient-to-br from-card to-card/50 border border-border rounded-2xl p-8 md:p-12">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             {/* Left side - Benefits */}
//             <div>
//               <h3 className="text-3xl font-bold text-primary mb-8">
//                 {wealthItems.find(w => w.id === activeItem)?.title}
//               </h3>
//               <ul className="space-y-4">
//                 {sipBenefits.map((benefit, idx) => (
//                   <li key={idx} className="flex items-start gap-4">
//                     <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center flex-shrink-0 mt-0.5">
//                       <span className="text-lg">✓</span>
//                     </div>
//                     <span className="text-foreground font-medium">{benefit}</span>
//                   </li>
//                 ))}
//               </ul>
//               <button className="mt-8 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 hover:shadow-lg">
//                 Learn More
//               </button>
//             </div>

//             {/* Right side - Chart Visualization */}
//             <div className="bg-white rounded-xl p-8 shadow-lg">
//               <div className="space-y-6">
//                 <div>
//                   <div className="flex justify-between items-center mb-2">
//                     <span className="text-sm font-semibold text-foreground">Projected Growth</span>
//                     <span className="text-lg font-bold text-primary">₹50,00,000</span>
//                   </div>
//                   <div className="w-full h-2 bg-card rounded-full overflow-hidden">
//                     <div className="h-full w-4/5 bg-gradient-to-r from-primary to-accent rounded-full"></div>
//                   </div>
//                 </div>

//                 <div>
//                   <div className="flex justify-between items-center mb-2">
//                     <span className="text-sm font-semibold text-foreground">Current Investment</span>
//                     <span className="text-lg font-bold text-accent">₹20,00,000</span>
//                   </div>
//                   <div className="w-full h-2 bg-card rounded-full overflow-hidden">
//                     <div className="h-full w-2/5 bg-gradient-to-r from-accent to-secondary rounded-full"></div>
//                   </div>
//                 </div>

//                 {/* Simple bar chart */}
//                 <div className="mt-8 pt-6 border-t border-border">
//                   <p className="text-sm font-semibold text-foreground mb-4">10-Year Performance</p>
//                   <div className="space-y-2">
//                     {[30, 45, 65, 75, 85].map((height, idx) => (
//                       <div key={idx} className="flex items-end justify-between">
//                         <span className="text-xs text-muted-foreground">Year {idx + 1}</span>
//                         <div className="flex-1 h-8 bg-primary/20 rounded mx-2" style={{ height: `${height}%` }}></div>
//                         <span className="text-xs font-semibold text-primary">{20 + idx * 5}%</span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }


'use client'

import React, { useState } from 'react'

const wealthData = {
  overview: {
    title: 'Investment Solutions',
    benefits: [
      'Customized asset allocation based on risk tracking',
      'Diversified portfolios across high-growth sectors',
      'Tax-efficient rebalancing mechanisms',
      'Institutional-grade wealth management oversight',
      'Periodic performance evaluation reviews'
    ],
    projected: 7500000,
    current: 3000000,
    perf: [35, 50, 60, 75, 90]
  },
  sip: {
    title: 'Systematic Investment Plan',
    benefits: [
      'Start with as low as ₹500/month',
      'Rupee Cost Averaging automated advantage',
      'Compounding returns on fixed deposit dates',
      'Tax-efficient wealth growth under Section 80C',
      'Flexible top-ups and simple exit clauses'
    ],
    projected: 5000000,
    current: 2000000,
    perf: [20, 35, 55, 70, 85]
  },
  mf: {
    title: 'Mutual Fund Portfolios',
    benefits: [
      'Curated large-cap, mid-cap, and small-cap mixes',
      'ELSS tax savers to maximize deductions',
      'Balanced hybrid models for low-risk scenarios',
      'Professional management by certified asset experts',
      'High liquidity with fast redemption settlement wrappers'
    ],
    projected: 6000000,
    current: 2500000,
    perf: [25, 40, 60, 75, 88]
  },
  'real-estate': {
    title: 'Real Estate Investments',
    benefits: [
      'Tangible real estate property diversification',
      'Consistent monthly rental income stream pipelines',
      'Long-term capital value appreciation records',
      'Strategic structural real-estate tax advantages',
      'Inflation-hedged reliable physical asset security'
    ],
    projected: 9500000,
    current: 4500000,
    perf: [15, 30, 48, 65, 80]
  }
}

const wealthItems = [
  { id: 'overview', title: 'Investment Solutions', icon: '💼', description: 'Comprehensive portfolio strategies designed to grow your wealth sustainably over time.' },
  { id: 'sip', title: 'Systematic Investment Plan', icon: '📊', description: 'Invest small amounts regularly to build substantial wealth with the power of compounding.' },
  { id: 'mf', title: 'Mutual Fund Portfolios', icon: '🎯', description: 'Professionally managed funds across equity, debt, and hybrid categories for balanced growth.' },
  { id: 'real-estate', title: 'Real Estate Investments', icon: '🏢', description: 'Secure your future with tangible real estate assets and rental income opportunities.' }
]

export default function WealthHub() {
  const [activeItem, setActiveItem] = useState<keyof typeof wealthData>('overview')
  const currentContent = wealthData[activeItem]

  const scrollToContact = () => {
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="wealth" className="py-20 md:py-32 bg-background w-full block clear-both">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            Wealth & Investment Hub
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Grow your wealth with expert-guided investment solutions tailored to your goals
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {wealthItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveItem(item.id as keyof typeof wealthData)}
              className={`text-left p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer outline-none ${
                activeItem === item.id
                  ? 'bg-primary/10 border-primary shadow-sm'
                  : 'bg-card border-border hover:border-primary/50'
              }`}
            >
              <div className="text-4xl mb-3 select-none">{item.icon}</div>
              <h3 className={`font-bold text-lg mb-2 ${activeItem === item.id ? 'text-primary' : 'text-foreground'}`}>
                {item.title}
              </h3>
              <p className={`text-sm ${activeItem === item.id ? 'text-primary/80' : 'text-muted-foreground'}`}>
                {item.description}
              </p>
            </button>
          ))}
        </div>

        {/* Dynamic Detail Panel Display Box */}
        <div className="bg-gradient-to-br from-card to-card/50 border border-border rounded-2xl p-8 md:p-12 w-full block">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Column: Dynamic Checklist Benefits array loops */}
            <div className="flex flex-col justify-center">
              <h3 className="text-3xl font-bold text-primary mb-8 leading-tight">
                {currentContent.title}
              </h3>
              <ul className="space-y-4">
                {currentContent.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center flex-shrink-0 mt-0.5 select-none font-bold text-xs">
                      ✓
                    </div>
                    <span className="text-foreground font-medium text-sm sm:text-base">{benefit}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={scrollToContact}
                className="mt-8 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 hover:shadow-lg border-none outline-none cursor-pointer self-start uppercase tracking-wider text-xs"
              >
                Learn More
              </button>
            </div>

            {/* Right Column: Dynamic Data Charts visualization changes updates */}
            <div className="bg-white rounded-xl p-8 shadow-lg w-full box-border">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-foreground">Projected Growth</span>
                    <span className="text-lg font-bold text-primary">₹{currentContent.projected.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="w-full h-2 bg-card rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500" style={{ width: '80%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-foreground">Current Investment</span>
                    <span className="text-lg font-bold text-accent">₹{currentContent.current.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="w-full h-2 bg-card rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-accent to-secondary rounded-full transition-all duration-500" style={{ width: '40%' }}></div>
                  </div>
                </div>

                {/* Performance Graphic Layout Tracking */}
                <div className="mt-8 pt-6 border-t border-border w-full block">
                  <p className="text-sm font-semibold text-foreground mb-4">5-Year Strategy Performance Projection</p>
                  <div className="space-y-3">
                    {currentContent.perf.map((height, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground w-12 shrink-0">Year {idx + 1}</span>
                        <div className="flex-1 h-6 bg-stone-100 rounded mx-3 overflow-hidden relative">
                          <div className="h-full bg-primary/20 rounded transition-all duration-500" style={{ width: `${height}%` }}></div>
                        </div>
                        <span className="text-xs font-semibold text-primary w-8 text-right shrink-0">{20 + idx * 6}%</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}