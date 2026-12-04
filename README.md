# Sathsara Ranasooriya - Analyst Portfolio

Live portfolio: https://sathsararns.github.io/portfolio/

A Next.js portfolio featuring financial reporting, customer analytics and supporting application projects:

- [Budget vs Actual Performance Analysis](https://sathsararns.github.io/portfolio/projects/budget-vs-actual/): Power BI budget monitoring, variance analysis and YTD financial reporting.

- [WedaHub](https://sathsararns.github.io/portfolio/projects/wedahub/): service booking with an AI assistant.
- [Opsyntra](https://sathsararns.github.io/portfolio/projects/opsyntra/): customer churn prediction and streaming analytics.
- [Voya AI](https://sathsararns.github.io/portfolio/projects/voya/): document-backed travel planning for Sri Lanka.

Built with Next.js, React, TypeScript and Tailwind CSS. Inter is served locally. GitHub Actions builds and publishes a static export to
GitHub Pages.

## Local development

Use Node.js 22 and npm:

```powershell
npm ci
npm run dev
```

Open http://localhost:3000. Development files are cached in `.next-dev/` so a
production build can run alongside the development server.

The contact form uses these browser-facing EmailJS settings in a local `.env`:

```text
NEXT_PUBLIC_EMAIL_JS_SERVICE_ID=your-service-id
NEXT_PUBLIC_EMAIL_JS_TEMPLATE_ID=your-template-id
NEXT_PUBLIC_EMAIL_JS_USER_ID=your-public-key
```

## Production and future updates

```powershell
$env:NEXT_PUBLIC_BASE_PATH="/portfolio"
npm run build
Remove-Item Env:NEXT_PUBLIC_BASE_PATH
```

The build emits `out/`, including the sitemap. Push source changes to `master` to
rebuild and deploy automatically. `next start` does not serve this static export.

See [DEPLOYMENT.md](DEPLOYMENT.md) for hosting details and [SEO.md](SEO.md) for
metadata, sitemap and Google Search Console setup.

## Image and loading performance

`npm run dev` and `npm run build` first run `npm run optimize:images`. Sharp generates
responsive, content-hashed WebP variants for active projects in `public/optimized/`
and updates `data/images.generated.json`. Generated image files are ignored by Git
and rebuilt automatically in GitHub Actions. Keep the original photos and screenshots
in `public/`; new or replaced images are processed on the next development/build run.

The page selects image sizes with `srcset`, reserves image dimensions and lazy-loads
offscreen images. The hero uses the original profile photograph with responsive WebP delivery;
project numerical results retain their saved-model context. Gallery viewers request the
selected screenshot on demand and support arrow keys, Escape and an optional slideshow.

## CV download

The original CV PDF is served directly from `public/cv/Sathsara_Ranasooriya_CV.pdf`.
The profile, contact and menu links download that file without converting or
compressing it. Replace this PDF and deploy to update the CV.

## Design and content

The Royal Blue and White analyst design uses centralized tokens in
`styles/globals.css`, a shared header/footer, and reusable components in
`components/ui/`. It respects reduced motion and uses native controls and dialogs.

- `data/analyst-portfolio.data.ts`: case-study summaries, clearly labeled next-step recommendations, and grouped existing skills.
- `data/project-details.data.ts`: original detailed project evidence, available in each case study.
- `data/projects.data.ts`: active projects, original screenshots, and repository links.
- `public/fonts/inter/`: locally hosted Inter font and license.
- `public/icons/tools/`: selected Devicon tool logos and license.

Only existing qualifications, experience, skills, and saved project results are presented.

## Analyst portfolio content

Budget vs Actual leads the financial BI work, with Opsyntra as the second featured analytics case study. WedaHub and Voya AI are presented as
supporting application projects, with the team context and contribution stated.
Business Analyst responsibilities, part-time status and the two Coursera training
entries come from the supplied CV. Power BI, Power Query, DAX and financial variance analysis are supported by the supplied Budget vs Actual project. Excel is identified as its data source, without claiming advanced Excel expertise. The existing PDF remains unchanged until a revised CV is supplied.

Core analysis and business analysis skills are visible first. The complete existing
engineering toolkit remains available in an expandable section. Original detailed
project evidence, screenshots and diagrams remain available on project pages.

## Motion

`components/ui/motion-effects.tsx` adds one-time scroll reveals with the native Web Animations API and IntersectionObserver. Entrances animate opacity and transforms without hiding server-rendered content, changing layout, or delaying the primary heading and photograph. Reduced-motion settings disable reveals and cancel active animations immediately. Keyboard focus cancels any animation on the focused content. CSS hover feedback is limited to fine pointers. No animation dependency is added.

Motion includes directional section entrances, staggered project details and tool lists, one-time timeline/award reveals, screenshot zoom, disclosure/lightbox entrances, mobile navigation staggering and a scroll-progress indicator. The header identity displays the name only.
