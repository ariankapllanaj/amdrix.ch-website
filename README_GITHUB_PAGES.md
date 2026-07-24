# Amdrix – GitHub Pages Version

This is a fully static version of the Amdrix website. It needs no database, server, or secret environment variables.

## Local preview

Install Node.js 22 or later, then run:

```bash
npm install
npm run dev
```

## Build static hosting files

```bash
npm run build
```

The deployable site is created in the `out/` folder. Upload every file and folder inside `out/` unchanged to a static web host.

## GitHub Pages deployment

1. Create a new GitHub repository and upload this project.
2. Push to the `main` branch.
3. In GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The included workflow builds and publishes the site automatically after each push.

GitHub Pages provides a public URL similar to `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

The workflow automatically handles the repository URL prefix, so navigation, images, video, and other assets work when hosted under a project repository.
