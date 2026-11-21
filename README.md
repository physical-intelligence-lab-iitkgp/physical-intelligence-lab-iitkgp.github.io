# Physical Intelligence Lab — two-page website

## Structure

- `index.html` — cinematic landing page. The lab film plays muted in an ambient infinite loop. Clicking the film or its replay button restarts it with sound and plays it once; it then freezes on the final frame. Clicking again replays it once more.
- `lab.html` — the main information page with About, Research, Equipment, DIY Projects, Publications, People and Contact.
- `assets/videos/pilab-full-stack-film.mp4` — web-optimised approximately 43-second PILab film.
- `assets/videos/custom-servo-demo.mp4` — the supplied 62-second DC motor servo demonstration embedded in the featured project card.
- `assets/css/pilab.css` and `assets/js/` — shared styles and scripts.

## Preview locally

Keep the folder structure intact. Open `index.html` in a browser, or serve the folder with a local static server. All video assets are local; Google Fonts require an internet connection, with system-font fallbacks available.

## Publish with GitHub Pages

1. Create a public GitHub repository for the website.
2. Upload the contents of this folder (not the enclosing folder itself) to the repository root.
3. In repository Settings → Pages, choose deploy from the `main` branch and `/ (root)`.
4. GitHub Pages will publish `index.html` as the homepage. `lab.html` is the second page.

All links and asset paths are relative, so the site also works when hosted under a repository subpath.

## Editing content

- Edit homepage copy in `index.html`.
- Edit detailed lab sections in `lab.html`.
- Add images to `assets/images/` and project videos/design links under the relevant project card.
- Equipment filters work with the `data-category` values in `lab.html`.

## Video interaction

The landing film is the revised typography-safe ~43-second cut and starts as a muted autoplay loop for browsers' autoplay rules. A user click explicitly requests one full playback with audio. When playback ends, the browser retains the final frame. A further click restarts the one-shot playback. When reduced-motion is enabled, the poster is shown and autoplay is disabled.

## Notes

The first equipment inventory is an initial list, not a complete procurement register. Replace placeholder publication and profile links with verified URLs before public launch. Review permissions for any third-party footage before publication.


## Equipment and student directory

The Explore the Lab page presents the NVIDIA DGX Spark and Bambu Lab A1 as standalone anchor platforms. Other electronics, actuation, sensing, mechanical and power resources are grouped into workshop subsystems rather than individual procurement line items. The wording notes that some supporting hardware is still being added.

Current-student cards are grouped into Master’s, BTP and Ph.D. cohorts. Replace the transparent “profiles to be added” placeholders with student names, research areas, year and optional profile links when those details are ready to publish.

The lab contact email is explicitly displayed as `homagni.saha@atdc.iitkgp.ac.in`.
