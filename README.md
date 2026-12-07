# PatientPRF showcase site

Static one page site for the PatientPRF iPad ePCR. No build step, no dependencies,
no external requests. Everything is committed as-is and served straight from the repo.

Target: `https://<username>.github.io/patientprf/`

## Contents

- `index.html` — the whole site, CSS and JS inline
- `assets/shots/` — 20 gallery screenshots plus one hero image, JPEG, downscaled from 1620x2160
- `gallery.json` — manifest of screenshots, captions and groups
- `.github/workflows/pages.yml` — builds and deploys to Pages on push to `main`
- `.nojekyll` — stops Jekyll processing the asset folder

## Publishing it yourself

1. Create the repo, then push:

    cd /workspace/patientprf-site
    git add -A
    git commit -m "PatientPRF showcase site"
    git branch -M main
    git remote add origin git@github.com:<username>/patientprf.git
    git push -u origin main

2. Repo -> Settings -> Pages -> Source: **GitHub Actions**. The workflow does the rest.
3. Live at `https://<username>.github.io/patientprf/` after the first run.

Because it is a project page it serves from a subpath. All asset references in
`index.html` are relative (`assets/shots/...`), so this works without changes. If you
later move it to a user site at the domain root, or to a custom domain, nothing needs
editing.

## Regenerating

The generator reads original screenshots from `/workspace/epcr/` and rewrites everything
except `.git` and `.github`:

    python3 /workspace/patientprf-site-build.py

To change which screens appear, edit the `GROUPS` list in that script (file, caption,
group). To change the copy, edit `FEATURES`, `STEPS` or the HTML template in the same
file. Do not hand edit `index.html`, `README.md` or `gallery.json`: they are overwritten.

## Notes

- Screenshots in the site are fictional test data.
- The site carries a disclaimer that PatientPRF is a documentation aid, not a
  diagnostic device, and that flags and scores require verification against local
  protocol. Keep that in.
- Total weight is about 1.8 MB, so it loads fine on site wifi.
