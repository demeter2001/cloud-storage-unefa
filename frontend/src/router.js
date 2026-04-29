import { getState } from "./state/store.js";
import { navigate } from "./utils/dom.js";

export const routes = {
  public: ["/home", "/register", "/login", "/support", "/terms"],
  private: ["/profile", "/files", "/calendar", "/settings"],
};

export function getCurrentPath() {
  return window.location.pathname === "/" ? "/home" : window.location.pathname;
}

export function guardRoute(path) {
  const { auth_status } = getState();
  if (routes.private.includes(path) && !auth_status) return "/login";
  if (auth_status && (path === "/login" || path === "/register")) return "/profile";
  if (![...routes.public, ...routes.private].includes(path)) return "/home";
  return path;
}

export function mountLinkDelegation() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-link]");
    if (!link) return;
    event.preventDefault();
    navigate(link.getAttribute("href"));
  });
}
