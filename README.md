# Physical Intelligence Lab — website

## Structure

- `index.html` — cinematic landing page. The lab film plays muted in an ambient infinite loop. Clicking the film or its replay button restarts it with sound and plays it once; it then freezes on the final frame. Clicking again replays it once more.
- `lab.html` — the main information page with About, Research, Equipment, DIY Projects, Publications, People and Contact.
- `bldc-joint-v1.html` — a dedicated build article for the BLDC Robot Joint V1.
- `assets/videos/pilab-full-stack-film.mp4` — web-optimised approximately 43-second PILab film.
- `assets/videos/bldc-joint-v1.mp4` — the 63-second BLDC Robot Joint V1 demonstration.
- `assets/images/bldc-joint-v1-poster.jpg` — poster frame for the BLDC joint video.
- `assets/videos/custom-servo-demo.mp4` — the supplied 62-second DC motor servo demonstration embedded in the featured project card.
- `assets/videos/sawyer-manipulation-demo.mp4` — selected robot-arm manipulation footage.
- `assets/videos/buggy-platform-demo.mp4` — selected footage of a buggy-style mobile platform.
- `assets/videos/microduck-sim-to-real.mp4` — selected split-screen simulation/physical-robot footage; visible Pollen Robotics branding is retained.
- `assets/css/pilab.css` and `assets/js/` — shared styles and scripts.

## Preview locally

Keep the folder structure intact. Open `index.html` in a browser, or serve the folder with a local static server. All video assets are local; Google Fonts require an internet connection, with system-font fallbacks available.

## Publish with GitHub Pages

1. Create a public GitHub repository for the website.
2. Upload the contents of this folder (not the enclosing folder itself) to the repository root.
3. In repository Settings → Pages, choose deploy from the `main` branch and `/ (root)`.
4. GitHub Pages will publish `index.html` as the homepage. `lab.html` is the main lab information page; `bldc-joint-v1.html` is a dedicated project article linked from the DIY Projects section and homepage spotlight.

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


## v6 content update

- Homepage film: three selected clips are inserted into the robot-motion sequence: robot-arm manipulation, a buggy-style mobile platform, and a simulation-to-physical-robot demonstration. The original film soundtrack and end card are retained.
- Rolling Ph.D. admissions banner links to the official IIT Kharagpur page: https://www.iitkgp.ac.in/rolling-phd-admission.
- Publications: 20 Google Scholar-listed works supplied by the lab lead are grouped into journal articles, conference/workshop papers, and other scholarly outputs. Supplied citation counts are labelled as a snapshot and may change.
- Teaching: seven unique course codes/titles are listed for Autumn 2026–2027; student hours and workload details are intentionally omitted.
- Current students: BTP student Ajsal Ali and Ph.D. student Sukanya Saha are listed with supplied programme/research details. Master’s cohort remains ready for future entries.
- `my_buggy2.mp4` was not present at the supplied mounted path during this build and is therefore not included.


## BLDC Robot Joint V1 addition

- Added a featured BLDC actuator project card to `lab.html` with an embedded demonstration and a link to `bldc-joint-v1.html`.
- Added a homepage spotlight for the latest BLDC joint build.
- Added the supplied 720p demonstration video and a poster frame under `assets/`.
- The article documents only the implementation and behaviours shown in the supplied demonstration: RIDEN 5010 360KV outrunner, 3D-printed 5:1 planetary stage, ESP32 with SimpleFOC, two IBT-2 half-bridges configured as a three-phase inverter, AS5600 magnetic encoder, ACS712 current sensing on two phases, serial setpoint position control and impedance/spring mode.
- The 125:1 stacked planetary transmission is described as a next-iteration direction, not as a completed V1 result. CAD, firmware and wiring download links are not advertised until the release package is ready.
