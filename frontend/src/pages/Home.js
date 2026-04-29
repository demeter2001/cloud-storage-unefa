export function HomePage() {
  return `
    <section class="grid gap-6 md:grid-cols-2 md:items-center">
      <div class="space-y-4">
        <h1 class="text-3xl font-bold md:text-4xl">Cloud Storage for Students</h1>
        <p class="text-slate-600">Store academic files and organize your semester from one place.</p>
        <div class="flex gap-3">
          <a data-link href="/register" class="rounded-lg bg-blue-600 px-4 py-2 text-white">Create account</a>
          <a data-link href="/login" class="rounded-lg border border-slate-300 px-4 py-2">Login</a>
        </div>
      </div>
      <div class="rounded-xl bg-white p-6 shadow-sm">
        <p class="font-medium">Features</p>
        <ul class="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
          <li>File upload and metadata panel</li>
          <li>Calendar with event notes</li>
          <li>Support ticket form and account settings</li>
        </ul>
      </div>
    </section>
  `;
}
