export function Footer() {
  return `
    <footer class="mt-8 border-t bg-white">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm text-slate-600">
        <p>Legal Info</p>
        <div class="flex gap-3">
          <a data-link href="/terms" class="hover:text-blue-600">Terms & Conditions</a>
          <a data-link href="/support" class="hover:text-blue-600">Support</a>
        </div>
      </div>
    </footer>
  `;
}
