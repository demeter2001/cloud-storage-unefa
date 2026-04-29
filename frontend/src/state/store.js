const state = {
  auth_status: false,
  current_user: null,
  file_list: [],
  calendar_events: [],
  search_query: "",
};

const listeners = new Set();

export function getState() {
  return state;
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setState(partial) {
  Object.assign(state, partial);
  listeners.forEach((listener) => listener(state));
}
