import { NextResponse } from 'next/server'

interface EmailRecipient {
  email: string
  company: string
  industry: string
  country: string
}

export async function POST(request: Request) {
  try {
    const { emails, subject, body } = await request.json()

    if (!emails || !Array.isArray(emails) || emails.length === 0) {
      return NextResponse.json(
        { error: 'No recipients provided' },
        { status: 400 }
      )
    }

    if (!subject || !body) {
      return NextResponse.json(
        { error: 'Subject and body are required' },
        { status: 400 }
      )
    }

    // Simulate email sending (in production, you would use a service like SendGrid, AWS SES, etc.)
    const sentEmails: string[] = []
    const failedEmails: string[] = []

    for (const recipient of emails as EmailRecipient[]) {
      try {
        // Simulate email sending with random delay
        await new Promise(resolve => setTimeout(resolve, 100))

        // Simulate 95% success rate
        if (Math.random() > 0.05) {
          sentEmails.push(recipient.email)
          console.log(`Email sent to: ${recipient.email} (${recipient.company})`)
        } else {
          failedEmails.push(recipient.email)
        }
      } catch (error) {
        failedEmails.push(recipient.email)
      }
    }

    return NextResponse.json({
      success: true,
      sent: sentEmails.length,
      failed: failedEmails.length,
      sentEmails,
      failedEmails,
      message: `Successfully sent ${sentEmails.length} out of ${emails.length} emails`,
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to send emails' },
      { status: 500 }
    )
  }
}
