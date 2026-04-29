import { getState, setState } from "../state/store.js";

export function SearchBar() {
  const { search_query } = getState();
  return `
    <input
      id="searchInput"
      type="text"
      placeholder="Search files/events..."
      value="${search_query}"
      class="w-full max-w-xs rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
    />
  `;
}

export function bindSearchBar() {
  const input = document.getElementById("searchInput");
  if (!input) return;
  input.addEventListener("input", (event) => {
    setState({ search_query: event.target.value });
  });
}
