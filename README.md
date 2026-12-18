# NextGen Scholars Academy website

Marketing website for NextGen Scholars Academy, built with **React 19**,
**Vite 7**, **Tailwind CSS 3**, **React Router 7**, and **lucide-react** icons.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # http://localhost:5173 with hot reload
npm run lint      # ESLint
npm run build     # production build into dist/
npm run preview   # serve dist/ at http://localhost:4173
```

## Configuration

All external links and form settings live in [`src/config/site.js`](src/config/site.js).
Values can also be set through `VITE_*` environment variables — see
[`.env.example`](.env.example).

| Setting | Purpose |
| --- | --- |
| `STUDENT_APPLICATION_URL` / `VITE_STUDENT_APPLICATION_URL` | Google Form opened by every **Apply** and **Become a Student** button. If empty, buttons link to `/apply`. |
| `PARTNER_APPLICATION_URL` / `VITE_PARTNER_APPLICATION_URL` | Google Form opened by every **Become a Partner** button. |
| `FORM_NOTIFICATION_EMAIL` | Inbox that receives Contact form submissions (via FormSubmit). |
| `VITE_FORMSUBMIT_ID` | Optional FormSubmit alias that hides the email address in page source. |
| `ORG` | Public address, phone, and email shown on the site. |

### Forms

- **Student applications** and **partnership inquiries** — two separate Google
  Forms (external). Email notifications are configured inside Google Forms,
  not in this code.
- **Contact** form — sent to
  [FormSubmit](https://formsubmit.co) and delivered by email. The first
  submission sends an activation email to the notification inbox; nothing is
  delivered until that link is clicked.

## Project structure

```
src/
  config/site.js        Site-wide settings (links, emails, nav)
  data/programs.js      Shared program content (pathways, phases, FAQ)
  lib/                  Form helpers (FormSubmit client, useForm hook)
  components/           Header, Footer, Hero, Contact
  components/ui/        Buttons, sections, form fields, FAQ
  pages/                One file per route
```

## Deployment notes

The site uses client-side routing (`BrowserRouter`). The host must serve
`index.html` for unknown paths so that links such as `/about` work on refresh.
