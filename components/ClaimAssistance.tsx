'use client'

import React from 'react'

const steps = [
  {
    number: '1',
    title: 'Initiate Claim',
    description: 'Contact us immediately with your policy number and incident details. Our team is available 24/7.',
    icon: '📞'
  },
  {
    number: '2',
    title: 'Document Submission',
    description: 'Submit required documents like police report, medical records, or claim forms within 15 days.',
    icon: '📄'
  },
  {
    number: '3',
    title: 'Assessment',
    description: 'Our expert team reviews your claim and documents to verify eligibility and coverage.',
    icon: '🔍'
  },
  {
    number: '4',
    title: 'Settlement',
    description: 'Once approved, receive your claim amount within 7-10 business days via direct transfer.',
    icon: '✅'
  }
]

export default function ClaimAssistance() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            Hassle-Free Claim Assistance
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We make the claims process simple and transparent, ensuring you get support when you need it most
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              {/* Connector line */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-20 left-[50%] w-[100%] h-0.5 bg-gradient-to-r from-primary to-transparent"></div>
              )}

              {/* Card */}
              <div className="bg-card border border-border rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 relative z-10">
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {step.number}
                </div>
                <div className="text-3xl mb-3">{step.icon}</div>
                <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-primary mb-4">Need Immediate Assistance?</h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our dedicated claim support team is ready to help you 24/7. Reach out to us through any channel.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-all duration-200 hover:scale-105">
              Call 1800-KALASH
            </button>
            <a
              href="https://wa.me/918888888888"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-green-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              WhatsApp Now
            </a>
            <button className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-all duration-200">
              Email Support
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
