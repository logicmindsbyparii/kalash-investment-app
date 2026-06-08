'use client'

import React, { useMemo } from 'react'

interface Lead {
  id: number
  name: string
  email: string
  phone: string
  goal: string
  investmentAmount: string
  timestamp: string
  message?: string
}

interface AdminDashboardProps {
  leads: Lead[]
  onBack: () => void
}

export default function AdminDashboard({ leads, onBack }: AdminDashboardProps) {
  const stats = useMemo(() => {
    const totalLeads = leads.length
    const goalBreakdown = leads.reduce((acc: any, lead) => {
      acc[lead.goal] = (acc[lead.goal] || 0) + 1
      return acc
    }, {})
    const investmentBreakdown = leads.reduce((acc: any, lead) => {
      acc[lead.investmentAmount] = (acc[lead.investmentAmount] || 0) + 1
      return acc
    }, {})

    return {
      totalLeads,
      goalBreakdown,
      investmentBreakdown
    }
  }, [leads])

  const goalLabels: { [key: string]: string } = {
    'wealth-creation': 'Wealth Creation',
    'retirement-planning': 'Retirement Planning',
    'insurance-protection': 'Insurance Protection',
    'education-fund': 'Education Fund',
    'other': 'Other'
  }

  const investmentLabels: { [key: string]: string } = {
    '10k-50k': '₹10K - ₹50K',
    '50k-1l': '₹50K - ₹1L',
    '1l-5l': '₹1L - ₹5L',
    '5l-10l': '₹5L - ₹10L',
    '10l+': '₹10L+'
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground py-6 px-4 md:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-serif font-bold">Admin Dashboard</h1>
          <button
            onClick={onBack}
            className="px-6 py-2 bg-primary-foreground/20 hover:bg-primary-foreground/30 rounded-lg font-semibold transition-all duration-200"
          >
            Back to Website
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-muted-foreground text-sm mb-2">Total Leads</p>
            <p className="text-4xl font-bold text-primary">{stats.totalLeads}</p>
            <p className="text-xs text-muted-foreground mt-2">Active inquiries</p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-muted-foreground text-sm mb-2">Conversion Rate</p>
            <p className="text-4xl font-bold text-accent">
              {stats.totalLeads > 0 ? Math.round((stats.totalLeads / (stats.totalLeads + 5)) * 100) : 0}%
            </p>
            <p className="text-xs text-muted-foreground mt-2">Estimated</p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-muted-foreground text-sm mb-2">Avg Investment Size</p>
            <p className="text-4xl font-bold text-primary">₹2.5L</p>
            <p className="text-xs text-muted-foreground mt-2">Per lead</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Goals Breakdown */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-xl font-bold text-primary mb-6">Goals Breakdown</h3>
            <div className="space-y-4">
              {Object.entries(stats.goalBreakdown).map(([goal, count]: [string, any]) => (
                <div key={goal}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-foreground">{goalLabels[goal]}</span>
                    <span className="text-sm font-bold text-primary">{count}</span>
                  </div>
                  <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent"
                      style={{ width: `${(count / stats.totalLeads) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Investment Size Breakdown */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-xl font-bold text-primary mb-6">Investment Size Distribution</h3>
            <div className="space-y-4">
              {Object.entries(stats.investmentBreakdown).map(([size, count]: [string, any]) => (
                <div key={size}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-foreground">{investmentLabels[size]}</span>
                    <span className="text-sm font-bold text-primary">{count}</span>
                  </div>
                  <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent to-primary"
                      style={{ width: `${(count / stats.totalLeads) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leads Table */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="text-xl font-bold text-primary">Recent Leads</h3>
          </div>

          {leads.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-primary/5 border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">Phone</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">Goal</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">Investment</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead, idx) => (
                    <tr key={lead.id} className={`border-b border-border hover:bg-primary/5 transition-colors ${
                      idx % 2 === 0 ? 'bg-background' : 'bg-card/50'
                    }`}>
                      <td className="px-6 py-4 text-sm font-medium text-foreground">{lead.name}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{lead.email}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{lead.phone}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{goalLabels[lead.goal] || lead.goal}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{investmentLabels[lead.investmentAmount] || lead.investmentAmount}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{lead.timestamp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center">
              <p className="text-muted-foreground text-lg mb-2">No leads yet</p>
              <p className="text-sm text-muted-foreground">Leads will appear here when users submit the form</p>
            </div>
          )}
        </div>

        {/* Export Section */}
        <div className="mt-8 flex gap-4 justify-center">
          <button
            onClick={() => {
              const csv = [
                ['Name', 'Email', 'Phone', 'Goal', 'Investment', 'Message', 'Date'],
                ...leads.map(l => [l.name, l.email, l.phone, l.goal, l.investmentAmount, l.message || '', l.timestamp])
              ]
              const csvContent = csv.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n')
              const blob = new Blob([csvContent], { type: 'text/csv' })
              const url = window.URL.createObjectURL(blob)
              const a = document.createElement('a')
              a.href = url
              a.download = 'leads.csv'
              a.click()
            }}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
          >
            Export as CSV
          </button>
          <button
            onClick={() => {
              localStorage.removeItem('kalash_leads')
              window.location.reload()
            }}
            className="px-8 py-3 border border-border text-foreground rounded-lg font-semibold hover:bg-border/20 transition-all duration-200"
          >
            Clear All Leads
          </button>
        </div>
      </div>
    </div>
  )
}
