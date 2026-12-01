# Agent instructions
Scope: TSIS #01 personal website. Preserve genuine owner-approved facts, original pastel visual identity, static architecture, and all three languages. No database, registration, tracking, fake links, private identifiers, grades or fabricated achievements. Do not publish secrets or evidence folders. Do not change the portrait or contact details without owner approval.

## Requirements baseline
FR-01 introduction; FR-02 language selection; FR-03 complete translations; FR-04 education; FR-05 subjects and learning; FR-06 hobbies and achievements; FR-07 skills and practical evidence; FR-08 career plans; FR-09 safe contact; FR-10 privacy; FR-11 navigation; FR-12 accessible mobile navigation; FR-13 portfolio cards; FR-14 language preference.
NFR-01 responsive 320–1920px; NFR-02 keyboard and alt text; NFR-03 normal text contrast 4.5:1; NFR-04 target Lighthouse performance >=80; NFR-05 HTTPS; NFR-06 privacy; NFR-07 Chrome/Edge/Firefox; NFR-08 maintainable files; NFR-09 consistent design; NFR-10 InfinityFree; NFR-11 UTF-8 and correct characters; NFR-12 originality.

## Architecture
Eight static HTML pages share styles.css, script.js, translations.js and the local portrait. Preserve URL language parameters, optional localStorage and the GitHub, LinkedIn and Outlook links.

## Conventions
Semantic HTML, CSS variables, vanilla JavaScript, textContent for translation, matching dictionary keys, relative asset paths. Prefer minimal focused changes. Keep English HTML fallback. Handle invalid or unavailable browser storage. Respect reduced motion.

## Verification
Run `node --check script.js` and `node --check translations.js` if Node is available. Preview using a local HTTP server. Check all internal anchors, portrait, translated labels and metadata, keyboard, mobile menu, storage failure and widths 320–1920. Verify external links and HTTPS after deployment. Record actual evidence; never claim a test passed without execution. Owner approval required for public content and release.
