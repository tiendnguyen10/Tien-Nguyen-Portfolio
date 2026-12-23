# Tien Nguyen: Portfolio Website

Plain HTML, CSS and JavaScript. There is nothing to install or build.

## What is where

```
tien-portfolio/
├── index.html               Landing page
├── about.html               About Me
├── resume.html              Resume (skills, tools, experience, education, certifications)
├── projects.html            Projects
├── project-portfolio.html   Case study: Personal Portfolio Website
├── project-wedding.html     Case study: Wedding Invitation Website
├── css/style.css            All styling. Colors and fonts are variables at the top
├── js/
│   ├── data.js              YOUR CONTENT: the file you will edit most
│   ├── layout.js            Header, menu, footer
│   ├── resume.js            Carousel, timeline, certifications
│   ├── projects.js          Project cards
│   └── case-study.js        Case study template
└── assets/
    ├── brand/  decor/  photos/  logos/  tools/
    ├── icons/  certificates/  projects/
    └── resume/Tien-Nguyen-Resume.pdf
```

## Updating content

| To change | Do this |
|---|---|
| Resume PDF | Replace `assets/resume/Tien-Nguyen-Resume.pdf`, keeping the same file name |
| Any image | Replace the file in `assets/`, keeping the same name. For a new name or type, also update its path in `js/data.js` or the page |
| About Me text | Edit `about.html`. Text inside `<strong>` is pink |
| Skills, tools, jobs, studies, certifications | Edit the matching list in `js/data.js` |
| University, dates and degree | Edit the Education section in `resume.html` |
| Colors | Edit section 1 at the top of `css/style.css` |
| Portfolio link on its case study | Change `portfolioUrl` at the top of `js/data.js` |

If an image is missing, the page shows a dashed box naming the file it needs.

### Add a tool

Put the logo in `assets/tools/`, then add a line to `TOOLS`:

```js
{ name: "Figma", logo: "assets/tools/figma.webp" },
```

### Add a certification

Put the image in `assets/certificates/`, then add a block to `CERTIFICATIONS`:

```js
{ date: "January 2027", title: "Certificate name", issuer: "Issuer",
  image: "assets/certificates/file-name.webp",
  text: "One or two sentences about it." },
```

### Add a project

1. Put its picture in `assets/projects/`.
2. Add a block to `PROJECTS` in `js/data.js`.
3. For a case study, copy the `wedding: { ... }` block in `CASE_STUDIES`, rename it (for example `budget`) and change the text.
4. Copy `project-wedding.html` to `project-budget.html`. In the copy, change the title, the description and `data-case="wedding"` to `data-case="budget"`.
5. Set the project's `link` to `project-budget.html`.

## Publishing with GitHub Pages

Live address: https://tiendnguyen10.github.io/Tien-Nguyen-Portfolio/

First time only: open **Settings → Pages**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, and save.

To change something later, open the file on GitHub, click the pencil, edit, and choose **Commit changes**. To replace an image or the resume, open its folder and use **Add file → Upload files** with the same file name. The website updates a minute or two after each commit. Browsers may keep showing an old copy for about 10 minutes.

If you change a file in `js/` or `css/`, also raise the number in `?v=2` (to `?v=3`, and so on) in all six `.html` files. That makes every browser load the new version.

## Artwork to replace with originals

These were cut from the 1366px mockups. They match the design but look slightly soft on high-resolution screens. Export them from Canva at 2x or larger, with a transparent background where noted, then replace the files.

| Folder | Files | Transparent |
|---|---|---|
| `assets/brand/` | TN butterfly logo | Yes |
| `assets/photos/` | `about`, `graduation` | No |
| `assets/projects/` | Laptop illustration, wedding invitation preview | No |
| `assets/decor/` | Three cherry blossom branches, four botanical corners, footer ornament | Yes |
| `assets/logos/` | CU Denver, AANAPISI | Yes |
| `assets/tools/` | All twelve tool logos | Yes |
| `assets/icons/` | Skill, impact, feature, process and overview icons | Yes |

The landing portrait and butterfly frame came from a 2x screenshot. The Spectrum logo, Spectrum photos, ambassador photo and certificates came from original files, so none of these need replacing.

## Fonts

Loaded from Google Fonts: Noto Serif, Gantari, Tinos and Copse. Gantari and Copse are close matches for the Canva fonts, not the same ones. The gold TIEN NGUYEN lettering is a vector tracing of your design.
