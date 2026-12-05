# Nihent — Personal Website

A lightweight personal website made with plain HTML, CSS and JavaScript. It is designed for GitHub Pages and includes the background photo you uploaded.

## Preview locally
1. Extract the ZIP.
2. Open `index.html` in a browser.

For a local web server, you can also run `python -m http.server 8000` from this folder and open `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a GitHub repository named `nihent.github.io` (or use another repository if you prefer a project URL).
2. Upload all files and folders from this ZIP to the repository root. Keep `assets/background.jpg` in the `assets` folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. Your site will appear at `https://nihent.github.io/` if you used that repository name.

## Connect nihent.com later
When you're ready, add `nihent.com` in **Settings → Pages → Custom domain**, then configure the DNS records at your domain provider using the exact records GitHub Pages displays. Enable HTTPS after DNS verification.

## Edit your content
Open `content.js`. Change the text in `about`, `personality`, `love`, `enjoy`, `values`, or your social links. For favourites, replace the “Add your favourite” text with your actual choices. The site intentionally does not invent favourites for you.

## Change the background
Replace `assets/background.jpg` with another image, keeping the same filename.

## Notes
- No analytics or tracking code is included.
- No framework, build step, database, or server is required.
- The Google Fonts connection is optional; the page uses fallback fonts if unavailable.
