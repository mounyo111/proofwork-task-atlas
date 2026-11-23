import en from "@/i18n/locales/en";
import sw from "@/i18n/locales/sw";
import { readLanguageCookie } from "@/i18n/languages";

const escapeHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Last-resort error page, in the visitor's saved language. Uses the plain text files only (no
 * translation library), so it still renders if the app itself failed to start.
 */
export function renderErrorPage(cookieHeader?: string | null): string {
  const lang = readLanguageCookie(cookieHeader);
  const c = (lang === "sw" ? sw : en).common;
  const title = escapeHtml(c.pageErrorTitle);
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <title>${title}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #fafafa; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #4b5563; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.5rem 1rem; border-radius: 0.375rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #111; color: #fff; }
      .secondary { background: #fff; color: #111; border-color: #d1d5db; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>${title}</h1>
      <p>${escapeHtml(c.pageErrorBody)}</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">${escapeHtml(c.retry)}</button>
        <a class="secondary" href="/">${escapeHtml(c.goHome)}</a>
      </div>
    </div>
  </body>
</html>`;
}
