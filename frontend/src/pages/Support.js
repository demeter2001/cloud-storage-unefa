export function SupportPage() {
  return `
    <section class="mx-auto max-w-xl rounded-xl bg-white p-6 shadow-sm">
      <h1 class="text-2xl font-semibold">Support</h1>
      <p class="mb-4 text-sm text-slate-600">Send us your issue and we will contact you.</p>
      <form id="supportForm" class="space-y-3">
        <input name="subject" placeholder="Subject" class="w-full rounded-lg border px-3 py-2" />
        <textarea name="message" placeholder="Message" class="h-28 w-full rounded-lg border px-3 py-2"></textarea>
        <p id="supportFeedback" class="text-sm"></p>
        <button class="rounded-lg bg-blue-600 px-4 py-2 text-white">Send ticket</button>
      </form>
      <a data-link href="/home" class="mt-4 inline-block text-sm text-blue-600">Back to home</a>
    </section>
  `;
}
