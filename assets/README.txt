HOW TO ADD YOUR OWN IMAGES AND VIDEO
====================================
Nothing needs editing in the HTML: drop a file in the right folder with the
exact name below and it replaces the placeholder on that page.
For text, and for pictures with any file name, see EDITING.md (top folder) and
the files in the content folder.

Front-page background video (looping, silent, ideally under 8 MB):
  assets/video/landing-loop.mp4
  assets/video/landing-poster.jpg   (optional still shown while it loads)

Motor-arm oscillation video (the first thing on the Rigid motor arm page):
  assets/video/motor-arm-oscillation.mp4

Project covers (shown on the Projects page):
  assets/img/camera-mount-cover.jpg
  assets/img/motor-arm-cover.jpg
  assets/img/drone-cover.jpg
  assets/img/jukebox-cover.jpg      (already added from the wiring photo)
  assets/img/research-cover.jpg
  assets/img/ooa-cover.jpg          (out-of-autoclave research)

Project galleries (numbered; add as many as the page has slots for):
  assets/img/camera-mount-1.jpg ... camera-mount-6.jpg
  assets/img/motor-arm-1.jpg ... motor-arm-6.jpg
  assets/img/jukebox-1.jpg ... jukebox-6.jpg
  assets/img/research-1.jpg ... research-4.jpg
  assets/img/ooa-1.jpg ... ooa-3.jpg       (out-of-autoclave research)
  assets/img/mold-print-1.jpg, mold-print-2.jpg   (injection mold: printed case, machined parts)

Drone engineering drawings (21 sheets, already added as JPG, numbered with two digits):
  assets/img/drone-dwg-01.jpg ... drone-dwg-21.jpg
Drone exploded-view video: assets/video/drone-exploded.mp4 (+ drone-exploded.jpg poster)

About-page portrait (shown as a polaroid) and the "in pictures" frames
(the list of frames is in content/about.md, so you can add more):
  assets/img/portrait.jpg
  assets/img/about-1.jpg ... about-6.jpg

Résumé (put it in the top folder, next to index.html):
  resume.pdf
  assets/img/resume-preview.jpg   (the picture of page 1 shown on the Résumé page.
                                   Ask for a new one whenever you change resume.pdf.)
  Then change "resumeUpdated" at the top of assets/js/site.js to the new month.

Optional: the full research essay as a PDF:
  assets/docs/extended-essay.pdf

Tips
- Resize photos to about 2000 px on the long side and keep each under 500 KB.
- To check placeholder paths while editing, open any page with ?edit added
  to the address, for example projects.html?edit
- Keep home addresses, passwords and keys out of this repository. (Your phone number appears only inside your résumé, which is your choice.)
