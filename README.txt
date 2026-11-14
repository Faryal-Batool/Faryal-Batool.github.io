Faryal Batool Website — v7 editable structure

Main files
----------
index.html
styles.css
script.js

Assets
------
assets/images/
assets/media/

Research demonstrations
-----------------------
The thesis comparison uses these supplied assets directly:
assets/images/Diffusion_top_view_inference.gif (Planner 01, top-view trained)
assets/images/Diffusion_top_view_inference_with_fpv_planning.gif (Planner 02, FPV trained)
Both planners are evaluated using top-view observations. The replacement GIFs are animated: Planner 01 has 40 frames and Planner 02 has 70 frames. Static poster frames support reduced-motion preferences.

Course-project GIFs are linked directly from assets/images/. The Pause
demonstrations button pauses videos and shows the existing static GIF previews.
Reduced-motion preferences select those previews and disable video autoplay.

Local preview
-------------
This is a buildless static website. Serve this folder with a local HTTP server
and open index.html. No dependency installation or build step is required.

Pending asset
-------------
No CV PDF was supplied or found in this repository. Add the latest CV before
adding a Download CV link next to View research.

Validation (15 November 2026)
-----------------------------
The buildless site served successfully in Chrome at 1440, 1024, 768, 390, and
320 pixel widths with no horizontal overflow. The planner images are side by
side on desktop and stacked on mobile; all 20 local asset URLs returned 200.
Navigation targets, keyboard menus, media controls, reduced-motion behaviour,
and content/navigation with JavaScript disabled passed browser checks.

The homepage introduction and Research Contribution paragraph were compared
with the original repository version and remain unchanged. All eight publication
titles and author lists, five course-project descriptions, and original links
were preserved. Thesis metrics, planner labels, AgenticDiffusion content, and
vertical-bar separators passed content checks. No browser script errors or
failed local asset requests were observed.

External HTTP checks reached 28 of 30 unique links. The HumanDiffusion DOI
redirected to ACM, which returned 403 to automated requests; LinkedIn returned
405 to the HEAD request. These two destinations require a manual browser check.
No replacement URLs were invented.

The largest video, industrial_immersion.mp4, was reduced from 39.5 MB to 10.4 MB
at its original 1280 x 720 resolution, duration, and frame count. Audio was copied
unchanged. Visual still comparison and a 0.995 full-video SSIM score were used
to check quality. Other existing GIFs and the two supplied thesis files were
preserved. Leadership & Outreach was removed at the owner's request.

Publishing with GitHub Pages
----------------------------
1. Upload the CONTENTS of this folder to your GitHub Pages repository.
2. index.html must remain in the repository root.
3. Keep styles.css, script.js and the assets folder beside index.html.
4. In GitHub: Settings -> Pages -> Deploy from a branch -> main -> /(root).

Editing
-------
Text and links: index.html
Typography/layout/design: styles.css
Small interactive behavior: script.js
Images: assets/images/
Videos/GIFs: assets/media/
