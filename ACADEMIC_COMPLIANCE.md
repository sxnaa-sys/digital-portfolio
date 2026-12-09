# Euthenics 2 academic compliance

Reviewed against the two-page STI College Legazpi **My Digital Portfolio** courseware. The instruction PDF remains outside the source and deployment artifact. The assignment is individual, takes place in the pre-finals period, and requires submission through eLMS.

| Academic requirement | Implementation location | Verification result | Remaining action |
| --- | --- | --- | --- |
| Use a digital portfolio platform with a public web link | GitHub Pages workflow | Published on GitHub Pages and verified with an anonymous browser visit. | Submit the verified URL through eLMS. |
| Open in a standard browser without accounts or downloads | Static production artifact | Verified anonymous production page access, including refresh at the Projects anchor. | — |
| Name, profile picture, 100–150-word introduction, program and school | Home | Full name, profile initials, introduction, BSIT program, year level and school are present. Introduction length is checked by the build tests. | Replace the initials with an approved photo. |
| Background, interests and hobbies, career aspirations, personal strengths | About | Education, location, technical interests, career goals, strengths and reflection are present. | Add genuine personal hobbies if supplied. |
| Technical and soft skills | Skills | Technical skills are categorized. Problem-solving and teamwork have specific academic examples. | — |
| At least one relevant sample with title, description and demonstrated skills | Projects | Three relevant projects include descriptions, contributions, technologies and skills. An authentic vehicle catalog screenshot accompanies the rental capstone. | Confirm screenshot publication rights. Add other approved project screenshots if available. |
| Relevant experience, with internships, volunteer or leadership experience where applicable | Experience and education | Academic development and education are labeled and dated. | Add any additional verified experience if supplied. |
| Achievements, certificates and descriptions where available | Achievements | Two verified academic project accomplishments are described. | Provide evidence for any formal awards or certificates. |
| Professional LinkedIn and another contact route | Contact | Profile URL from the local LinkedIn export, GitHub profile and direct email action are present. | LinkedIn blocked the anonymous automated check with HTTP 999. Confirm the profile in a regular browser. |
| Tailor to the position chosen for the cover letter and résumé | Home, About, Projects, résumé | The Software Engineer position guides the introduction, selected work and public résumé. | Review the public résumé revision. |
| Professional appearance, legibility, organization and navigation | Site-wide | Semantic headings, sticky navigation, neutral palettes and responsive grids are implemented. | Repeat on the deployed site. |
| High-quality imagery, appropriate language and academic decorum | Site-wide | Authentic project preview, initials graphic, and proofread project descriptions. No decorative animations or backgrounds interfere with reading. | Add a professional photo when approved. |
| Test the submitted link in another browser or device | Deployment acceptance | Verified the live URL in fresh Chromium and Firefox sessions. | Open the link on your own device before submitting. |
| Submit as an individual through eLMS during pre-finals | Course submission | Assignment instructions identified. | Submit the verified link through eLMS. |

## Rubric readiness

- **Content · 40 points.** Three relevant samples, a reflection, a sourced timeline and specific examples support the Software Engineer target. The photo, hobbies and formal achievements remain possible content gaps.
- **Organization · 30 points.** Seven clearly labeled destinations connect personal background, technical evidence, experience and contact information. The sections keep academic experience and academic accomplishments easy to find.
- **Presentation · 30 points.** The responsive static presentation supports light and dark themes and keyboard use. Public accessibility was verified in Chromium and Firefox. The student can repeat the final link check before submission.

## Local verification

- Introduction length measured at 119 words. Node.js syntax checks, content and asset tests, and the static production build passed.
- Chromium passed at 320, 375, 390, 768, 1024, 1440, and 1920 px. Checks included all seven anchors and active states, keyboard disclosure and Escape, click-away dismissal, light and dark preferences, persistence, reduced motion, image loading, asset responses, and a clean console.
- The direct email link targets the supplied email address and relies on the visitor’s configured mail application. Navigation and portfolio content also loaded with JavaScript disabled.
- Automated axe checks reported no violations in either theme at 390 and 1440 px. This is a local scan of the portfolio.
- Lighthouse mobile measured Performance 98, Accessibility 100, Best Practices 100, and SEO 100. Desktop measured 100 in all four categories. Scores are from the local production build.
- The production artifact excludes the courseware PDF, original résumé, private checklist, and Manito Health source. The one-page tagged public résumé PDF was reviewed for private contact fields.
- Firefox passed a fresh-profile smoke test at 320, 390, and 1440 px, including the project anchor and refresh.

## Production verification

Published at https://sxnaa-sys.github.io/digital-portfolio/. Anonymous Chromium checks passed at 390 and 1440 px, covering the page, local assets, canonical metadata, and anchor refresh. Firefox checks passed at 320, 390, and 1440 px.
