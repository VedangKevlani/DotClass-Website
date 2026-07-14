# Production content audit

Review every item below as a **pre-deployment blocker**. Do not deploy until each
preserved surface has been manually verified for accuracy, legal compliance, and
brand alignment.

## Preserved simulated surfaces

These UI surfaces remain in the production build and require explicit sign-off:

- **Profile** — `/profile` workspace page linked from the navbar
- **Alerts** — notification dropdown in the navbar
- **search** — site search modal (Cmd/Ctrl+K)
- **newsletter** — subscription prompt on the About page

## Static hosting constraints

- Contact actions are direct **email** and **WhatsApp** links only (no backend API).
- Public contact email: **info@dotclassja.com**
- Public WhatsApp: **+1 876 358 8661**
- Firebase Hosting on the Spark plan: no Cloud Functions, Firestore, or billing.
- Client-only SEO: route metadata is applied after JavaScript loads.
- **No job listings** are published on the Careers page.
