# Shriramsethu S — Portfolio (developer theme)

Open `index.html` in a browser. No build step.

## Structure
```
index.html        page content
css/style.css     all styling (colours are variables at the top)
js/script.js      mobile menu, nav highlight, typing effect, scroll fade-in
images/           profile.jpg (shown in the profile card)
assets/           resume file linked from the page
```

## Things to customise
- **Photo:** replace `images/profile.jpg`. The crop is set by `object-position` on `.card__photo img` in the CSS.
- **Typing roles:** edit the `roles` array in `js/script.js`.
- **Resume:** replace `assets/Shriramsethu_S_Resume.pdf` (linked from the hero and Contact section).
- **New project:** copy the `<article class="project window">` block in the Projects section.
- **Colours:** edit the variables under `:root` in `css/style.css`.

## Publish free on GitHub Pages
Push this folder to a repo, then Settings > Pages > deploy from the `main` branch.
