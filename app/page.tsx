'use client'

import React, { useState, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import InsuranceServices from '@/components/InsuranceServices'
import WealthHub from '@/components/WealthHub'
import Calculator from '@/components/Calculator'
import ClaimAssistance from '@/components/ClaimAssistance'
import Testimonials from '@/components/Testimonials'
import LeadCapture from '@/components/LeadCapture'
import Footer from '@/components/Footer'
import AdminDashboard from '@/components/AdminDashboard'

gsap.registerPlugin(ScrollTrigger)

export default function Page() {
  const [showAdmin, setShowAdmin] = useState(false)
  const [leads, setLeads] = useState<any[]>([])

  useEffect(() => {
    // Load leads from localStorage
    const savedLeads = localStorage.getItem('kalash_leads')
    if (savedLeads) {
      setLeads(JSON.parse(savedLeads))
    }
  }, [])

  const handleNewLead = (leadData: any) => {
    const updatedLeads = [{ id: Date.now(), ...leadData, timestamp: new Date().toLocaleString() }, ...leads]
    setLeads(updatedLeads)
    localStorage.setItem('kalash_leads', JSON.stringify(updatedLeads))
  }

  if (showAdmin) {
    return <AdminDashboard leads={leads} onBack={() => setShowAdmin(false)} />
  }

  return (
    <main className="relative bg-background overflow-x-hidden">
      <Navigation onAdminClick={() => setShowAdmin(true)} />
      <HeroSection />
      <InsuranceServices />
      <WealthHub />
      <Calculator />
      <ClaimAssistance />
      <Testimonials />
      <LeadCapture onSubmit={handleNewLead} />
      <Footer />
    </main>
  )
}
