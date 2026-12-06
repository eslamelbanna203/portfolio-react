# Eslam Elbanna | Portfolio

A responsive personal portfolio built with React, Vite, Bootstrap utilities, and Sass. Profile content is organized under `src/data/` so it is easy to update.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```sh
npm ci
npm run dev
```

Vite prints the local development URL. Use `npm run build` to create the production site in `dist/`, `npm run preview` to preview it locally, and `npm run lint` to check the source.

## Personalize before publishing

- Update your bio, email, location, social links, and CV in `src/data/profile.js`.
- Update skills, education, and experience in their matching files in `src/data/`.
- Add real portfolio entries to `src/data/projects.js`; the projects section is intentionally empty until those details are supplied.
- The portrait currently lives at `public/images/profile.png`.
- The contact form uses FormSubmit and sends submissions to the email in `src/data/contact.js`. Activate the address through FormSubmit's confirmation email before relying on the form.

## Publish with GitHub Pages

1. Create a GitHub repository and push this project to its default branch.
2. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
3. In `.github/workflows/deploy.yml`, replace `YOUR_REPOSITORY_NAME` with the repository name. For a custom domain or a user/organization site served from the domain root, set `VITE_BASE_PATH` to `/` instead.
4. Push the workflow file to the default branch. GitHub Actions will build and publish the site; follow its **Actions** tab for deployment status.

The workflow installs from the lockfile, runs lint and the production build, then uploads `dist/` to GitHub Pages. No secrets are needed for this static site. Its source is public when the repository is public; the published email address is also visible to visitors.
