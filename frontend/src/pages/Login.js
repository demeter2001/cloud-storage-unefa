export function LoginPage() {
  return `
    <section class="mx-auto max-w-md rounded-xl bg-white p-6 shadow-sm">
      <h1 class="mb-4 text-2xl font-semibold">Login</h1>
      <form id="loginForm" class="space-y-3">
        <input name="identifier" placeholder="Username or email" class="w-full rounded-lg border px-3 py-2" />
        <input name="password" type="password" placeholder="Password" class="w-full rounded-lg border px-3 py-2" />
        <p id="loginError" class="text-sm text-red-600"></p>
        <button class="w-full rounded-lg bg-blue-600 px-4 py-2 text-white">Login</button>
      </form>
    </section>
  `;
}
