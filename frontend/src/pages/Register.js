export function RegisterPage() {
  return `
    <section class="mx-auto max-w-xl rounded-xl bg-white p-6 shadow-sm">
      <h1 class="mb-4 text-2xl font-semibold">Register</h1>
      <form id="registerForm" class="space-y-3">
        <div class="grid gap-3 md:grid-cols-2">
          <input name="firstName" placeholder="First name" class="rounded-lg border px-3 py-2" />
          <input name="lastName" placeholder="Last name" class="rounded-lg border px-3 py-2" />
        </div>
        <input name="username" placeholder="Username" class="w-full rounded-lg border px-3 py-2" />
        <input name="email" type="email" placeholder="Email" class="w-full rounded-lg border px-3 py-2" />
        <input name="password" type="password" placeholder="Password" class="w-full rounded-lg border px-3 py-2" />
        <input name="confirmPassword" type="password" placeholder="Confirm password" class="w-full rounded-lg border px-3 py-2" />
        <label class="flex items-center gap-2 text-sm">
          <input name="acceptTerms" type="checkbox" />
          <span>I accept <a data-link href="/terms" class="text-blue-600">Terms and Conditions</a></span>
        </label>
        <p id="registerError" class="text-sm text-red-600"></p>
        <button class="w-full rounded-lg bg-blue-600 px-4 py-2 text-white">Create account</button>
      </form>
    </section>
  `;
}
