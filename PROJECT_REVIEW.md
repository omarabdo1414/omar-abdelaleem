# Portfolio project review

The portfolio has the right sections for a recruiter or client to evaluate your work. The immediate priority is getting a clean production build. After that, fix the project catalog and contact form so visitors can reliably see your work and reach you.

## What is good

- **Clear visitor paths.** The home page introduces you and links directly to your work. Projects, About, Contact, and CV have dedicated routes, and the CV has a direct PDF download. [Home](src/app/(site)/page.tsx) · [CV](src/app/(site)/cv/page.tsx)
- **A useful structure for browsing projects.** The catalog has technology tags, responsive layouts, a dedicated empty state, and filter buttons that expose their selected state with `aria-pressed`. The filter function is already separate from the UI, which makes it easy to test. [Project grid](src/components/projects/ProjectGrid.tsx) · [Filter controls](src/components/projects/SideNav.tsx) · [Filter logic](src/lib/projectFilters.ts)
- **A solid technical baseline.** The repository has a committed npm lockfile, strict TypeScript, shared theme tokens, support for the system color scheme, and optimized image components. The contact section also has labeled inputs, submission feedback, and a direct email link. [TypeScript configuration](tsconfig.json) · [Global styles](src/app/globals.css) · [Site layout](src/app/(site)/layout.tsx) · [Contact section](src/components/landing/ContactSection.tsx)

## What needs to change first

### 1. Restore the production build and lint checks

- **Fix the custom 404.** The production build compiles and type-checks, then fails during prerendering reported under `/about`. The error points to the 404 input's `onKeyDown` handler inside a server-rendered component. The handler also sends visitors to `/search`, which has no route. Remove the search field and link directly to Home, Projects, and Contact. Replace the example support email with the `/contact` link. [404 page](src/app/(site)/not-found.tsx)
- **Fix the theme switch's lint error.** ESLint rejects the synchronous `setMounted(true)` in an effect. Simplify the switch so its first render is stable and the toggle still reflects the resolved theme after hydration. Delete the two unused filter variables flagged by ESLint. Add build, lint, and type checking to CI once the checks pass locally. [Theme switch](src/app/(site)/_components/ThemeSwitch.tsx) · [Filter logic](src/lib/projectFilters.ts) · [Scripts](package.json)
- **Include the new image when committing the in-progress card edit.** The current home card imports `Tashkeel.png`, which exists locally as an untracked file. A checkout containing that import also needs the image. Confirm that it belongs to the LMS entry, since the two project views currently use different screenshots for that record. [Home project card](src/app/(site)/_components/ProjectCard.tsx) · [Catalog project card](src/components/projects/ProjectCard.tsx)

### 2. Make the contact form ready for public use

- **Validate and protect submissions on the server.** Add required-field, email, and length checks in the server action. Use a plain-text email body or escape user content before embedding it in HTML. Add rate limiting to manage unsolicited submissions and protect email quota. Mirror the field rules in the UI and make success and error feedback available to screen readers. [Email action](src/lib/resend.ts) · [Contact form](src/components/landing/ContactSection.tsx)
- **Make email setup explicit.** The action constructs the email client at module load using `RESEND_API_KEY` and hard-codes the sender and recipient. Initialize the client after checking configuration, document the required environment variables, and configure the production sender and recipient. Verify delivery end to end with the deployed configuration. [Email action](src/lib/resend.ts) · [Setup instructions](README.md)

### 3. Fix the project catalog's data and actions

- **Repair filters and link behavior.** The HTML/CSS filter lowercases tags and then compares them with uppercase values. It returns zero matches even though five projects carry HTML5 or CSS3 tags. The catalog also renders Live Demo links with empty URLs and omits source links that are already available. Show each action only when its URL exists. Check whether Full Stack should use an explicit category, since it currently depends on a short list of backend technology names. [Filter logic](src/lib/projectFilters.ts) · [Project records](src/lib/constants.tsx) · [Catalog project card](src/components/projects/ProjectCard.tsx)
- **Give each project one record.** The featured and catalog lists duplicate project information, and their cards choose screenshots by array position or by matching parts of the title. The first HTML/CSS template receives a chat screenshot in the unfiltered grid, then a different screenshot after filtering by JavaScript. Store each project's ID, image, optional links, and featured order with the record. Fix the Chat Application description, which currently repeats the Food Ordering App copy. [Project records](src/lib/constants.tsx) · [Home project card](src/app/(site)/_components/ProjectCard.tsx) · [Catalog project card](src/components/projects/ProjectCard.tsx)

## What needs improvement next

| Area | Recommended improvement |
| --- | --- |
| Accessibility | Use one `main` landmark and one interactive element per action. Fix the desktop navigation list markup, give the mobile menu and footer icons accessible names, and support opening, closing, and returning focus with the keyboard. Provide a selectable CV or an HTML text equivalent alongside the preview. [Layout](src/app/(site)/layout.tsx) · [Home](src/app/(site)/page.tsx) · [Navigation](src/components/common/Navbar.tsx) · [Footer](src/app/(site)/_components/Footer.jsx) · [CV preview](src/components/about/Resume.tsx) |
| Portfolio content and search previews | Lead with two or three strong projects on the home page and link to the full catalog. Give each featured project a short explanation of the problem, your contribution, and the outcome. Include metrics where you have measurements. Replace the generated site description and add distinct metadata for Projects, About, and CV. [Home](src/app/(site)/page.tsx) · [Project records](src/lib/constants.tsx) · [Site metadata](src/app/(site)/layout.tsx) |
| Performance and maintenance | Measure the production site after the build is fixed. Review image priority for below-the-fold project shots and CV previews. Extract shared About content so Home can reuse it without importing a route, and keep client components around interactive sections. Consolidate the duplicate PDFs and remove the unused PDF viewer, worker setup, and related dependencies if you keep the image preview. [Home](src/app/(site)/page.tsx) · [About route](src/app/(site)/about/page.tsx) · [Project images](src/app/(site)/_components/ProjectCard.tsx) · [PDF viewer](src/components/PdfViewer.tsx) |
| Documentation and regression checks | Update the README for the installed Next.js 16 release and its Node.js 20.9+ requirement, the actual npm scripts, and Resend setup. Track a secret-free `.env.example`, currently ignored by `.gitignore`. Refresh the project docs once filters and links are fixed. Cover the build, unknown routes, theme hydration, filter results, project links, CV download, and contact form in regression checks. [README](README.md) · [Scripts](package.json) · [Ignore rules](.gitignore) · [Projects documentation](PROJECTS_PAGE_DOCUMENTATION.md) |

## Verification

| Check | Result |
| --- | --- |
| TypeScript (`tsc --noEmit --incremental false`) | Passed. |
| `npm run lint` | Failed with one error in the theme switch and two unused-variable warnings in the filter module. |
| `npm run build` | Failed during prerendering. The log identifies the custom 404 input's `onKeyDown` handler. |
| Project filters with current catalog data | The catalog contains nine projects. The HTML/CSS filter returned zero of the five records tagged HTML5 or CSS3. |

This is a repository review of the current working tree. Browser behavior across screen sizes, deployed performance, external link availability, and live email delivery were not verified.
