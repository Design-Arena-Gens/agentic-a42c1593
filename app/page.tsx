'use client'

import { useState } from 'react'

interface EmailData {
  email: string
  company: string
  industry: string
  country: string
}

export default function Home() {
  const [selectedIndustry, setSelectedIndustry] = useState('')
  const [selectedCountry, setSelectedCountry] = useState('')
  const [emailSubject, setEmailSubject] = useState('')
  const [emailBody, setEmailBody] = useState('')
  const [foundEmails, setFoundEmails] = useState<EmailData[]>([])
  const [loading, setLoading] = useState(false)
  const [sendingEmails, setSendingEmails] = useState(false)
  const [message, setMessage] = useState('')

  const industries = [
    'Technology',
    'Healthcare',
    'Finance',
    'Manufacturing',
    'Retail',
    'Education',
    'Real Estate',
    'Automotive',
    'Energy',
    'Telecommunications'
  ]

  const countries = [
    'United States',
    'United Kingdom',
    'Canada',
    'Australia',
    'Germany',
    'France',
    'India',
    'Japan',
    'China',
    'Brazil'
  ]

  const handleFindEmails = async () => {
    if (!selectedIndustry || !selectedCountry) {
      setMessage('Please select both industry and country')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const response = await fetch('/api/find-emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          industry: selectedIndustry,
          country: selectedCountry,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setFoundEmails(data.emails)
        setMessage(`Found ${data.emails.length} email contacts`)
      } else {
        setMessage(data.error || 'Failed to find emails')
      }
    } catch (error) {
      setMessage('Error finding emails')
    } finally {
      setLoading(false)
    }
  }

  const handleSendEmails = async () => {
    if (foundEmails.length === 0) {
      setMessage('No emails to send')
      return
    }

    if (!emailSubject || !emailBody) {
      setMessage('Please enter subject and email body')
      return
    }

    setSendingEmails(true)
    setMessage('')

    try {
      const response = await fetch('/api/send-emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          emails: foundEmails,
          subject: emailSubject,
          body: emailBody,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage(`Successfully sent ${data.sent} emails`)
        setFoundEmails([])
        setEmailSubject('')
        setEmailBody('')
      } else {
        setMessage(data.error || 'Failed to send emails')
      }
    } catch (error) {
      setMessage('Error sending emails')
    } finally {
      setSendingEmails(false)
    }
  }

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-indigo-900">
          Email Automation System
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Search & Filter */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Find Emails</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Industry Sector
                </label>
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select Industry</option>
                  {industries.map((industry) => (
                    <option key={industry} value={industry}>
                      {industry}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select Country</option>
                  {countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleFindEmails}
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
              >
                {loading ? 'Searching...' : 'Find Emails'}
              </button>
            </div>

            {/* Found Emails List */}
            {foundEmails.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-3 text-gray-800">
                  Found Contacts ({foundEmails.length})
                </h3>
                <div className="max-h-64 overflow-y-auto space-y-2">
                  {foundEmails.map((item, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded border border-gray-200">
                      <p className="font-medium text-sm text-gray-900">{item.company}</p>
                      <p className="text-xs text-gray-600">{item.email}</p>
                      <p className="text-xs text-gray-500">{item.industry} • {item.country}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Panel - Email Composition */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Compose Email</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  placeholder="Enter email subject"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Body
                </label>
                <textarea
                  value={emailBody}
                  onChange={(e) => setEmailBody(e.target.value)}
                  placeholder="Enter your email message..."
                  rows={12}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>

              <button
                onClick={handleSendEmails}
                disabled={sendingEmails || foundEmails.length === 0}
                className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400 transition-colors"
              >
                {sendingEmails ? 'Sending...' : `Send to ${foundEmails.length} Recipients`}
              </button>
            </div>

            {/* Message Display */}
            {message && (
              <div className={`mt-6 p-4 rounded-lg ${
                message.includes('Success') || message.includes('Found')
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                <p className="text-sm font-medium">{message}</p>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-3 text-gray-800">How It Works</h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-600">
            <li>Select an industry sector and country to filter contacts</li>
            <li>Click "Find Emails" to search for relevant business contacts</li>
            <li>Compose your email message in the right panel</li>
            <li>Click "Send to Recipients" to automatically send emails to all found contacts</li>
          </ol>
        </div>
      </div>
    </main>
  )
}
