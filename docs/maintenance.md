# Maintenance

## Content

- Keep shared facts, dates, roles, project statuses and public evidence links in `src/content/profile.ts`; maintain equivalent English, Polish and Ukrainian copy in the locale files.
- Add project and experience IDs in `types.ts`, facts in `profile.ts`, and accompanying copy in each locale. Use case studies for technical work and short progress highlights for personal development.
- Use only confirmed achievements and dates. Employment dates include the previous Junior role at Dentons, not an inferred promotion date. The EPAM start date is approximate.
- Keep employer projects high-level; exclude internal data, code, links, screenshots, and unverified metrics. Only link confirmed public evidence. Contact remains GitHub-only.

## Review and deployment

Run the four validation commands in the README. Check desktop, narrow/mobile and A4 print layouts when changing presentation or content. Review translated wording, keyboard navigation and disclosures where relevant; automated checks are not a full accessibility audit.

Record current validation in the pull request rather than accumulating historical logs or screenshots in the source tree. Historical reviews remain in Git history. Do not commit generated PDFs or build outputs.

Pull requests are validated without deploying. The Actions review artifact contains the static site for 14 days. To preview it locally, extract the contents of the artifact into `preview/CV-Portfolio/` and serve `preview/` using `python3 -m http.server 8080 --directory preview`. Open `http://localhost:8080/CV-Portfolio/`. Only successful builds on `main` deploy to GitHub Pages.
