import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { t as GraduationCap } from "../_libs/lucide-react.mjs";
import { t as Check } from "../_libs/lucide-react7.mjs";
import { t as Zap } from "../_libs/lucide-react20.mjs";
import { t as PublicNav } from "./PublicNav-CKADERrm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pricing-snjv5pAv.js
var import_jsx_runtime = require_jsx_runtime();
var tiers = [
	{
		name: "Free",
		price: "$0",
		description: "Everything you need to learn, grow, and earn certificates. No credit card required.",
		cta: "Get started free",
		ctaTo: "/signup",
		featured: true,
		badge: "Most popular",
		features: [
			"Access all 50+ courses",
			"Self-paced learning",
			"Course certificates",
			"Progress tracking",
			"Quiz assessments",
			"Save courses for later",
			"Personalized recommendations",
			"Instructor and admin tools"
		]
	},
	{
		name: "Pro",
		price: "$12",
		per: "/month",
		description: "Everything in Free, plus advanced features for serious learners. Coming soon.",
		cta: "Join the waitlist",
		ctaTo: "/signup",
		comingSoon: true,
		features: [
			"Everything in Free",
			"Priority support",
			"Downloadable resources",
			"Offline access",
			"Advanced analytics",
			"Custom learning paths"
		]
	},
	{
		name: "Team",
		price: "$49",
		per: "/month",
		description: "Skill up your whole team. Centralized progress, billing, and reporting. Coming soon.",
		cta: "Contact sales",
		ctaTo: "/signup",
		comingSoon: true,
		features: [
			"Everything in Pro",
			"Up to 20 seats",
			"Team dashboard",
			"Group progress reports",
			"Custom branding",
			"Dedicated account manager"
		]
	}
];
function Pricing() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "public-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicNav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "public-page-hero",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "landing-section-label",
						style: {
							color: "var(--lime)",
							display: "flex",
							justifyContent: "center"
						},
						children: "PRICING"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Simple, honest pricing." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Everything is currently free — no subscriptions, no paywalls, no catch. Pro and Team plans are coming soon for learners and organisations who want more." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "public-page-body",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pricing-grid",
						children: tiers.map((tier) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `pricing-card ${tier.featured ? "featured" : ""}`,
							children: [
								tier.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pricing-badge",
									children: tier.badge
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: tier.name }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pricing-price",
									children: [tier.price, tier.per && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: tier.per })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "pricing-desc",
									children: tier.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "pricing-features",
									children: tier.features.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 }), f] }, f))
								}),
								tier.comingSoon ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "btn",
									style: {
										width: "100%",
										justifyContent: "center",
										opacity: .6
									},
									disabled: true,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { size: 14 }), " Coming soon"]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: tier.ctaTo,
									className: "btn primary",
									style: {
										width: "100%",
										justifyContent: "center"
									},
									children: tier.cta
								})
							]
						}, tier.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						style: {
							marginTop: 72,
							marginBottom: 72,
							maxWidth: 700
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "landing-section-label",
								children: "FAQ"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								style: {
									fontFamily: "'Manrope',sans-serif",
									fontSize: 30,
									fontWeight: 800,
									letterSpacing: -1,
									marginBottom: 32
								},
								children: "Common questions"
							}),
							[
								{
									q: "Is LearnHub really free?",
									a: "Yes. All 50+ courses, certificates, progress tracking, and recommendations are completely free. No credit card required."
								},
								{
									q: "Will it always be free?",
									a: "The Free plan will always exist. We plan to introduce optional Pro and Team plans for learners and organisations who want additional features, but we'll never move core learning features behind a paywall."
								},
								{
									q: "Are the certificates real?",
									a: "LearnHub certificates are completion certificates that demonstrate you finished all lessons and passed the quiz. They're great for portfolios and showing employers your initiative."
								},
								{
									q: "Can I teach on LearnHub?",
									a: "Yes. Create an Instructor account to build and publish courses. Instructor tools are part of the Free plan."
								}
							].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									borderBottom: "1px solid var(--border)",
									paddingBottom: 20,
									marginBottom: 20
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									style: {
										fontSize: 14,
										fontWeight: 600,
										display: "block",
										marginBottom: 8
									},
									children: item.q
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										fontSize: 13,
										color: "var(--muted-foreground)",
										lineHeight: 1.7,
										margin: 0
									},
									children: item.a
								})]
							}, item.q))
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							textAlign: "center",
							marginBottom: 24
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							style: {
								fontFamily: "'Manrope',sans-serif",
								fontSize: 32,
								fontWeight: 800,
								letterSpacing: -1,
								marginBottom: 16
							},
							children: "Start learning today, for free."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: "flex",
								gap: 12,
								justifyContent: "center",
								flexWrap: "wrap"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/signup",
								className: "btn primary",
								style: {
									fontSize: 13,
									padding: "12px 24px"
								},
								children: "Get started free"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/courses",
								className: "btn",
								style: {
									fontSize: 13,
									padding: "12px 24px"
								},
								children: "Browse courses"
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				style: {
					borderTop: "1px solid var(--border)",
					padding: "32px 28px"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "landing-footer",
					style: { maxWidth: 1100 },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: "flex",
								alignItems: "center",
								gap: 9,
								fontFamily: "'Manrope',sans-serif",
								fontSize: 20,
								fontWeight: 800,
								letterSpacing: -.8
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									style: {
										width: 30,
										height: 32,
										borderRadius: 8,
										background: "var(--navy)",
										color: "var(--lime)",
										display: "grid",
										placeItems: "center"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 18 })
								}),
								"LearnHub",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									style: {
										color: "var(--green)",
										marginLeft: -8
									},
									children: "."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "landing-footer-links",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/courses",
									children: "Courses"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/about",
									children: "About"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/pricing",
									children: "Pricing"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" LearnHub. Keep your curiosity alive."
						] })
					]
				})
			})
		]
	});
}
//#endregion
export { Pricing as component };
