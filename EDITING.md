# How to edit this site

Everything is plain files. Edit them on github.com and the site updates about a minute after you save ("Commit changes").
Changes go straight to the `main` branch.

## Add a picture or video

1. In the repository, open the `assets` folder, then `img` (or `video`).
2. Click **Add file → Upload files**, drag your file in, then **Commit changes**.
3. Make the picture show up in one of two ways:
   - **Named slots:** if the page already has a grey placeholder, upload your file with exactly the name in `assets/README.txt` (for example `about-3.jpg`). It replaces the placeholder.
   - **Anywhere you like:** in a content file (below), write `![Your caption](assets/img/my-file.jpg)` on its own line.

Tips: use JPG, about 2000 px on the long side, under 500 KB (phone photos are often 4 MB+; shrink them first, for example at squoosh.app). Videos: MP4, under about 8 MB. Name files with lowercase letters, numbers and dashes, no spaces.

Click any picture on the site to zoom it.

## Write or change text

The text you will want to change often lives in the `content` folder, one file per page:

| File | Page |
| --- | --- |
| `content/about.md` | About me: hobbies, story, portrait caption, "In pictures" |
| `content/projects.md` | The short pop-up text for each project on the Projects page (card titles and dates are in `projects.html`) |
| `content/camera-mount.md` | 3D-printed camera mount |
| `content/motor-arm.md` | Rigid motor mount for thrust testing |
| `content/drone.md` | Post-disaster visual drone |
| `content/jukebox.md` | NFC disk jukebox |
| `content/injection-mold.md` | CNC injection mold |
| `content/ooa.md` | Out-of-autoclave composites |
| `content/textile-glucose.md` | Chemical recycling of cotton waste (textile research) |
| `content/internships.md` | Internships page |

Open a file and click the pencil icon. Each file is split into parts:

```
## results
// This line is a note to myself. It is not shown.
The thrust readings were noisy until I added the concrete base.

![Test run](assets/img/motor-arm-test.jpg)
```

- `## results` names the spot on the page. Keep those lines as they are.
- Blank line = new paragraph. `**bold**`, `*italic*`, `[link text](https://...)`, `- ` for bullets, `### ` for a small heading.
- A picture line: `![Caption](assets/img/file.jpg)`. Two or more in a row make a gallery. A `.mp4` path works too. On the About page's "photos" part, `![Photography](a.jpg | b.jpg | c.jpg)` makes one tile cycle through the pictures, and `![Cooking](a.jpg + b.jpg)` shows two side by side. Add `#replay=2` after a `.mp4` path (`![Gymnastics](clip.mp4#replay=2)`) to make it play silently on its own, all the way through, and start again 2 seconds after it ends.
- Put equations or code between two lines that contain only three backticks.
- A part left empty keeps showing its **ADD** reminder on the page. Every project file also has a `## more` part for anything extra at the bottom.

## Change anything else

Headings, tables, calculations and the drawing index are in the `.html` files. Open one, click the pencil, press Ctrl+F (Cmd+F on Mac) to find the words you want to change, edit them and commit.

- Email, LinkedIn and "résumé last updated" are at the top of `assets/js/site.js`.
- Colors and fonts are at the top of `assets/css/style.css`.
- Résumé: upload a new `resume.pdf`, change `resumeUpdated` in `assets/js/site.js`, and replace `assets/img/resume-preview.jpg` with a picture of page 1.

## If something breaks

Open the file, click **History**, find the last good version, and restore it. Nothing is lost.

Keep home addresses, passwords and keys out of this repository.
