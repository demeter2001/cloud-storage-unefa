export function htm(strings, ...values) {
  return strings.reduce((result, chunk, index) => result + chunk + (values[index] ?? ""), "");
}

export function navigate(path) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new Event("app:navigate"));
}
