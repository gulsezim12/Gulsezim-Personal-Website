# Gulsezim — My Little World
Task 07 corrected release (iteration 2). Static personal portfolio for Software Engineering TSIS #01. English, Russian and Kazakh; no framework or server dependencies.

## Preview
Open index.html directly in a browser, or run `python -m http.server 8000` from this directory and open http://localhost:8000. Stop with Ctrl+C. No package installation is required.

## Files
- index.html and seven section HTML pages: semantic English fallback and page navigation
- styles.css: responsive design and original decoration
- translations.js: three complete translation dictionaries
- script.js: language, navigation and image fallback
- assets/profile.jpg: portrait supplied by the website owner for public display
- docs/: editable design diagrams
- AGENTS.md: scope and review rules

## Architecture and language
Eight independently navigable HTML pages share CSS, JavaScript and translation dictionaries. Language selection updates the current URL, internal links and localStorage when available. The URL supports direct language-specific links. See docs/component.mmd and docs/use-case.mmd.

## Deployment
Upload all eight HTML pages, styles.css, script.js, translations.js and assets/ to the InfinityFree domain's htdocs directory. Enable and verify HTTPS, then test the public URL. Do not upload private evidence, submission files, passwords or `.git`. No hosting deployment has been performed in this revised release.

## Limitations
Some historical project sources are unavailable. The manga project uses the owner-provided GitHub URL. External link access requires verification. FBIS is shown as an abbreviation. The GitHub and LinkedIn profiles and Outlook web compose link are supplied by the owner; external reachability, sign-in requirements and email delivery require manual verification. Browser preference storage is optional. English remains readable without JavaScript; mobile navigation is exposed without JavaScript. Human translation review, additional browsers, teacher checkpoints and hosted tests remain pending.

## Assets and licenses
Portrait supplied by the owner, who requested its publication. No external images, font downloads, trackers or third-party libraries are used. System fonts and original CSS decorations only. Do not redistribute the portrait independently without permission. Site source is submitted for educational assessment; no open-source license is asserted.
## Live Website

https://gulsezim-mylittleworld.freedev.app

## Deployment

- Hosting provider: InfinityFree
- Hosting type: Free hosting and subdomain
- Launch date: December 1, 2026
- Release version: v1.1.0
- Last content update: December 2, 2026
- Supported languages: Kazakh, Russian and English

## Version 1.1.0 Improvements

- Expanded hobbies and musical interests.
- Added guitar playing, manga and manhwa.
- Added art school and online school experience.
- Expanded academic and career plans.
- Added three academic software projects.
- Updated content in all three languages.
- Preserved the original design and architecture.