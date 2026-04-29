import { Layout } from "./components/Layout.js";
import { bindSearchBar } from "./components/SearchBar.js";
import { LoginPage } from "./pages/Login.js";
import { RegisterPage } from "./pages/Register.js";
import { HomePage } from "./pages/Home.js";
import { ProfilePage } from "./pages/Profile.js";
import { FilesPage } from "./pages/Files.js";
import { CalendarPage } from "./pages/Calendar.js";
import { SettingsPage } from "./pages/Settings.js";
import { SupportPage } from "./pages/Support.js";
import { TermsPage } from "./pages/Terms.js";
import { guardRoute, getCurrentPath, mountLinkDelegation } from "./router.js";
import { api } from "./services/api.js";
import { getState, setState, subscribe } from "./state/store.js";
import { navigate } from "./utils/dom.js";
import { validateRegister } from "./utils/validators.js";

const appRoot = document.getElementById("app");
let fileViewMode = "grid";

function buildView(path) {
  const state = getState();
  switch (path) {
    case "/home":
      return HomePage();
    case "/register":
      return RegisterPage();
    case "/login":
      return LoginPage();
    case "/profile":
      return ProfilePage(state.current_user);
    case "/files":
      return FilesPage(state.file_list, fileViewMode, state.search_query);
    case "/calendar":
      return CalendarPage(state.calendar_events, state.search_query);
    case "/settings":
      return SettingsPage(state.current_user);
    case "/support":
      return SupportPage();
    case "/terms":
      return TermsPage();
    default:
      return HomePage();
  }
}

async function syncProtectedData(path) {
  const state = getState();
  if (!state.auth_status) return;
  if (path === "/files") {
    const files = await api.getFiles();
    setState({ file_list: files.items || [] });
  }
  if (path === "/calendar") {
    const events = await api.getEvents();
    setState({ calendar_events: events.items || [] });
  }
}

function bindRegisterForm() {
  const form = document.getElementById("registerForm");
  if (!form) return;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      username: formData.get("username"),
      email: formData.get("email"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
      acceptTerms: formData.get("acceptTerms") === "on",
    };
    const errors = validateRegister(payload);
    const errorEl = document.getElementById("registerError");
    if (errors.length) {
      errorEl.textContent = errors[0];
      return;
    }
    try {
      await api.register(payload);
      navigate("/login");
    } catch (error) {
      errorEl.textContent = error.message;
    }
  });
}

function bindLoginForm() {
  const form = document.getElementById("loginForm");
  if (!form) return;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = {
      identifier: formData.get("identifier"),
      password: formData.get("password"),
    };
    const errorEl = document.getElementById("loginError");
    try {
      const result = await api.login(payload);
      setState({ auth_status: true, current_user: result.user });
      navigate("/profile");
    } catch (error) {
      errorEl.textContent = error.status === 401 || error.status === 404 ? "Invalid credentials." : error.message;
    }
  });
}

function bindFilesPage() {
  const uploadForm = document.getElementById("fileUploadForm");
  if (uploadForm) {
    uploadForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(uploadForm);
      await api.createFile({
        filename: formData.get("filename"),
        size: Number(formData.get("size")),
        mimetype: formData.get("mimetype"),
      });
      const files = await api.getFiles();
      setState({ file_list: files.items || [] });
    });
  }
  const viewGrid = document.getElementById("viewGrid");
  const viewList = document.getElementById("viewList");
  if (viewGrid) viewGrid.addEventListener("click", () => (fileViewMode = "grid") || render());
  if (viewList) viewList.addEventListener("click", () => (fileViewMode = "list") || render());
}

function bindCalendarPage() {
  const form = document.getElementById("eventForm");
  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      await api.createEvent({
        title: formData.get("title"),
        date: formData.get("date"),
        description: formData.get("description"),
      });
      const events = await api.getEvents();
      setState({ calendar_events: events.items || [] });
      form.reset();
    });
  }
  document.querySelectorAll("[data-delete-event]").forEach((button) => {
    button.addEventListener("click", async () => {
      await api.deleteEvent(button.getAttribute("data-delete-event"));
      const events = await api.getEvents();
      setState({ calendar_events: events.items || [] });
    });
  });
}

function bindSupportForm() {
  const form = document.getElementById("supportForm");
  if (!form) return;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const feedback = document.getElementById("supportFeedback");
    const formData = new FormData(form);
    await api.sendSupportTicket({
      subject: formData.get("subject"),
      message: formData.get("message"),
    });
    feedback.className = "text-sm text-green-700";
    feedback.textContent = "Ticket sent successfully.";
    form.reset();
  });
}

function bindSettingsPage() {
  const logoutButton = document.getElementById("logoutButton");
  if (logoutButton) {
    logoutButton.addEventListener("click", () => {
      setState({ auth_status: false, current_user: null, file_list: [], calendar_events: [] });
      navigate("/home");
    });
  }
  const deleteButton = document.getElementById("deleteAccountButton");
  if (deleteButton) {
    deleteButton.addEventListener("click", () => {
      setState({ auth_status: false, current_user: null, file_list: [], calendar_events: [] });
      navigate("/home");
    });
  }
  const saveEmail = document.getElementById("saveEmail");
  if (saveEmail) {
    saveEmail.addEventListener("click", () => {
      const newEmail = document.getElementById("newEmail")?.value?.trim();
      if (!newEmail) return;
      const current = getState().current_user || {};
      setState({ current_user: { ...current, email: newEmail } });
      render();
    });
  }
}

function bindPageHandlers(path) {
  bindSearchBar();
  if (path === "/register") bindRegisterForm();
  if (path === "/login") bindLoginForm();
  if (path === "/files") bindFilesPage();
  if (path === "/calendar") bindCalendarPage();
  if (path === "/support") bindSupportForm();
  if (path === "/settings") bindSettingsPage();
}

async function render() {
  const current = getCurrentPath();
  const safePath = guardRoute(current);
  if (safePath !== current) return navigate(safePath);
  await syncProtectedData(safePath);
  appRoot.innerHTML = Layout(buildView(safePath));
  bindPageHandlers(safePath);
}

mountLinkDelegation();
window.addEventListener("popstate", render);
window.addEventListener("app:navigate", render);
subscribe(() => render());
render();
