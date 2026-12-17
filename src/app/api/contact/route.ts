import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

// Initialize Resend only if API key exists
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

// Honeypot field name (hidden from users, filled by bots)
const HONEYPOT_FIELD = 'website_url'

// Rate limiting - simple in-memory store (use Redis/Upstash in production)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT_WINDOW = 60 * 60 * 1000 // 1 hour
const RATE_LIMIT_MAX = 5 // max 5 submissions per hour per IP

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  const realIp = request.headers.get('x-real-ip')
  return forwarded?.split(',')[0]?.trim() || realIp || 'unknown'
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const record = rateLimitMap.get(ip)

  if (!record || now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW })
    return true
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return false
  }

  record.count++
  return true
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .slice(0, 5000)
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip = getClientIp(request)

    // Check rate limit
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    // Parse form data
    const formData = await request.formData()

    // Honeypot check - if filled, it's a bot
    const honeypotValue = formData.get(HONEYPOT_FIELD) as string
    if (honeypotValue && honeypotValue.trim() !== '') {
      // Log but don't reveal honeypot
      console.log('Honeypot triggered from IP:', ip)
      return NextResponse.json(
        { success: true, message: 'Form submitted successfully' }
      )
    }

    // Extract and validate fields
    const name = sanitizeInput(formData.get('name') as string)
    const email = sanitizeInput(formData.get('email') as string)
    const company = sanitizeInput(formData.get('company') as string)
    const projectType = sanitizeInput(formData.get('projectType') as string)
    const budget = sanitizeInput(formData.get('budget') as string)
    const timeline = sanitizeInput(formData.get('timeline') as string)
    const message = sanitizeInput(formData.get('message') as string)

    // Validation
    const errors: Record<string, string> = {}

    if (!name || name.length < 2) {
      errors.name = 'Name must be at least 2 characters'
    }

    if (!email || !validateEmail(email)) {
      errors.email = 'Valid email is required'
    }

    if (!projectType) {
      errors.projectType = 'Project type is required'
    }

    if (!message || message.length < 20) {
      errors.message = 'Message must be at least 20 characters'
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ errors }, { status: 400 })
    }

    // If no Resend API key, simulate success (for testing)
    if (!resend) {
      console.log('Contact form submission (no Resend configured):', { name, email, company, projectType, budget, timeline, message })
      return NextResponse.json({
        success: true,
        message: 'Form submitted successfully (demo mode)'
      })
    }

    // Send email via Resend
    const { data, error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: ['mgupt1802@gmail.com'],
      reply_to: email,
      subject: `New Project Inquiry: ${projectType} - ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1f2937; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #6366f1 0%, #ec4899 100%); padding: 30px; border-radius: 12px 12px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 24px;">New Project Inquiry</h1>
          </div>
          <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb; border-top: none;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151; width: 140px;">Name:</td>
                <td style="padding: 12px 0; color: #1f2937;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Email:</td>
                <td style="padding: 12px 0; color: #1f2937;"><a href="mailto:${email}" style="color: #6366f1; text-decoration: none;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Company:</td>
                <td style="padding: 12px 0; color: #1f2937;">${company || 'Not provided'}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Project Type:</td>
                <td style="padding: 12px 0; color: #1f2937;"><span style="background: #e0e7ff; color: #3730a3; padding: 4px 12px; border-radius: 20px; font-size: 14px;">${projectType}</span></td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Budget:</td>
                <td style="padding: 12px 0; color: #1f2937;">${budget || 'Not specified'}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: 600; color: #374151;">Timeline:</td>
                <td style="padding: 12px 0; color: #1f2937;">${timeline || 'Not specified'}</td>
              </tr>
            </table>
            <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #e5e7eb;">
              <h3 style="margin: 0 0 12px 0; font-size: 16px; color: #374151;">Project Details:</h3>
              <div style="background: white; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb; white-space: pre-wrap; color: #1f2937;">${message}</div>
            </div>
            <div style="margin-top: 24px; padding: 16px; background: #fef3c7; border-radius: 8px; border: 1px solid #fde68a;">
              <p style="margin: 0; font-size: 14px; color: #92400e;"><strong>Reply directly to this email</strong> to respond to ${name} (${email})</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
New Project Inquiry

Name: ${name}
Email: ${email}
Company: ${company || 'Not provided'}
Project Type: ${projectType}
Budget: ${budget || 'Not specified'}
Timeline: ${timeline || 'Not specified'}

Project Details:
${message}

---
Reply directly to this email to respond to ${name} (${email})
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json(
        { error: 'Failed to send email. Please try again or email directly.' },
        { status: 500 }
      )
    }

    console.log('Email sent successfully:', data?.id)
    return NextResponse.json({
      success: true,
      message: 'Message sent successfully! I\'ll get back to you within 24 hours.'
    })

  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500 }
    )
  }
}