# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Existing static HTML, CSS, and JavaScript, deployed as it is today (Vercel, domain simpleauto.tech). Bilingual pages via the current `data-lang` toggle; Spanish is the default. Lead form keeps the existing Apps Script endpoint. Confirmed by the repositioning brief: do not change the stack or deployment setup.

## Users

Operators who already own water, energy, or agricultural infrastructure and cannot see what it is doing until a loss is expensive.

Primary (inferred from the brief’s examples, not a separate interview): communities of irrigators, water utilities, and the people who run isolated off-grid sites in the Canary Islands, mainland Spain, and Chile. They need a current reading of flow, level, or consumption on assets that are remote, existing, or without grid power.

Secondary audiences named in the brief, served as sector use cases rather than the opening claim: high-value farms (vineyards, export fruit, bananas) and energy sites that need the same pattern — a solar node, a model of the asset, and someone who keeps it running.

## Product Purpose

simpleauto designs and operates solar-powered sensor nodes, the telemetry and digital-twin layer on top of them, and the ongoing monitoring and support plan. The company has existed since 2015. The public site’s job is to make one costly problem obvious, show the offer as hardware plus platform plus service, and get a qualified operator to request a pilot diagnosis.

Success is a request for a pilot or diagnosis from a named client type in Spain (including the Canaries) or Chile. The site is not a CRM/ERP consultancy brochure.

## Positioning

Retrofit telemetry onto infrastructure that is already there, including sites with no grid, then keep a living model of that asset under a support plan. The opening claim is one problem: water moving through canals, networks, and isolated points that nobody is measuring until the loss has already cost money. Neighboring products that only sell boards, or only sell software, cannot truthfully claim the same node-plus-platform-plus-operation offer from an engineer who builds the hardware.

## Operating Context

Visitors arrive from simpleauto.tech (also served at simple-auto.vercel.app). They compare the offer the way they compare an irrigation-telemetry or agrometeorology supplier: problem, how the node sits on existing works, what the platform shows, how a pilot becomes a deployment and a recurring plan, and who answers when a node goes quiet. Contact stays the published phone, Las Palmas office, map, and privacy policy. A calendar embed remains on the contact page as a secondary way to talk.

## Capabilities and Constraints

- Spanish primary, English available, same pages.
- Real contact to preserve: +34 677 028 042; C. Practicante Ignacio Rodríguez, Edificio Polivalente II, Oficina 209, 35017 Las Palmas de Gran Canaria; map https://maps.app.goo.gl/UGoYU6PrfWXQBvTcA; privacy contact admin@simpleauto.tech; founding year 2015.
- Owner facts the brief states: Vicente Matus Icaza, PhD engineer; optical camera communications / optical wireless; IoT hardware; postdoctoral researcher at IDeTIC-ULPGC (Canary Islands); soon joining Universidad de Chile. The existing About page also states an origin in the ICT Laboratory of the University of Chile, building hardware and software for laboratories and industrial partners. Keep that as previously published, not as a new case study.
- Do not invent client names, testimonials, figures, certifications, or case-study results. Where a real case or number would go, mark a placeholder such as “[Caso piloto — por completar]”.
- Demonstration readings on the page, if any, must be labeled as synthetic.
- Prices, pilot terms, and deployment counts are undecided. Placeholder only.
- Legacy CRM, ERP, and solar-installer pages exist. They are not the new offer. Do not present their old social proof (website projects) as evidence for telemetry work.

## Brand Commitments

Name stays simpleauto (wordmark simple + auto). Voice: direct, technical, specific about the asset and the client type. No hype statistics. Spanish copy leads. Visual constraint from the brief: clean, modern, technical; field hardware and data dashboards, not a consulting-agency template. Reference businesses for structure and tone only (do not copy text or images): Capta Hydro, Libelium, Pessl Instruments / METOS. Pattern to keep: one costly problem and a named client; node + platform + ongoing service; pilot, then deployment, then a recurring monitoring and support plan; how it works; use cases for water, energy, and agriculture; research credibility; a clear request for a pilot or diagnosis.

## Evidence on Hand

- Published NAP and phone in `sa-footer.js`, `index.html` JSON-LD, and `contact.html`.
- Lead endpoint already set in page scripts.
- Fonts currently self-hosted (Inter). Story photos are not in the repo (`img/story/` is empty of images).
- No client logos, case metrics, or certifications in the repo that belong to this new offer.
- Absences future work must not fabricate: pilot results, litres or kilowatt-hours saved, customer quotes, partner logos, prices.

## Product Principles

1. One problem, named out loud, before the catalogue of sectors.
2. The offer is a node, a platform, and a service that continues after installation.
3. Every number a visitor could mistake for a result is either real or visibly a placeholder or a demo.
4. Spain (Canaries included) and Chile are the markets; the credibility is the engineer’s hardware and optical-communications research, not a borrowed client list.
5. The commercial path is visible: diagnosis pilot, deployment, recurring plan.

## Accessibility & Inclusion

Pages stay usable with the language toggle, keyboard access, and reduced motion. Body text must stay readable outdoors-in-the-mind: high contrast, no information conveyed by color alone. No additional formal standard was specified.

## Inference note

No live interview ran. This record is taken from the repositioning brief and from facts already published in the repository. The choice to lead with unmeasured water (and to treat energy and agriculture as following sectors) is an inference from the brief’s examples, marked here so it can be reversed without rewriting the rest of the truth.
