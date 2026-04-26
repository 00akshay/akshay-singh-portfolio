# Akshay Singh Portfolio App

Production-ready React portfolio for Akshay Singh with:

- React + Vite frontend
- Tailwind CSS styling
- Framer Motion animations
- Dark and light theme support
- Searchable and filterable project showcase
- API-ready contact form
- Local portfolio assistant powered by structured project and skills knowledge

## Run locally

```bash
npm install
npm run dev
```

## Environment setup

Copy `.env.example` to `.env` and fill in your public profile links:

```bash
copy .env.example .env
```

Available variables:

- `VITE_GITHUB_URL`
- `VITE_LINKEDIN_URL`
- `VITE_CONTACT_EMAIL`
- `VITE_CONTACT_API_URL`
- `VITE_RESUME_URL`

If `VITE_CONTACT_API_URL` is not set, the contact form falls back to a `mailto:` flow when an email address is available.
