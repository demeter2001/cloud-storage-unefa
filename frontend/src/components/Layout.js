import { Footer } from "./Footer.js";
import { Header } from "./Header.js";

export function Layout(content) {
  return `
    <div class="flex min-h-screen flex-col">
      ${Header()}
      <main class="mx-auto w-full max-w-6xl flex-1 px-4 py-6">${content}</main>
      ${Footer()}
    </div>
  `;
}
