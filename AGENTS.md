<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- i18n: the root route builds a per-request instance with `createRequestI18n(language)` from `@/i18n` (language from the `proofwork_lang` cookie) and passes it via `<I18nextProvider>`; never rely on a bare `import "@/i18n"` (package.json sets `sideEffects: false`, so builds drop it — `src/i18n/language.test.tsx` guards this) and never call `changeLanguage` on the shared base instance (server requests share it). Store the preference in the cookie, not localStorage, so server and browser render the same language. Error screens (root errorComponent, `lib/error-page.ts`) read the cookie and the plain locale files directly, never i18next, so they still work if i18n fails. Page titles come from `pageMeta()` in each head().
- Public information pages use shared unframed section primitives under `components/public` and the existing PublicLayout; this keeps menu/footer and translated content consistent without replacing the homepage.
- Expanded public-page copy lives in typed `locales/pages` modules merged into the existing resources; this preserves one cookie-driven language system.
- Public-page SEO uses `publicPageHead` with leaf-only canonicals; keep them self-referencing and relative until a verified production address exists, rather than canonicalising to a preview host. Share images use immutable, optimised copies of the photos displayed on those pages.
- Early-access enquiry controls are email links using a single shared contact helper, not submission forms; they require visitors to send from their email app and must not imply enrolment or automatic delivery.
- Unbuilt workspace destinations render shared, explicitly planned preview screens in nested routes; preserve navigation without implying operational workflows, and keep these previews out of search results.
- Workspace URLs remain public shells with inline sign-in; private data/actions use authenticated server functions and RLS, never public loaders, so SSR exposes no account records.
- Workspace parents always render Outlet; index leaves own content and noindex metadata, preventing hidden child pages and duplicate canonical links.
- Pilot task transitions run atomically in task_action with ownership, language, capacity and reviewer-independence checks; unsupported geographic/evidence/payment workflows stay draft-only rather than simulate integrations.
- Operational translations are typed locale modules merged into the existing per-request i18n resources; keep the cookie language system unchanged.
