import { getState } from "../state/store.js";
import { SearchBar } from "./SearchBar.js";

export function Header() {
  const { auth_status } = getState();
  return `
    <header class="border-b bg-white">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="/home" data-link class="text-lg font-bold text-blue-700">Cloud UNEFA</a>
        ${
          auth_status
            ? `<div class="flex w-full items-center justify-end gap-3">${SearchBar()}<a data-link href="/profile" class="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white">Profile</a></div>`
            : `<nav class="flex items-center gap-2"><a data-link href="/login" class="rounded-lg px-3 py-2 text-sm hover:bg-slate-100">Login</a><a data-link href="/register" class="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white">Register</a></nav>`
        }
      </div>
    </header>
  `;
}
