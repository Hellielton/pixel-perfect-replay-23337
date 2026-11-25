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

## Application architecture
- Keep public demo data in a root React context, separate from authenticated finance queries, so visitors can experiment without accessing or changing account data.
- Read and mutate account finances through authenticated server functions and owner-scoped RLS; loaders use shared Query options under the managed protected layout.
- Keep financial calculations in the shared finance module and test monthly totals and spending-limit thresholds independently of presentation.
- Keep the selected finance period in a root provider so navigation never resets the month; initialize it to the current local month after hydration.
- Derive planning, bell, and post-save budget alerts from shared monthly budget calculations; authenticated post-save alerts must use the refreshed finance query, not stale form state.
- Bulk transaction clearing requires explicit UI confirmation and an authenticated owner-scoped delete; keep budgets and goals untouched to preserve planning.
