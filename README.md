# Abhijeet Kuila — Portfolio

A cinematic, responsive portfolio built with Angular 19 and deployed as a static Netlify site.

## Local development

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Deployment

1. Push this project to GitHub.
2. Import the repository into Netlify.
3. Netlify uses `netlify.toml` to run the production build and publish `dist/portfolio/browser`.
4. Enable form notifications in **Netlify → Forms → Form notifications** if you want email alerts.

The contact form is handled by Netlify Forms. It becomes active after the first Netlify deployment; local submissions will not be stored.

## Missing résumé

Add `Abhijeet_Kumar_Kuila_Resume.pdf` to `public/` when available, then add or enable a résumé link in the navigation or About section.
