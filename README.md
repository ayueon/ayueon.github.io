# AYUEON.EXE — Aqua System

A Frutiger Aero GitHub-style site for `ayueon`. Static HTML/CSS/JS modules, no build step. Live data comes from the public GitHub REST API (cached 10 min per tab, with fallbacks if rate-limited).

**Deploy:** create a repo named `ayueon.github.io`, push these files to `main`, then Settings → Pages → Source: *GitHub Actions*. Site: https://ayueon.github.io
**Edit content:** `js/config.js`. **Run locally:** `python3 -m http.server` then open http://localhost:8000
Routes use `#/page` hashes, so refreshing any page works on GitHub Pages.
