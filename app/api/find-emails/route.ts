import { NextResponse } from 'next/server'

// Sample database of business contacts
const emailDatabase = [
  // Technology - United States
  { email: 'contact@techcorp.com', company: 'TechCorp Inc', industry: 'Technology', country: 'United States' },
  { email: 'info@innovatesoft.com', company: 'InnovateSoft', industry: 'Technology', country: 'United States' },
  { email: 'hello@cloudservices.com', company: 'Cloud Services LLC', industry: 'Technology', country: 'United States' },

  // Healthcare - United States
  { email: 'contact@healthplus.com', company: 'HealthPlus Medical', industry: 'Healthcare', country: 'United States' },
  { email: 'info@medcare.com', company: 'MedCare Solutions', industry: 'Healthcare', country: 'United States' },

  // Finance - United Kingdom
  { email: 'contact@globalfinance.co.uk', company: 'Global Finance Ltd', industry: 'Finance', country: 'United Kingdom' },
  { email: 'info@wealthmanagement.co.uk', company: 'Wealth Management UK', industry: 'Finance', country: 'United Kingdom' },

  // Technology - United Kingdom
  { email: 'hello@techuk.com', company: 'TechUK Solutions', industry: 'Technology', country: 'United Kingdom' },
  { email: 'contact@digitalinnovation.co.uk', company: 'Digital Innovation', industry: 'Technology', country: 'United Kingdom' },

  // Manufacturing - Germany
  { email: 'kontakt@deutschmfg.de', company: 'Deutsch Manufacturing', industry: 'Manufacturing', country: 'Germany' },
  { email: 'info@precision-engineering.de', company: 'Precision Engineering GmbH', industry: 'Manufacturing', country: 'Germany' },

  // Technology - Canada
  { email: 'contact@cantech.ca', company: 'CanTech Solutions', industry: 'Technology', country: 'Canada' },
  { email: 'info@mapleleafsoft.ca', company: 'Maple Leaf Software', industry: 'Technology', country: 'Canada' },

  // Healthcare - Canada
  { email: 'contact@canadahealth.ca', company: 'Canada Health Services', industry: 'Healthcare', country: 'Canada' },

  // Retail - Australia
  { email: 'contact@aussieretail.com.au', company: 'Aussie Retail Group', industry: 'Retail', country: 'Australia' },
  { email: 'info@shopaustralia.com.au', company: 'Shop Australia', industry: 'Retail', country: 'Australia' },

  // Finance - United States
  { email: 'contact@investmentpro.com', company: 'Investment Pro', industry: 'Finance', country: 'United States' },
  { email: 'info@capitalventures.com', company: 'Capital Ventures', industry: 'Finance', country: 'United States' },

  // Education - United States
  { email: 'contact@edutech.com', company: 'EduTech Academy', industry: 'Education', country: 'United States' },
  { email: 'info@learningcenter.com', company: 'Learning Center USA', industry: 'Education', country: 'United States' },

  // Real Estate - United States
  { email: 'contact@realestatepro.com', company: 'Real Estate Pro', industry: 'Real Estate', country: 'United States' },

  // Automotive - Germany
  { email: 'info@autotech.de', company: 'AutoTech Germany', industry: 'Automotive', country: 'Germany' },
  { email: 'kontakt@fahrzeug.de', company: 'Fahrzeug Industries', industry: 'Automotive', country: 'Germany' },

  // Technology - India
  { email: 'contact@indiatech.in', company: 'India Tech Solutions', industry: 'Technology', country: 'India' },
  { email: 'info@softwarehub.in', company: 'Software Hub India', industry: 'Technology', country: 'India' },

  // Healthcare - United Kingdom
  { email: 'contact@ukhealth.co.uk', company: 'UK Health Services', industry: 'Healthcare', country: 'United Kingdom' },

  // Energy - United States
  { email: 'contact@greenenergy.com', company: 'Green Energy Corp', industry: 'Energy', country: 'United States' },
  { email: 'info@powergen.com', company: 'PowerGen Solutions', industry: 'Energy', country: 'United States' },

  // Telecommunications - Japan
  { email: 'contact@japantel.jp', company: 'Japan Telecom', industry: 'Telecommunications', country: 'Japan' },

  // Finance - France
  { email: 'contact@financefr.fr', company: 'Finance France SA', industry: 'Finance', country: 'France' },

  // Technology - France
  { email: 'contact@techfrance.fr', company: 'Tech France', industry: 'Technology', country: 'France' },

  // Retail - United Kingdom
  { email: 'info@ukretail.co.uk', company: 'UK Retail Group', industry: 'Retail', country: 'United Kingdom' },

  // Manufacturing - China
  { email: 'contact@chinamfg.cn', company: 'China Manufacturing Ltd', industry: 'Manufacturing', country: 'China' },

  // Healthcare - Australia
  { email: 'contact@aushealth.com.au', company: 'Australia Health Group', industry: 'Healthcare', country: 'Australia' },

  // Finance - Canada
  { email: 'contact@canadafinance.ca', company: 'Canada Finance Corp', industry: 'Finance', country: 'Canada' },
]

export async function POST(request: Request) {
  try {
    const { industry, country } = await request.json()

    if (!industry || !country) {
      return NextResponse.json(
        { error: 'Industry and country are required' },
        { status: 400 }
      )
    }

    // Filter emails based on industry and country
    const filteredEmails = emailDatabase.filter(
      (item) => item.industry === industry && item.country === country
    )

    return NextResponse.json({
      emails: filteredEmails,
      count: filteredEmails.length,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to find emails' },
      { status: 500 }
    )
  }
}
