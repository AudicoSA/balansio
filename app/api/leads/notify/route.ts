import { NextRequest, NextResponse } from 'next/server'
import { sendWhatsAppMessage } from '@/lib/twilio-whatsapp'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, company, transactions, message } = body

    const steveNumber = process.env.STEVE_WHATSAPP_NUMBER

    if (!steveNumber) {
      console.error('Steve WhatsApp number not configured')
      return NextResponse.json(
        { error: 'WhatsApp notifications not configured' },
        { status: 500 }
      )
    }

    const whatsappMessage = `🎯 New Lead from Balansio Website!

👤 Name: ${name}
📧 Email: ${email}
📱 Phone: ${phone || 'Not provided'}
🏢 Company: ${company || 'Not provided'}
📊 Transactions: ${transactions}

💬 Message:
${message || 'No additional message'}

---
Submitted at: ${new Date().toLocaleString('en-ZA', { timeZone: 'Africa/Johannesburg' })}`

    await sendWhatsAppMessage(steveNumber, whatsappMessage)

    return NextResponse.json(
      { success: true, message: 'Notification sent' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error sending WhatsApp notification:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to send notification' },
      { status: 500 }
    )
  }
}
