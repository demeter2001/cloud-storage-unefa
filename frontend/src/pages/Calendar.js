export function CalendarPage(events, search = "") {
  const normalized = search.toLowerCase().trim();
  const visibleEvents = events.filter(
    (event) => !normalized || event.title.toLowerCase().includes(normalized) || (event.description || "").toLowerCase().includes(normalized),
  );
  const eventRows = visibleEvents
    .map(
      (event) => `
      <li class="rounded-lg border bg-white p-3">
        <div class="flex items-center justify-between">
          <p class="font-medium">${event.title}</p>
          <button data-delete-event="${event._id}" class="text-xs text-red-600">Delete</button>
        </div>
        <p class="text-xs text-slate-500">${new Date(event.date).toLocaleDateString()}</p>
        <p class="text-sm text-slate-600">${event.description || ""}</p>
      </li>`,
    )
    .join("");

  return `
    <section class="space-y-4">
      <h1 class="text-2xl font-semibold">Calendar</h1>
      <form id="eventForm" class="grid gap-2 rounded-xl bg-white p-4 shadow-sm md:grid-cols-4">
        <input name="title" placeholder="Event title" class="rounded-lg border px-3 py-2" />
        <input name="date" type="date" class="rounded-lg border px-3 py-2" />
        <input name="description" placeholder="Description" class="rounded-lg border px-3 py-2 md:col-span-2" />
        <button class="rounded-lg bg-blue-600 px-3 py-2 text-white md:col-span-4">Add event</button>
      </form>
      <div class="rounded-xl bg-slate-100 p-4">
        <p class="mb-2 font-medium">Events</p>
        <ul class="space-y-2">${eventRows || '<li class="text-sm text-slate-600">No events yet.</li>'}</ul>
      </div>
      <div class="rounded-xl bg-white p-4 shadow-sm">
        <p class="font-medium">Notes</p>
        <textarea id="calendarNotes" class="mt-2 h-24 w-full rounded-lg border p-2 text-sm" placeholder="Write your study notes..."></textarea>
      </div>
    </section>
  `;
}
