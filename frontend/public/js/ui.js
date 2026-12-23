export function formatCRC(value) {
  return `₡${Number(value ?? 0).toFixed(2)}`;
}

export function debounce(fn, delay = 250) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}

export function showBanner(message, isError = false) {
  let el = document.querySelector("#bannerEstado");
  if (!el) {
    el = document.createElement("div");
    el.id = "bannerEstado";
    const main = document.querySelector("main");
    main?.prepend(el);
  }
  el.textContent = message;
  el.className = isError
    ? "mx-auto mb-4 rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-sm text-red-700"
    : "mx-auto mb-4 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800";
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
