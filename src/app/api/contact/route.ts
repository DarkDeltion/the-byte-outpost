import nodemailer from 'nodemailer'

const subjectLabels: Record<string, string> = {
  order: 'Vraag over bestelling',
  product: 'Vraag over product',
  other: 'Overig',
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const subject = String(formData.get('subject') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    if (!name || !email || !subject || !message) {
      return Response.json(
        { error: 'Vul alle verplichte velden in.' },
        { status: 400 },
      )
    }

    const smtpFrom = process.env.SMTP_FROM ?? 'website@thebyteoutpost.local'
    const contactTo = process.env.CONTACT_TO ?? 'info@byteoutpost.nl'
    const subjectLabel = subjectLabels[subject] ?? subject

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST ?? '127.0.0.1',
      port: Number(process.env.SMTP_PORT ?? 1025),
      secure: process.env.SMTP_SECURE === 'true',
    })

    const employeeMail = await transporter.sendMail({
      from: smtpFrom,
      to: contactTo,
      replyTo: email,
      subject: `Nieuw contactformulier: ${subjectLabel}`,
      text: `
Nieuw bericht via het contactformulier.

Naam: ${name}
E-mailadres: ${email}
Telefoonnummer: ${phone || 'Niet opgegeven'}
Onderwerp: ${subjectLabel}

Bericht:
${message}
      `.trim(),
    })

    await new Promise((resolve) => setTimeout(resolve, 2000))

    await transporter.sendMail({
      from: smtpFrom,
      to: email,
      subject: 'Bevestiging van uw bericht',
      text: `
Beste ${name},

Bedankt voor uw bericht. Een van onze medewerkers neemt zo snel mogelijk contact met u op.

Met vriendelijke groet,
The Byte Outpost
      `.trim(),
    })

    return Response.json({ sent: true, messageId: employeeMail.messageId })
  } catch (error) {
    console.error('Contactformulier kon niet worden verzonden:', error)

    return Response.json(
      { error: 'Uw bericht kon niet worden verzonden. Probeer het later opnieuw.' },
      { status: 500 },
    )
  }
}
