/*
 * ECOLE LA FONTAINE — conservative service worker.
 *
 * This intentionally does not cache pages, Supabase requests, authentication,
 * student records, parent records, staff data, financial data, or credentials.
 * It therefore avoids serving stale or private application data offline.
 *
 * Once the app's safe static assets and offline fallback are confirmed, a
 * carefully scoped static-asset cache can be added.
 */

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
