// 'use client'

// import React, { useState } from 'react'

// interface LeadCaptureProps {
//   onSubmit: (data: any) => void
// }

// export default function LeadCapture({ onSubmit }: LeadCaptureProps) {
//   const [step, setStep] = useState(1)
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     goal: '',
//     investmentAmount: '',
//     message: ''
//   })
//   const [submitted, setSubmitted] = useState(false)

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value } = e.target
//     setFormData(prev => ({ ...prev, [name]: value }))
//   }

//   const handleNext = () => {
//     if (step < 3) {
//       setStep(step + 1)
//     }
//   }

//   const handlePrev = () => {
//     if (step > 1) {
//       setStep(step - 1)
//     }
//   }

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     onSubmit(formData)
//     setSubmitted(true)
//     setTimeout(() => {
//       setStep(1)
//       setFormData({
//         name: '',
//         email: '',
//         phone: '',
//         goal: '',
//         investmentAmount: '',
//         message: ''
//       })
//       setSubmitted(false)
//     }, 3000)
//   }

//   if (submitted) {
//     return (
//       <section id="contact" className="py-20 md:py-32 bg-background">
//         <div className="max-w-4xl mx-auto px-4 md:px-6">
//           <div className="text-center space-y-6">
//             <div className="text-6xl animate-bounce">✓</div>
//             <h2 className="text-4xl font-serif font-bold text-primary">Thank You!</h2>
//             <p className="text-xl text-muted-foreground">
//               Your information has been received. Our team will contact you shortly to discuss your financial goals.
//             </p>
//           </div>
//         </div>
//       </section>
//     )
//   }

//   return (
//     <section id="contact" className="py-20 md:py-32 bg-gradient-to-b from-card/50 to-background">
//       <div className="max-w-2xl mx-auto px-4 md:px-6">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
//             Start Your Journey Today
//           </h2>
//           <p className="text-lg text-muted-foreground">
//             Tell us about your financial goals and let us help you achieve them
//           </p>
//         </div>

//         {/* Progress Bar */}
//         <div className="mb-8">
//           <div className="flex justify-between mb-2">
//             {[1, 2, 3].map(num => (
//               <div
//                 key={num}
//                 className={`flex-1 h-2 rounded-full mx-1 transition-all duration-300 ${
//                   num <= step ? 'bg-primary' : 'bg-border'
//                 }`}
//               ></div>
//             ))}
//           </div>
//           <p className="text-sm text-muted-foreground text-center">Step {step} of 3</p>
//         </div>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-8 md:p-12">
//           {/* Step 1: Personal Info */}
//           {step === 1 && (
//             <div className="space-y-6 animate-fadeIn">
//               <h3 className="text-2xl font-bold text-primary mb-8">Personal Information</h3>

//               <div>
//                 <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="Enter your full name"
//                   required
//                   className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-foreground mb-2">Email Address</label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="your@email.com"
//                   required
//                   className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-foreground mb-2">Phone Number</label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="+91 98765 43210"
//                   required
//                   className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background"
//                 />
//               </div>
//             </div>
//           )}

//           {/* Step 2: Financial Goals */}
//           {step === 2 && (
//             <div className="space-y-6 animate-fadeIn">
//               <h3 className="text-2xl font-bold text-primary mb-8">Financial Goals</h3>

//               <div>
//                 <label className="block text-sm font-semibold text-foreground mb-2">What are your financial goals?</label>
//                 <select
//                   name="goal"
//                   value={formData.goal}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background"
//                 >
//                   <option value="">Select a goal</option>
//                   <option value="wealth-creation">Wealth Creation</option>
//                   <option value="retirement-planning">Retirement Planning</option>
//                   <option value="insurance-protection">Insurance Protection</option>
//                   <option value="education-fund">Education Fund</option>
//                   <option value="other">Other</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-foreground mb-2">Investment Amount</label>
//                 <select
//                   name="investmentAmount"
//                   value={formData.investmentAmount}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background"
//                 >
//                   <option value="">Select amount range</option>
//                   <option value="10k-50k">₹10K - ₹50K</option>
//                   <option value="50k-1l">₹50K - ₹1L</option>
//                   <option value="1l-5l">₹1L - ₹5L</option>
//                   <option value="5l-10l">₹5L - ₹10L</option>
//                   <option value="10l+">₹10L+</option>
//                 </select>
//               </div>
//             </div>
//           )}

//           {/* Step 3: Additional Info */}
//           {step === 3 && (
//             <div className="space-y-6 animate-fadeIn">
//               <h3 className="text-2xl font-bold text-primary mb-8">Additional Information</h3>

//               <div>
//                 <label className="block text-sm font-semibold text-foreground mb-2">Message (Optional)</label>
//                 <textarea
//                   name="message"
//                   value={formData.message}
//                   onChange={handleChange}
//                   placeholder="Tell us about your specific needs or questions..."
//                   rows={5}
//                   className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background"
//                 ></textarea>
//               </div>

//               <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
//                 <p className="text-sm text-foreground">
//                   ✓ We respect your privacy and will only use your information to provide our services
//                 </p>
//               </div>
//             </div>
//           )}

//           {/* Navigation Buttons */}
//           <div className="flex justify-between gap-4 mt-8">
//             <button
//               type="button"
//               onClick={handlePrev}
//               className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
//                 step === 1
//                   ? 'opacity-50 cursor-not-allowed bg-border text-foreground'
//                   : 'bg-border text-foreground hover:bg-border/80'
//               }`}
//               disabled={step === 1}
//             >
//               Previous
//             </button>

//             {step < 3 ? (
//               <button
//                 type="button"
//                 onClick={handleNext}
//                 className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 hover:shadow-lg"
//               >
//                 Next
//               </button>
//             ) : (
//               <button
//                 type="submit"
//                 className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-200 hover:shadow-lg"
//               >
//                 Submit
//               </button>
//             )}
//           </div>
//         </form>

//         {/* Trust Badges */}
//         <div className="grid grid-cols-3 gap-4 mt-12 text-center">
//           <div>
//             <div className="text-3xl mb-2">🛡️</div>
//             <p className="text-sm text-muted-foreground">SEBI Registered</p>
//           </div>
//           <div>
//             <div className="text-3xl mb-2">✅</div>
//             <p className="text-sm text-muted-foreground">ISO Certified</p>
//           </div>
//           <div>
//             <div className="text-3xl mb-2">🏆</div>
//             <p className="text-sm text-muted-foreground">Award Winning</p>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }


'use client'

import React, { useState } from 'react'

interface LeadCaptureProps {
  onSubmit: (data: any) => void
}

export default function LeadCapture({ onSubmit }: LeadCaptureProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    goal: '',
    investmentAmount: '',
    message: ''
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Dynamically clear out errors as the user types
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev }
        delete copy[name]
        return copy
      })
    }
  }

  // Pure data verification logic per multi-step container layout
  const validateStep = (currentStep: number) => {
    const newErrors: { [key: string]: string } = {}

    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = 'Full name is required.'
      if (!formData.email.trim()) {
        newErrors.email = 'Email address is required.'
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Please provide a valid email address.'
      }
      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required.'
      } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone.replace(/\s+/g, ''))) {
        newErrors.phone = 'Please provide a valid contact number.'
      }
    }

    if (currentStep === 2) {
      if (!formData.goal) newErrors.goal = 'Please select a financial milestone goal.'
      if (!formData.investmentAmount) newErrors.investmentAmount = 'Please select an estimated investment range.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    // Only transition up the tree if the step validation passes cleanly
    if (validateStep(step)) {
      if (step < 3) {
        setStep(step + 1)
      }
    }
  }

  const handlePrev = () => {
    if (step > 1) {
      setErrors({}) // Clear out existing messages
      setStep(step - 1)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateStep(3)) {
      onSubmit(formData)
      setSubmitted(true)
      setTimeout(() => {
        setStep(1)
        setFormData({
          name: '',
          email: '',
          phone: '',
          goal: '',
          investmentAmount: '',
          message: ''
        })
        setSubmitted(false)
      }, 3000)
    }
  }

  if (submitted) {
    return (
      <section id="contact" className="py-20 md:py-32 bg-background w-full block clear-both relative">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="text-center space-y-6">
            <div className="text-6xl animate-bounce text-green-500">✓</div>
            <h2 className="text-4xl font-serif font-bold text-primary">Thank You!</h2>
            <p className="text-xl text-muted-foreground">
              Your information has been received. Our team will contact you shortly to discuss your financial goals.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="contact" className="py-28 bg-[#F7F4EB]/50 border-t border-stone-200/40 relative z-10 w-full block clear-both">
      <div className="max-w-2xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            Start Your Journey Today
          </h2>
          <p className="text-lg text-muted-foreground">
            Tell us about your financial goals and let us help you achieve them
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-10">
          <div className="flex justify-between mb-3">
            {[1, 2, 3].map(num => (
              <div
                key={num}
                className={`flex-1 h-2 rounded-full mx-1 transition-all duration-300 ${
                  num <= step ? 'bg-primary' : 'bg-stone-200'
                }`}
              ></div>
            ))}
          </div>
          <p className="text-xs tracking-widest font-bold uppercase text-muted-foreground text-center">Step {step} of 3</p>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="bg-white border border-stone-100 shadow-2xl shadow-stone-200/40 rounded-3xl p-8 md:p-12 box-border">
          {/* Step 1: Personal Info */}
          {step === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-2xl font-serif font-bold text-primary mb-6">Personal Information</h3>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-sm font-medium ${
                    errors.name ? 'border-red-500 ring-1 ring-red-500' : 'border-stone-200'
                  }`}
                />
                {errors.name && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-sm font-medium ${
                    errors.email ? 'border-red-500 ring-1 ring-red-500' : 'border-stone-200'
                  }`}
                />
                {errors.email && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-sm font-medium ${
                    errors.phone ? 'border-red-500 ring-1 ring-red-500' : 'border-stone-200'
                  }`}
                />
                {errors.phone && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.phone}</p>}
              </div>
            </div>
          )}

          {/* Step 2: Financial Goals */}
          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-2xl font-serif font-bold text-primary mb-6">Financial Goals</h3>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">What are your financial goals?</label>
                <select
                  name="goal"
                  value={formData.goal}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-sm font-medium h-[48px] ${
                    errors.goal ? 'border-red-500 ring-1 ring-red-500' : 'border-stone-200'
                  }`}
                >
                  <option value="">Select a goal</option>
                  <option value="wealth-creation">Wealth Creation</option>
                  <option value="retirement-planning">Retirement Planning</option>
                  <option value="insurance-protection">Insurance Protection</option>
                  <option value="education-fund">Education Fund</option>
                  <option value="other">Other</option>
                </select>
                {errors.goal && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.goal}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">Investment Amount</label>
                <select
                  name="investmentAmount"
                  value={formData.investmentAmount}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-sm font-medium h-[48px] ${
                    errors.investmentAmount ? 'border-red-500 ring-1 ring-red-500' : 'border-stone-200'
                  }`}
                >
                  <option value="">Select amount range</option>
                  <option value="10k-50k">₹10K - ₹50K</option>
                  <option value="50k-1l">₹50K - ₹1L</option>
                  <option value="1l-5l">₹1L - ₹5L</option>
                  <option value="5l-10l">₹5L - ₹10L</option>
                  <option value="10l+">₹10L+</option>
                </select>
                {errors.investmentAmount && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.investmentAmount}</p>}
              </div>
            </div>
          )}

          {/* Step 3: Additional Info */}
          {step === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <h3 className="text-2xl font-serif font-bold text-primary mb-6">Additional Information</h3>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">Message (Optional)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your specific needs or questions..."
                  rows={5}
                  className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-background text-sm font-medium"
                ></textarea>
              </div>

              <div className="bg-emerald/5 border border-emerald/20 rounded-xl p-4 flex items-center gap-2.5">
                <span className="text-emerald text-sm">✓</span>
                <p className="text-xs text-stone-600 font-semibold leading-relaxed">
                  We respect your privacy and will only use your information to provide our core financial advisory services.
                </p>
              </div>
            </div>
          )}

          {/* Controls Navigation Interface */}
          <div className="flex justify-between gap-4 mt-10 pt-4 border-t border-stone-100 shrink-0 w-full">
            <button
              type="button"
              onClick={handlePrev}
              className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-200 border-none outline-none cursor-pointer ${
                step === 1
                  ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
              disabled={step === 1}
            >
              Previous
            </button>

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-3 bg-primary text-primary-foreground text-sm font-bold rounded-xl hover:bg-primary/90 transition-all duration-200 hover:shadow-lg border-none outline-none cursor-pointer"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                className="px-6 py-3 bg-primary text-primary-foreground text-sm font-bold rounded-xl hover:bg-primary/90 transition-all duration-200 hover:shadow-lg border-none outline-none cursor-pointer"
              >
                Submit
              </button>
            )}
          </div>
        </form>

        {/* Quality Footnotes badges layout */}
        <div className="grid grid-cols-3 gap-4 mt-12 text-center select-none opacity-80">
          <div className="flex flex-col items-center">
            <div className="text-2xl mb-1">🛡️</div>
            <p className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">SEBI Registered</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-2xl mb-1">✅</div>
            <p className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">ISO Certified</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-2xl mb-1">🏆</div>
            <p className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Award Winning</p>
          </div>
        </div>
      </div>
    </section>
  )
}