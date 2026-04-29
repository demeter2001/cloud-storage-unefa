export function FilesPage(files, viewMode = "grid", search = "") {
  const normalized = search.toLowerCase().trim();
  const visibleFiles = files.filter(
    (file) => !normalized || file.filename.toLowerCase().includes(normalized) || file.mimetype.toLowerCase().includes(normalized),
  );
  const list = visibleFiles
    .map(
      (file) => `
      <article class="rounded-xl border bg-white p-4">
        <h3 class="font-medium">${file.filename}</h3>
        <p class="text-xs text-slate-500">${file.mimetype}</p>
        <p class="text-xs text-slate-500">Size: ${file.size} KB</p>
        <p class="text-xs text-slate-500">Date: ${new Date(file.uploaded_at).toLocaleDateString()}</p>
        <div class="mt-2 rounded-lg bg-slate-100 p-2 text-xs">Preview: ${file.mimetype.includes("image") ? "Image" : file.mimetype.includes("pdf") ? "PDF" : "Text"}</div>
      </article>`,
    )
    .join("");

  return `
    <section class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h1 class="text-2xl font-semibold">Files</h1>
        <div class="flex gap-2">
          <button id="viewGrid" class="rounded-lg border px-3 py-2 text-sm">Grid</button>
          <button id="viewList" class="rounded-lg border px-3 py-2 text-sm">List</button>
        </div>
      </div>
      <form id="fileUploadForm" class="grid gap-2 rounded-xl bg-white p-4 shadow-sm md:grid-cols-4">
        <input name="filename" placeholder="Filename" class="rounded-lg border px-3 py-2" />
        <input name="size" type="number" placeholder="Size (KB)" class="rounded-lg border px-3 py-2" />
        <input name="mimetype" placeholder="Mimetype (e.g image/png)" class="rounded-lg border px-3 py-2" />
        <button class="rounded-lg bg-blue-600 px-3 py-2 text-white">Upload</button>
      </form>
      <div class="${viewMode === "grid" ? "grid gap-3 md:grid-cols-2 lg:grid-cols-3" : "space-y-3"}">${list || '<p class="text-slate-600">No files found.</p>'}</div>
    </section>
  `;
}
