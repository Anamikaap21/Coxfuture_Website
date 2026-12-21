# CoxFuture SEO Audit and Page-by-Page Recommendations

## Scope and important context

This is a read-only audit and recommendation document. It does not change or publish website content.

The live site at [coxfuture.com](https://coxfuture.com/) and the local `arun` branch do not currently match. Live URLs are described as live findings; local source details are identified separately. In particular, the local branch contains a dedicated website-development route that is not available as a dedicated page on the live site.

Business context supplied by the owner:

- CoxFuture Technologies is based in Noida, Uttar Pradesh.
- Website development and mobile app development are the primary services.
- SEO and Meta Ads/digital marketing are secondary services.
- The main market is India, especially North India; projects from other Indian regions and international clients are accepted.

This context is used as the basis for the drafts below. Other claims about results, prices, team, delivery, support or credentials are not assumed to be true.

## Executive summary

The main priorities are to fix production routing and crawlability, make website and app development the clear service priorities, and verify public claims before using them as proof.

The live site does not currently expose a dedicated website-development page at `/services/web-development`; its footer instead links “Web Development” to custom software development. `/services/seo` does not show a dedicated SEO page, and `/pricing` displays an app-level 404. The live site also serves a generic HTML title in the initial response for routes that should have route-specific metadata. Unknown routes can return the SPA shell with HTTP 200, creating a soft-404 risk.

## Prioritized checklist

### P0 — Fix crawlability and page routing

1. Make production routes serve the intended pages. Restore a dedicated website-development page and ensure the footer and all internal links point to it.
2. Give every indexable page its own title, meta description, H1 and canonical URL. The live initial HTML response currently uses a generic title across routes.
3. Return a real HTTP 404 for unknown URLs. Avoid serving a generic SPA shell with HTTP 200 for missing pages.
4. Align canonical tags, internal links and sitemap entries. Include only pages that exist, have useful content and are intended to be indexed.
5. Confirm the production server configuration. SEO/prerender configuration in the local branch does not prove that the same configuration is active on the live site.

### P1 — Clarify service priorities and intent

6. Make the homepage about software development in Noida, with websites and mobile apps first. Keep SEO and Meta Ads secondary.
7. Restore a dedicated website-development landing page and link to it from the homepage, services hub, footer and relevant portfolio items.
8. Build SEO and Meta Ads pages only after confirming the deliverables and operating model. A service listed in a contact form is not a substitute for a substantive service page.
9. Keep custom software development distinct: focus it on bespoke business systems, SaaS or integrations rather than using it as a substitute for website development.
10. Assign one primary search intent to each page to avoid keyword cannibalization.

### P2 — Strengthen trust and conversion

11. Verify the legal business name, address, phone numbers, email and business hours.
12. Substantiate or qualify claims about project counts, results, delivery, support, security and testimonials.
13. Create a pricing/cost page only if pricing rules can be stated accurately. Until then, explain cost factors and invite buyers to discuss a project rather than publishing unverified price bands.
14. Do not create city doorway pages. Use Noida as the confirmed base; mention North India, India-wide and international availability without implying offices or local proof elsewhere.

## Live-site findings

| Area | Finding | SEO/conversion implication |
|---|---|---|
| Homepage | The H1 is “Building Digital Experiences That Move Businesses Forward.” The page title is generic, and the service presentation gives significant space to broader services. | It does not immediately foreground the Noida base and website/app-development priority. |
| Website development | `/services/web-development` does not show a dedicated live page. The live footer’s “Web Development” link points to `/services/custom-software-development`. | This is the most important route and internal-link issue to fix. |
| Mobile app development | A dedicated page exists, but it uses the generic site title. It contains platform, feature, delivery and support statements that should be verified before being relied on. | Retain the distinct app page, make its metadata specific, and confirm each capability claim. |
| SEO | `/services/seo` does not show a dedicated SEO landing page; it returns to the services area. SEO appears in the enquiry options. | Buyers have no clear page to understand service scope, process or next steps. |
| Meta Ads | A dedicated Meta Ads landing page could not be confirmed. The enquiry form offers Digital Marketing, which is broader than Meta Ads. | Create a dedicated page only after the actual campaign scope and billing model are confirmed. |
| About | The live page presents company, location, workflow and leadership information. | Verify current names, titles, location details and capability claims. |
| Contact | The live page has an enquiry form and contact details, along with response-time, hours and budget-related information. | Verify all operational details and any response-time commitment. |
| Pricing | `/pricing` displays an app-level 404. | Do not link to it or include it in the sitemap as a real page until it exists. |

### Technical SEO concerns

- The initial HTML response uses a generic title instead of route-specific metadata.
- Tested routes can receive the SPA shell with HTTP 200 even when the client-side app displays a 404 or redirects. This can produce soft 404s.
- The live `/services/web-development` route and the footer link do not consistently represent website development as a distinct service.
- The local branch contains route, metadata and prerender work, but deployment and production-server behavior must be verified before assuming these improvements are live.
- No Google Search Console or production-server log data was available to validate indexed legacy URLs. Check those sources before adding redirects.

## Claims requiring owner verification

These are not claims determined to be false. They need evidence, current owner approval or clearer qualification before being presented as facts.

| Claim or detail | Verification needed |
|---|---|
| Project counts such as “50+” delivered projects | Confirm the count, what qualifies as a delivered project, and the date range. |
| Public project-cost ranges | Confirm currency, scope, inclusions, exclusions, date and whether the amounts remain current. |
| Post-launch support durations, including “30–90 days” | Confirm which projects qualify, what support covers and whether this is included or optional. |
| Two-week sprints and engagement models such as fixed price, time and material, or dedicated team | Confirm that each model is offered and define its terms. |
| Prompt response or one-business-day response claims | Confirm that the business can consistently meet the stated response time. |
| 24/7 monitoring, SLA-backed monitoring or zero-downtime claims | Confirm availability, scope, measurement and any contractual SLA. |
| Penetration testing, DDoS mitigation, OWASP or compliance work | Confirm the actual capability and scope; avoid implying certifications or compliance status without evidence. |
| AI privacy claims or measurable accuracy benchmarks | Explain what is measured and how data is handled; substantiate any benchmark. |
| Named testimonials, client roles, companies, locations and quotes | Confirm accuracy and permission to publish. |
| Portfolio descriptions and implied outcomes | Confirm project scope, deliverables, results and client permission. |
| Company legal name, address, phone numbers, email and hours | Confirm that all details are current and approved for publication. |
| Platforms, tools, integrations and release/support services | Confirm each capability is currently offered and define its limits. |

Relevant local-branch source files include [faqs.js](frontend/src/data/faqs.js), [company.js](frontend/src/data/company.js), [projects.js](frontend/src/data/projects.js), [testimonials.js](frontend/src/data/testimonials.js) and [services.js](frontend/src/data/services.js).

## Page map

One primary intent per page helps the pages support each other without targeting the same primary keyword.

| Page | Status | Primary search intent |
|---|---|---|
| `/` | Live | Software development company in Noida |
| `/services` | Live | Software development services |
| `/services/web-development` | Local route exists; live page missing | Website development company in Noida |
| `/services/mobile-app-development` | Live | Mobile app development company in Noida |
| `/services/custom-software-development` | Live | Custom software development in India |
| `/services/cloud-solutions` | Existing service; verify scope | Cloud solutions in India |
| `/services/ai-machine-learning` | Existing service; verify scope | AI and machine-learning development in India |
| `/services/cybersecurity` | Existing service; verify scope | Cybersecurity services in India |
| `/services/data-analytics` | Existing service; verify scope | Data analytics services in India |
| `/services/seo` | Proposed; no dedicated page confirmed | SEO services in India |
| `/services/meta-ads` | Proposed; no dedicated page confirmed | Meta Ads management in India |
| `/about` | Live | CoxFuture Technologies / company information |
| `/contact` | Live | Contact CoxFuture Technologies |
| `/pricing` | Not a live page | Website and app development cost in India, only if owner-approved |
| `/portfolio` | Existing | CoxFuture project portfolio |
| `/industries` | Existing | Industry-specific software solutions |
| `/careers` | Existing | CoxFuture careers |

Broader service pages should have distinct, verified scopes. If a capability is not actively offered or cannot be substantiated, revise or remove its page rather than expanding it with generic claims.

## Page-by-page drafts

Title and description character counts are included; all proposed titles are within 60 characters and descriptions within 155 characters. Proposed SEO and Meta Ads pages are conditional on confirming the actual service scope.

### 1. Homepage

- **Primary keyword:** software development company in Noida
- **Secondary phrases:** website development in Noida; mobile app development in Noida; software company in Noida Sector 63
- **SEO title (49/60):** `Software Development Company in Noida | CoxFuture`
- **Meta description (140/155):** `Noida-based CoxFuture builds websites and mobile apps for clients across India and internationally. SEO and Meta Ads are secondary services.`
- **Suggested URL:** `/`
- **H1:** Software Development Company in Noida
- **Suggested H2s:**
  - Website and mobile app development for businesses
  - Website development
  - Mobile app development
  - SEO and Meta Ads support
  - Based in Noida, working across India and internationally
  - How to discuss a project with CoxFuture
- **Hero draft:**

  **Software Development Company in Noida**

  CoxFuture Technologies is based in Noida, Uttar Pradesh, with a primary focus on website and mobile app development. We work with clients across India and accept projects from international clients. SEO and Meta Ads are secondary services.

- **Service summaries:**
  - **Website development:** Plan and build business websites and web applications around the project’s goals and requirements.
  - **Mobile app development:** Discuss your app idea, intended users, platforms and required features with the team.
  - **SEO:** Explore SEO support for a business website. Confirm the actual scope before describing specific deliverables.
  - **Meta Ads:** Discuss Meta advertising needs, campaign scope, creative support and measurement before launch.
- **Internal links:** Website Development, Mobile App Development, Services, About, Contact, Portfolio.
- **FAQs:**
  - **Where is CoxFuture based?** Noida, Uttar Pradesh.
  - **Does CoxFuture work only with Noida businesses?** No. The company accepts projects across India and internationally.
  - **What are CoxFuture’s main services?** Website and mobile app development; SEO and Meta Ads are secondary services.
  - **What should I include in an enquiry?** Describe the goal, desired functionality, platforms and any known timeline or constraints.
- **CTA:** Discuss a website or app project.

### 2. Website development

- **Primary keyword:** website development company in Noida
- **Secondary phrases:** website development services India; business website development; web application development
- **SEO title (48/60):** `Website Development Company in Noida | CoxFuture`
- **Meta description (144/155):** `CoxFuture builds business websites and web applications from Noida for clients across India and internationally. Request a project consultation.`
- **Suggested URL:** `/services/web-development`
- **H1:** Website Development Company in Noida
- **Suggested H2s:**
  - Websites for business goals and users
  - Website types and project scope
  - Features, integrations and content requirements
  - Project process and handover
  - Ongoing support: what is included?
- **Internal links:** Homepage, Services, Mobile App Development, Custom Software Development, Portfolio, Contact.
- **FAQs:**
  - **What information is needed to scope a website?** Business goals, users, content, required features, integrations and technical constraints.
  - **Can you build an e-commerce site or web application?** Answer only for project types CoxFuture currently supports; describe boundaries clearly.
  - **How long does website development take?** It depends on scope, integrations, content readiness and review cycles; provide a timeline after scoping.
  - **Who owns the website and source code after delivery?** Explain the contract and handover terms before work begins.
- **CTA:** Discuss your website project.

### 3. Mobile app development

- **Primary keyword:** mobile app development company in Noida
- **Secondary phrases:** mobile app development India; business app development; Android app development; iOS app development
- **SEO title (51/60):** `Mobile App Development Company in Noida | CoxFuture`
- **Meta description (138/155):** `CoxFuture plans and builds mobile apps from Noida for clients across India and internationally. Discuss your app goals and platform needs.`
- **Suggested URL:** `/services/mobile-app-development`
- **H1:** Mobile App Development for Business Needs
- **Suggested H2s:**
  - Start with the users and use case
  - Platform and technology choices
  - Features, integrations and data requirements
  - Testing, release and handover
  - Maintenance and support scope
- **Internal links:** Homepage, Website Development, Custom Software Development, Portfolio, Contact.
- **FAQs:**
  - **How do we choose app platforms?** Decide based on user needs, required device capabilities, budget and maintenance considerations.
  - **Can an app connect to an existing website or system?** Confirm feasibility after reviewing the system and integration requirements.
  - **Does the project include app-store release support?** State exactly what is included only after confirming the service scope.
  - **How much does app development cost?** Explain that scope, platforms, integrations and features affect cost; provide a scoped estimate rather than an unverified range.
- **CTA:** Discuss your app idea.

### 4. SEO services — proposed

- **Primary keyword:** SEO services in India
- **Secondary phrases:** technical SEO services; on-page SEO; SEO for business websites
- **SEO title (33/60):** `SEO Services in India | CoxFuture`
- **Meta description (144/155):** `Explore SEO services for technical health, on-page content and organic visibility. Scope, reporting and delivery are confirmed for each project.`
- **Suggested URL:** `/services/seo`
- **H1:** SEO Services for Business Websites
- **Suggested H2s:**
  - Start with the site and business goals
  - Technical and on-page review scope
  - Content and search-intent planning
  - Priorities, reporting and responsibilities
  - What SEO can and cannot promise
- **Internal links:** Homepage, Website Development, Mobile App Development, Contact. Link to Meta Ads only if that page is established.
- **FAQs:**
  - **What does an SEO engagement include?** List only the services CoxFuture confirms it provides; define exclusions as well.
  - **Can SEO guarantee a ranking or traffic increase?** Do not promise rankings; explain that outcomes depend on competition, site condition and implementation.
  - **How is progress reported?** Specify the actual reporting measures and cadence before publishing.
  - **When might changes become visible?** Avoid a fixed promise; explain that timing varies by site, query and implementation.
- **CTA:** Request an SEO discussion.

### 5. Meta Ads — proposed

- **Primary keyword:** Meta Ads management in India
- **Secondary phrases:** Facebook Ads management; Instagram Ads management; Meta advertising services
- **SEO title (40/60):** `Meta Ads Management in India | CoxFuture`
- **Meta description (142/155):** `Plan Meta Ads campaigns for Facebook and Instagram audiences in India. Confirm campaign scope, creative support and measurement before launch.`
- **Suggested URL:** `/services/meta-ads`
- **H1:** Meta Ads Campaign Support for Businesses
- **Suggested H2s:**
  - Define the campaign goal and audience
  - Campaign setup and account access
  - Creative and landing-page requirements
  - Budget, fees and measurement
  - Review and reporting process
- **Internal links:** Homepage, SEO, Website Development, Contact.
- **FAQs:**
  - **Does the service include ad creative?** State whether creative is included, optional or excluded after confirming the actual offer.
  - **Is media spend separate from management fees?** Explain the billing model clearly before publishing.
  - **Who owns the ad account and campaign data?** State the account-access and ownership arrangements.
  - **What results are guaranteed?** Do not guarantee performance; describe what is measured and what is within CoxFuture’s control.
- **CTA:** Discuss your Meta Ads requirements.

### 6. About

- **Primary keyword:** CoxFuture Technologies
- **Secondary phrases:** CoxFuture Technologies Noida; software development company Noida
- **SEO title (36/60):** `About CoxFuture Technologies | Noida`
- **Meta description (144/155):** `Learn about CoxFuture Technologies, its Noida base and its focus on website and mobile app development for clients in India and internationally.`
- **Suggested URL:** `/about`
- **H1:** About CoxFuture Technologies
- **Suggested H2s:**
  - Based in Noida, Uttar Pradesh
  - Website and mobile app development focus
  - How project collaboration works
  - The team and leadership
  - Selected work
- **Internal links:** Website Development, Mobile App Development, Portfolio, Contact.
- **FAQs:**
  - **Where is CoxFuture based?** Noida, Uttar Pradesh.
  - **What does CoxFuture focus on?** Website and mobile app development, with SEO and Meta Ads as secondary services.
  - **Does CoxFuture work with international clients?** The company accepts international projects; do not imply offices in other countries.
  - **Who leads the company?** Publish names and titles only after the owner confirms them.
- **CTA:** Discuss a project with CoxFuture.

### 7. Contact

- **Primary keyword:** contact CoxFuture Technologies
- **Secondary phrases:** contact software development company Noida; website development enquiry; mobile app development enquiry
- **SEO title (41/60):** `Contact CoxFuture | Noida Technology Team`
- **Meta description (143/155):** `Contact CoxFuture about website development, mobile apps, SEO or Meta Ads. Based in Noida, we accept projects across India and internationally.`
- **Suggested URL:** `/contact`
- **H1:** Contact CoxFuture Technologies
- **Suggested H2s:**
  - Tell us about your project
  - Website and mobile app enquiries
  - SEO and Meta Ads enquiries
  - Contact and location details
  - What happens after you enquire?
- **Internal links:** Website Development, Mobile App Development, SEO, Meta Ads, About, Privacy Policy.
- **FAQs:**
  - **What information should I send?** Project goals, desired features, platforms, integrations and known constraints.
  - **Can I enquire from outside Noida?** Yes. The stated service area includes India-wide and international projects.
  - **When will I receive a reply?** Publish a response-time expectation only if CoxFuture can consistently meet it.
  - **Are budget ranges binding quotes?** Clarify whether form selections are indicative or constitute a quote.
- **CTA:** Send a project enquiry.

### 8. Pricing — conditional

- **Primary keyword:** website and app development cost in India
- **Secondary phrases:** website development cost India; mobile app development cost India; software project estimate
- **SEO title (51/60):** `Website & App Development Cost in India | CoxFuture`
- **Meta description (133/155):** `Understand what affects website and mobile app development costs in India. Final scope and fees should be confirmed for each project.`
- **Suggested URL:** `/pricing`, only if a substantive page is approved.
- **H1:** What Affects Website and App Development Cost?
- **Suggested H2s:**
  - Project scope and required features
  - Platforms, integrations and content
  - Design, testing and handover requirements
  - Ongoing maintenance and support
  - How to request a scoped estimate
- **Internal links:** Website Development, Mobile App Development, Contact.
- **FAQs:**
  - **What affects the cost of a website?** Scope, features, integrations, content and project requirements.
  - **What affects the cost of a mobile app?** Platforms, features, integrations and testing requirements.
  - **Do you publish fixed prices?** State the actual pricing policy; do not show unsupported ranges.
  - **What should an estimate include?** Clarify the agreed scope, deliverables, assumptions, exclusions and payment terms.
- **CTA:** Request a scoped project estimate.

## Canonical and redirect recommendations

| URL | Recommendation |
|---|---|
| `/` | Keep as the homepage canonical. |
| `/services/web-development` | Restore as a distinct page and self-canonicalize. Do not redirect it to custom software development. |
| `/services/mobile-app-development` | Keep as a distinct page and self-canonicalize. |
| `/services/custom-software-development` | Keep only if it has a distinct, accurate scope; target bespoke software rather than general website development. |
| `/services/seo` and `/services/meta-ads` | Add as self-canonical pages only after each has substantive, approved content. |
| `/pricing` | Keep out of the sitemap until a real page exists. Do not redirect to the homepage or a generic services page just to avoid a 404. |
| `/team` | The local branch configuration proposes a permanent redirect to `/about`; confirm it is deployed and that the old URL is relevant. |
| Trailing-slash variants | Use one convention consistently across redirects, canonicals, internal links and sitemap. The local Nginx template normalizes to no trailing slash; confirm production uses it. |
| Other old or duplicate URLs | Check Search Console and server logs first. Redirect only when there is a relevant replacement; return a real 404 for obsolete URLs without one. |

## Local SEO guidance

- Use the Noida base and accurate service-area wording on the main pages.
- Mention North India as a service focus, and India-wide/international availability as supplied by the owner.
- Do not create separate city pages unless CoxFuture genuinely serves that location and can support the page with useful, specific proof.
- Do not claim a local office, local clients or local results in another city without owner-provided evidence.

## Local source files reviewed

- Routes: [frontend/src/App.jsx](frontend/src/App.jsx)
- Service copy and slugs: [frontend/src/data/services.js](frontend/src/data/services.js)
- Metadata and canonical configuration: [frontend/src/seo/metadata.js](frontend/src/seo/metadata.js)
- FAQs and price/support claims: [frontend/src/data/faqs.js](frontend/src/data/faqs.js)
- Company details: [frontend/src/data/company.js](frontend/src/data/company.js)
- About content: [frontend/src/data/aboutData.js](frontend/src/data/aboutData.js)
- Contact page: [frontend/src/pages/Contact.jsx](frontend/src/pages/Contact.jsx)
- Portfolio claims: [frontend/src/data/projects.js](frontend/src/data/projects.js)
- Testimonials: [frontend/src/data/testimonials.js](frontend/src/data/testimonials.js)
- Footer service links: [frontend/src/components/Footer/Footer.jsx](frontend/src/components/Footer/Footer.jsx)
- Intended production routing configuration: [frontend/deploy/nginx-seo.conf](frontend/deploy/nginx-seo.conf)

## Implementation status — local branch

The following changes have since been made in the local frontend branch. They are not live on `coxfuture.com` until deployed:

- The homepage H1 remains **“Building Digital Experiences That Move Businesses Forward.”** The homepage title and introductory copy continue to target the software-development-company-in-Noida intent.
- Website and mobile app development now appear before custom software in the service listings. The website and mobile app pages have distinct keyword-focused H1s, titles and descriptions.
- Other existing service pages also have distinct page titles and H1s, and internal service navigation follows the priority order.
- Homepage FAQ copy no longer publishes unverified cost ranges, project counts or fixed post-launch support periods. Several service and process statements that implied guaranteed delivery or support have been softened.
- Unknown service slugs render the 404 page instead of redirecting to the services hub.
- SEO and Meta Ads have separate contact-form options. Dedicated SEO and Meta Ads landing pages remain pending confirmation of the actual service scope; a pricing page remains pending owner-approved pricing information.

Validation completed locally:

- `npm run build` completed and prerendered the configured routes.
- The homepage prerendered H1 was checked against the live-site wording.
- Route titles were checked for uniqueness and the configured title/description character limits.
- Website and mobile app prerendered H1s and the generated sitemap were checked.

The production server still needs the build and appropriate 404/redirect configuration deployed. After deployment, verify the live URLs and sitemap in Google Search Console.
