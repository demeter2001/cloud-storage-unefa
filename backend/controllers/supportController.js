export async function createTicket(req, res) {
  const { subject, message } = req.body;
  if (!subject || !message) return res.status(400).json({ message: "Subject and message are required" });
  return res.status(201).json({ ticket: { id: Date.now().toString(), subject, message } });
}
