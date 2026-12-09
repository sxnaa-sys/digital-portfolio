# Euthenics 2 academic compliance

Reviewed against the two-page STI College Legazpi **My Digital Portfolio** courseware. The instruction PDF remains outside the source and deployment artifact. The assignment is individual, takes place in the pre-finals period, and requires submission through eLMS. This review covers the published Phase 3 portfolio.

| Academic requirement | Implementation location | Verification result | Remaining action |
| --- | --- | --- | --- |
| Use a digital portfolio platform with a public web link | GitHub Pages workflow | Complete. The approved Phase 3 version is published on GitHub Pages. | Submit the verified link through eLMS. |
| Open in a standard browser without accounts or downloads | Static production artifact | Complete. Signed-out browser checks verified direct page access and Selected work anchor refresh. | — |
| Name, profile picture, 100–150-word introduction, program and school | Home and Introduction | Full name, owner-supplied portrait, 36-word hero summary and 119-word academic introduction are present. The BSIT program, year level and school are included. Word counts are tested. | — |
| Background, interests and hobbies, career aspirations, personal strengths | About | Complete for the chosen presentation. Education, location, career goals, strengths and reflection are present. The owner’s interests are covered in Interests Beyond the Classroom. | — |
| Technical and soft skills | Skills | Technical skills are categorized. Problem-solving and teamwork have specific academic examples. | — |
| At least one relevant sample with title, description and demonstrated skills | Projects | Three relevant projects include descriptions, contributions, technologies and skills. The rental case includes an actual vehicle catalog screenshot. Manito Health includes a cropped staff-navigation screenshot from the development build. | An Inventory screenshot and public project-level repository or demo links were not verified. |
| Relevant experience, with internships, volunteer or leadership experience where applicable | Experience and education | Complete for documented academic experience. Development and education are labeled and dated. | Add verified internship, volunteer, or leadership experience if supplied. |
| Achievements, certificates and descriptions where available | Achievements | Partial. Two verified academic project accomplishments are described. | Formal honors and certificates were not supplied. |
| Professional LinkedIn and another contact route | Contact | The LinkedIn URL supplied by the owner, GitHub profile and direct email action are present. | LinkedIn blocked the prior anonymous automated request. Verify access in a regular browser if needed. |
| Tailor to the position chosen for the cover letter and résumé | Home, About, Projects, résumé | The Software Engineer position guides the introduction, selected work and public résumé. | Review the public résumé revision. |
| Professional appearance, legibility, organization and navigation | Site-wide | Semantic headings, sticky navigation, neutral palettes and responsive grids were inspected in both themes. The deployed version passed responsive and keyboard checks. | — |
| High-quality imagery, appropriate language and academic decorum | Site-wide | Authentic project preview, owner-supplied portrait, and proofread project descriptions. The presentation uses restrained motion and backgrounds. | — |
| Test the submitted link in another browser or device | Deployment acceptance | Complete. The published portfolio passed fresh-profile checks in Chromium and Firefox. | Check the link on your own device before submitting. |
| Submit as an individual through eLMS during pre-finals | Course submission | Assignment instructions identified. | Submit the verified link through eLMS. |

## Rubric readiness

- **Content · 40 points.** Three relevant samples, a reflection, a sourced timeline and specific examples support the Software Engineer target. Formal honors and certificates remain possible content gaps.
- **Organization · 30 points.** Seven clearly labeled destinations connect personal background, technical evidence, experience and contact information. The sections keep academic experience and academic accomplishments easy to find.
- **Presentation · 30 points.** The responsive static presentation supports light and dark themes and keyboard use. The approved version passed production checks in Chromium and Firefox.

## Local verification

- The academic introduction measured 119 words and the hero summary measured 36 words. Node.js syntax checks, content and asset tests, and the static production build passed.
- Chromium passed at 320, 375, 390, 768, 1024, 1440, and 1920 px. Checks included all seven anchors and active states, keyboard disclosure and Escape, click-away dismissal, light and dark preferences, persistence, reduced motion, image loading, asset responses, and a clean console.
- The direct email link targets the supplied email address and relies on the visitor’s configured mail application. Navigation and portfolio content also loaded with JavaScript disabled.
- Automated axe checks reported no violations in either theme at 390 and 1440 px. This is a local scan of the portfolio.
- Local Lighthouse scores for performance, accessibility, best practices, and SEO were 97/100/100/100 on mobile and 100/100/100/100 on desktop.
- The production artifact excludes the courseware PDF, original résumé, private checklist, and Manito Health source. The one-page tagged public résumé PDF was reviewed for private contact fields.
- Firefox passed a fresh-profile smoke test at 320, 390, and 1440 px, including the project anchor and refresh. Both screenshot links opened the corresponding WebP in Chromium. The résumé returned a valid PDF.

## Production verification

The Phase 3 portfolio is publicly available at https://sxnaa-sys.github.io/digital-portfolio/. Signed-out Chromium checks passed at 320, 375, 390, 768, 1024, 1440, and 1920 px in light and dark. Firefox passed at 320, 390, and 1440 px, including project-anchor reload. The portrait and both project screenshots loaded. The public résumé returned a valid PDF. The site itself opened as HTML without authentication or any download. GitHub profile access returned HTTP 200. The supplied LinkedIn URL remains in Contact and the automated LinkedIn request returned HTTP 999.

Live Lighthouse scored 97/100/100/100 on mobile and 100/100/100/100 on desktop for performance, accessibility, best practices, and SEO, respectively.

[GitHub Pages deployment run](https://github.com/sxnaa-sys/digital-portfolio/actions/runs/48205520608)
