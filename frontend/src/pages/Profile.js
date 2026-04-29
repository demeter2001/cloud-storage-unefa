export function ProfilePage(user) {
  return `
    <section class="space-y-6">
      <div class="rounded-xl bg-white p-6 shadow-sm">
        <h1 class="text-2xl font-semibold">Welcome ${user?.name || "Student"}</h1>
        <p class="text-slate-600">Your dashboard hub for files and academic planning.</p>
      </div>
      <div class="grid gap-4 md:grid-cols-3">
        <a data-link href="/files" class="rounded-xl bg-white p-5 shadow-sm hover:ring-2 hover:ring-blue-300">Files</a>
        <a data-link href="/calendar" class="rounded-xl bg-white p-5 shadow-sm hover:ring-2 hover:ring-blue-300">Calendar</a>
        <a data-link href="/settings" class="rounded-xl bg-white p-5 shadow-sm hover:ring-2 hover:ring-blue-300">Settings</a>
      </div>
    </section>
  `;
}
