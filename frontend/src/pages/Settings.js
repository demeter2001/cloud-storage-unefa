export function SettingsPage(user) {
  return `
    <section class="grid gap-4 md:grid-cols-4">
      <aside class="rounded-xl bg-white p-4 shadow-sm md:col-span-1">
        <ul class="space-y-2 text-sm">
          <li class="font-medium">General</li>
          <li>Security</li>
          <li>Account</li>
        </ul>
      </aside>
      <div class="space-y-4 md:col-span-3">
        <div class="rounded-xl bg-white p-4 shadow-sm">
          <h2 class="font-semibold">Account</h2>
          <p class="text-sm text-slate-600">Current email: ${user?.email || "-"}</p>
          <input id="newEmail" type="email" placeholder="New email" class="mt-2 w-full rounded-lg border px-3 py-2" />
          <button id="saveEmail" class="mt-2 rounded-lg bg-blue-600 px-3 py-2 text-white">Update email</button>
        </div>
        <div class="rounded-xl bg-white p-4 shadow-sm">
          <button id="logoutButton" class="rounded-lg border px-3 py-2">Logout</button>
          <button id="deleteAccountButton" class="ml-2 rounded-lg bg-red-600 px-3 py-2 text-white">Delete account</button>
        </div>
      </div>
    </section>
  `;
}
