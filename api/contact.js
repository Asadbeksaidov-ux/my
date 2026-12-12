const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!botToken || !chatId) {
    return res.status(500).json({ error: 'Server Telegram configuration is missing' })
  }

  const { name, email, project } = req.body || {}

  if (!name?.trim() || !email?.trim() || !project?.trim()) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  const text =
    `📬 <b>Yangi xabar — Portfolio!</b>\n\n` +
    `👤 <b>Ism:</b> ${escapeHtml(name.trim())}\n` +
    `📧 <b>Email:</b> ${escapeHtml(email.trim())}\n` +
    `📝 <b>Loyiha:</b>\n${escapeHtml(project.trim())}`

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
      }),
    })

    if (!tgRes.ok) {
      return res.status(502).json({ error: 'Failed to deliver message to Telegram' })
    }

    return res.status(200).json({ ok: true })
  } catch {
    return res.status(500).json({ error: 'Internal server error' })
  }
}
