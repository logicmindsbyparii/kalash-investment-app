// 'use client'

// import React, { useState } from 'react'

// const testimonials = [
//   {
//     id: 1,
//     name: 'Rajesh Kumar',
//     role: 'Business Owner',
//     image: '👨‍💼',
//     content: 'Kalash Investment has been instrumental in securing my family\'s financial future. Their personalized approach and expert guidance gave me peace of mind.',
//     rating: 5
//   },
//   {
//     id: 2,
//     name: 'Priya Singh',
//     role: 'Software Engineer',
//     image: '👩‍💼',
//     content: 'The SIP investment plan helped me build substantial wealth over time. The process was simple and the returns exceeded my expectations.',
//     rating: 5
//   },
//   {
//     id: 3,
//     name: 'Amit Patel',
//     role: 'Healthcare Professional',
//     image: '👨‍⚕️',
//     content: 'Their health insurance coverage is comprehensive and the claims settlement was incredibly fast. Highly recommended for families.',
//     rating: 5
//   },
//   {
//     id: 4,
//     name: 'Neha Sharma',
//     role: 'Education Consultant',
//     image: '👩‍🎓',
//     content: 'The investment solutions are transparent and cost-effective. I\'ve recommended Kalash to all my friends and family.',
//     rating: 5
//   },
//   {
//     id: 5,
//     name: 'Vikram Das',
//     role: 'Real Estate Agent',
//     image: '👨‍💻',
//     content: 'Excellent customer service and quick response time. They truly care about their clients\' financial growth.',
//     rating: 5
//   },
//   {
//     id: 6,
//     name: 'Anjali Verma',
//     role: 'Entrepreneur',
//     image: '👩‍🚀',
//     content: 'The wealth calculator and investment options are very user-friendly. Best decision I made for my family\'s future.',
//     rating: 5
//   }
// ]

// export default function Testimonials() {
//   const [currentIndex, setCurrentIndex] = useState(0)

//   const next = () => {
//     setCurrentIndex((prev) => (prev + 3) % testimonials.length)
//   }

//   const prev = () => {
//     setCurrentIndex((prev) => (prev - 3 + testimonials.length) % testimonials.length)
//   }

//   const visibleTestimonials = [
//     testimonials[currentIndex],
//     testimonials[(currentIndex + 1) % testimonials.length],
//     testimonials[(currentIndex + 2) % testimonials.length]
//   ]

//   return (
//     <section id="testimonials" className="py-20 md:py-32 bg-gradient-to-b from-background to-card/50">
//       <div className="max-w-6xl mx-auto px-4 md:px-6">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
//             What Our Clients Say
//           </h2>
//           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//             Thousands of families trust us with their financial future
//           </p>
//         </div>

//         {/* Testimonials Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
//           {visibleTestimonials.map((testimonial) => (
//             <div
//               key={testimonial.id}
//               className="bg-card border border-border rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:scale-105"
//             >
//               {/* Stars */}
//               <div className="flex gap-1 mb-4">
//                 {[...Array(testimonial.rating)].map((_, i) => (
//                   <span key={i} className="text-yellow-400 text-lg">★</span>
//                 ))}
//               </div>

//               {/* Content */}
//               <p className="text-foreground mb-6 italic leading-relaxed">{testimonial.content}</p>

//               {/* Author */}
//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
//                   {testimonial.image}
//                 </div>
//                 <div>
//                   <p className="font-bold text-foreground">{testimonial.name}</p>
//                   <p className="text-sm text-muted-foreground">{testimonial.role}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Navigation */}
//         <div className="flex items-center justify-center gap-4">
//           <button
//             onClick={prev}
//             className="w-12 h-12 rounded-full border border-border hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all duration-200"
//             aria-label="Previous testimonials"
//           >
//             ←
//           </button>

//           <div className="flex gap-2">
//             {testimonials.map((_, idx) => (
//               <button
//                 key={idx}
//                 onClick={() => setCurrentIndex(idx)}
//                 className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                   currentIndex === idx
//                     ? 'bg-primary w-8'
//                     : 'bg-border hover:bg-primary/50'
//                 }`}
//                 aria-label={`Go to testimonial ${idx + 1}`}
//               />
//             ))}
//           </div>

//           <button
//             onClick={next}
//             className="w-12 h-12 rounded-full border border-border hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all duration-200"
//             aria-label="Next testimonials"
//           >
//             →
//           </button>
//         </div>
//       </div>
//     </section>
//   )
// }


'use client'

import React, { useState } from 'react'

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    role: 'Business Owner',
    image: '👨‍💼',
    content: "Kalash Investment has been instrumental in securing my family's financial future. Their personalized approach and expert guidance gave me peace of mind.",
    rating: 5
  },
  {
    id: 2,
    name: 'Priya Singh',
    role: 'Software Engineer',
    image: '👩‍💼',
    content: 'The SIP investment plan helped me build substantial wealth over time. The process was simple and the returns exceeded my expectations.',
    rating: 5
  },
  {
    id: 3,
    name: 'Amit Patel',
    role: 'Healthcare Professional',
    image: '👨‍⚕️',
    content: 'Their health insurance coverage is comprehensive and the claims settlement was incredibly fast. Highly recommended for families.',
    rating: 5
  },
  {
    id: 4,
    name: 'Neha Sharma',
    role: 'Education Consultant',
    image: '👩‍🎓',
    content: "The investment solutions are transparent and cost-effective. I've recommended Kalash to all my friends and family.",
    rating: 5
  },
  {
    id: 5,
    name: 'Vikram Das',
    role: 'Real Estate Agent',
    image: '👨‍💻',
    content: "Excellent customer service and quick response time. They truly care about their clients' financial growth.",
    rating: 5
  },
  {
    id: 6,
    name: 'Anjali Verma',
    role: 'Entrepreneur',
    image: '👩‍🚀',
    content: "The wealth calculator and investment options are very user-friendly. Best decision I made for my family's future.",
    rating: 5
  }
]

export default function Testimonials() {
  // 0 represents Slide 1 (Items 1-3), 1 represents Slide 2 (Items 4-6)
  const [currentSlide, setCurrentSlide] = useState(0)
  const totalSlides = 2
  const itemsPerSlide = 3

  const next = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prev = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  // Slices the data array safely by calculating index intervals based on currentSlide state
  const visibleTestimonials = testimonials.slice(
    currentSlide * itemsPerSlide,
    (currentSlide + 1) * itemsPerSlide
  )

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-gradient-to-b from-background to-card/50">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Thousands of families trust us with their financial future
          </p>
        </div>

        {/* Testimonials Grid Layout Component Track */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 min-h-[340px] items-stretch">
          {visibleTestimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-card border border-border rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col justify-between"
            >
              <div className="block w-full">
                {/* Stars Row */}
                <div className="flex gap-1 mb-4 select-none">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>

                {/* Content Details Block Layout */}
                <p className="text-foreground mb-6 italic leading-relaxed text-sm sm:text-base text-left">
                  "{testimonial.content}"
                </p>
              </div>

              {/* Author Footer Identity Segment */}
              <div className="flex items-center gap-4 border-t border-border/10 pt-4 mt-auto w-full shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl shrink-0 select-none">
                  {testimonial.image}
                </div>
                <div className="text-left min-w-0">
                  <p className="font-bold text-foreground truncate">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Deck Controls Platform */}
        <div className="flex items-center justify-center gap-4 select-none">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full border border-border hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all duration-200 cursor-pointer bg-transparent outline-none"
            aria-label="Previous testimonials"
          >
            ←
          </button>

          {/* Corrected Dots array mapping to accurately track exactly 2 Slide steps */}
          <div className="flex gap-2">
            {[...Array(totalSlides)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-3 rounded-full transition-all duration-300 cursor-pointer border-none outline-none ${
                  currentSlide === idx
                    ? 'bg-primary w-8'
                    : 'bg-border hover:bg-primary/50 w-3'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-12 h-12 rounded-full border border-border hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all duration-200 cursor-pointer bg-transparent outline-none"
            aria-label="Next testimonials"
          >
            →
          </button>
        </div>
      </div>
    </section>
  )
}