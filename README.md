# Portfolio site

Personal portfolio website, built with [Jekyll](https://jekyllrb.com/) and hosted free on GitHub Pages.

## Edit the site

- Page text lives in the `.md` files (`index.md` is the home page; project pages are in `portfolio/`).
- Photos live in `assets/images/`. Keep each under 400 KB.
- Menu links and the contact email are in `_config.yml`.
- Colors and fonts are in `assets/css/style.css`.

Push to `main` and the site rebuilds and publishes in about a minute.

## Preview locally

```bash
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000/portfolio-site/

## Check links and images

```bash
bundle exec jekyll build
bundle exec htmlproofer _site --disable-external --swap-urls '^/portfolio-site:'
```
