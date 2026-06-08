// 'use client'

// import React, { useState } from 'react'

// const insuranceData = [
//   {
//     id: 'life',
//     title: 'Life Insurance',
//     icon: '❤️',
//     plans: [
//       { name: 'Term Insurance', desc: 'Affordable protection for 10-40 years', price: '₹299/mo' },
//       { name: 'Whole Life', desc: 'Lifelong coverage with cash value', price: '₹1,999/mo' },
//       { name: 'Endowment', desc: 'Protection with maturity benefits', price: '₹2,499/mo' }
//     ],
//     benefits: ['No medical exam up to ₹50L', 'Fast claim settlement', 'Tax benefits under 80C']
//   },
//   {
//     id: 'health',
//     title: 'Health Insurance',
//     icon: '🏥',
//     plans: [
//       { name: 'Individual Health', desc: 'Coverage for yourself', price: '₹399/mo' },
//       { name: 'Family Plan', desc: 'Protect your entire family', price: '₹899/mo' },
//       { name: 'Senior Citizens', desc: 'Specialized for 60+ years', price: '₹1,299/mo' }
//     ],
//     benefits: ['Cashless hospitalization', 'Room rent cover up to ₹5L', 'Pre & post hospitalization']
//   },
//   {
//     id: 'motor',
//     title: 'Motor Insurance',
//     icon: '🚗',
//     plans: [
//       { name: 'Third Party', desc: 'Mandatory legal requirement', price: '₹699/year' },
//       { name: 'Comprehensive', desc: 'Full protection for your vehicle', price: '₹1,999/year' },
//       { name: 'Two-Wheeler', desc: 'Bikes & scooters coverage', price: '₹499/year' }
//     ],
//     benefits: ['24/7 roadside assistance', 'Cashless repair network', 'Free IDV enhancement']
//   }
// ]

// export default function InsuranceServices() {
//   const [activeTab, setActiveTab] = useState('life')
//   const activeData = insuranceData.find(d => d.id === activeTab)

//   return (
//     <section id="insurance" className="py-20 md:py-32 bg-gradient-to-b from-background to-card/50">
//       <div className="max-w-6xl mx-auto px-4 md:px-6">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
//             Insurance Solutions
//           </h2>
//           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//             Comprehensive protection for life, health, and vehicles tailored to your needs
//           </p>
//         </div>

//         {/* Tabs */}
//         <div className="flex flex-wrap justify-center gap-4 mb-12">
//           {insuranceData.map(item => (
//             <button
//               key={item.id}
//               onClick={() => setActiveTab(item.id)}
//               className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${activeTab === item.id
//                   ? 'bg-primary text-primary-foreground shadow-lg scale-105'
//                   : 'bg-card text-foreground border border-border hover:border-primary'
//                 }`}
//             >
//               <span className="text-2xl">{item.icon}</span>
//               {item.title}
//             </button>
//           ))}
//         </div>

//         {/* Content */}
//         {activeData && (
//           <div className="space-y-12">
//             {/* Plans Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//               {activeData.plans.map((plan, idx) => (
//                 <div
//                   key={idx}
//                   className="bg-card border border-border rounded-xl p-8 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer group"
//                 >
//                   <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-primary/80">
//                     {plan.name}
//                   </h3>
//                   <p className="text-muted-foreground text-sm mb-6">{plan.desc}</p>
//                   <div className="text-3xl font-bold text-accent mb-6">{plan.price}</div>
//                   <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200">
//                     View Details
//                   </button>
//                 </div>
//               ))}
//             </div>

//             {/* Benefits */}
//             <div className="bg-accent/5 border border-accent/20 rounded-xl p-8 md:p-12">
//               <h3 className="text-2xl font-bold text-primary mb-6">Key Benefits</h3>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 {activeData.benefits.map((benefit, idx) => (
//                   <div key={idx} className="flex items-start gap-4">
//                     <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 mt-1">
//                       <span className="text-lg">✓</span>
//                     </div>
//                     <p className="text-foreground font-medium">{benefit}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </section>
//   )
// }


'use client'

import React, { useState } from 'react'

const insuranceData = [
  {
    id: 'life',
    title: 'Life Insurance',
    icon: '❤️',
    plans: [
      { name: 'Term Insurance', desc: 'Affordable protection for 10-40 years', price: '₹299/mo' },
      { name: 'Whole Life', desc: 'Lifelong coverage with cash value', price: '₹1,999/mo' },
      { name: 'Endowment', desc: 'Protection with maturity benefits', price: '₹2,499/mo' }
    ],
    benefits: ['No medical exam up to ₹50L', 'Fast claim settlement', 'Tax benefits under 80C']
  },
  {
    id: 'health',
    title: 'Health Insurance',
    icon: '🏥',
    plans: [
      { name: 'Individual Health', desc: 'Coverage for yourself', price: '₹399/mo' },
      { name: 'Family Plan', desc: 'Protect your entire family', price: '₹899/mo' },
      { name: 'Senior Citizens', desc: 'Specialized for 60+ years', price: '₹1,299/mo' }
    ],
    benefits: ['Cashless hospitalization', 'Room rent cover up to ₹5L', 'Pre & post hospitalization']
  },
  {
    id: 'motor',
    title: 'Motor Insurance',
    icon: '🚗',
    plans: [
      { name: 'Third Party', desc: 'Mandatory legal requirement', price: '₹699/year' },
      { name: 'Comprehensive', desc: 'Full protection for your vehicle', price: '₹1,999/year' },
      { name: 'Two-Wheeler', desc: 'Bikes & scooters coverage', price: '₹499/year' }
    ],
    benefits: ['24/7 roadside assistance', 'Cashless repair network', 'Free IDV enhancement']
  }
]

export default function InsuranceServices() {
  const [activeTab, setActiveTab] = useState('life')
  const activeData = insuranceData.find(d => d.id === activeTab)

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="insurance" className="py-20 md:py-32 bg-gradient-to-b from-background to-card/50">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            Insurance Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive protection for life, health, and vehicles tailored to your needs
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {insuranceData.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 cursor-pointer ${
                activeTab === item.id
                  ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                  : 'bg-card text-foreground border border-border hover:border-primary'
              }`}
            >
              <span className="text-2xl select-none">{item.icon}</span>
              {item.title}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeData && (
          <div className="space-y-12">
            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {activeData.plans.map((plan, idx) => (
                <div
                  key={idx}
                  className="bg-card border border-border rounded-xl p-8 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer group"
                >
                  <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-primary/80">
                    {plan.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6">{plan.desc}</p>
                  <div className="text-3xl font-bold text-accent mb-6">{plan.price}</div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); scrollToContact(); }}
                    className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 cursor-pointer border-none"
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>

            {/* Benefits */}
            <div className="bg-accent/5 border border-accent/20 rounded-xl p-8 md:p-12">
              <h3 className="text-2xl font-bold text-primary mb-6">Key Benefits</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {activeData.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-lg leading-none">✓</span>
                    </div>
                    <p className="text-foreground font-medium">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}