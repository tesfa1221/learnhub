import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { t as GraduationCap } from "../_libs/lucide-react.mjs";
import { t as PublicNav } from "./PublicNav-CKADERrm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-B1eHLNm8.js
var import_jsx_runtime = require_jsx_runtime();
var team = [
	{
		name: "Sarah Johnson",
		role: "Web Development Lead",
		initials: "SJ",
		bio: "Sarah has 12 years of experience building web products at scale. She created LearnHub's web and mobile development curriculum."
	},
	{
		name: "Alex Morgan",
		role: "Design & UX Lead",
		initials: "AM",
		bio: "Alex brings a decade of design systems and product design experience. He leads the UI/UX and Photography courses."
	},
	{
		name: "David Chen",
		role: "Data & Engineering Lead",
		initials: "DC",
		bio: "David is a former ML engineer at a Fortune 500 company. He built all of LearnHub's data science, security, and cloud courses."
	},
	{
		name: "Rachel Adams",
		role: "Business & Growth Lead",
		initials: "RA",
		bio: "Rachel spent 8 years in management consulting before joining LearnHub to teach business strategy and personal development."
	},
	{
		name: "James Wilson",
		role: "Creative Arts Lead",
		initials: "JW",
		bio: "James is an award-winning photographer and marketing consultant. He leads the Photography and Marketing curriculum."
	}
];
function About() {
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
							justifyContent: "center",
							display: "flex"
						},
						children: "OUR STORY"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
						"Education should be",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"for everyone."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "LearnHub started with a simple belief: great learning shouldn't be gated behind expensive subscriptions or geography. We're building the most accessible skills platform in the world." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "public-page-body",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						style: { marginBottom: 72 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "landing-section-label",
								children: "OUR MISSION"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								style: {
									fontFamily: "'Manrope',sans-serif",
									fontSize: 36,
									fontWeight: 800,
									letterSpacing: -1,
									marginBottom: 20,
									maxWidth: 700
								},
								children: "Helping people build skills that change their lives."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "grid",
									gridTemplateColumns: "1fr 1fr",
									gap: 32
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										fontSize: 14,
										lineHeight: 1.9,
										color: "var(--muted-foreground)"
									},
									children: "We believe that the right knowledge at the right time can completely change a person's trajectory. Whether you're switching careers, building a side project, or just satisfying your curiosity — LearnHub is here to support your journey."
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										fontSize: 14,
										lineHeight: 1.9,
										color: "var(--muted-foreground)"
									},
									children: "Our courses are built around practical application, not passive consumption. Every course comes with hands-on exercises, a final quiz, and a certificate you can share with the world. We track what matters: real learning, real progress."
								}) })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						style: {
							background: "var(--navy)",
							borderRadius: 16,
							padding: "48px 40px",
							marginBottom: 72,
							display: "grid",
							gridTemplateColumns: "repeat(4, 1fr)",
							gap: 24
						},
						children: [
							{
								value: "50+",
								label: "Expert courses"
							},
							{
								value: "10",
								label: "Categories"
							},
							{
								value: "5",
								label: "Expert instructors"
							},
							{
								value: "100%",
								label: "Free forever"
							}
						].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								textAlign: "center",
								color: "var(--hero-text)"
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								style: {
									fontFamily: "'Manrope',sans-serif",
									fontSize: 36,
									fontWeight: 800,
									color: "var(--lime)",
									display: "block",
									letterSpacing: -1
								},
								children: s.value
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: {
									fontSize: 13,
									color: "color-mix(in oklch,var(--hero-text) 65%,transparent)"
								},
								children: s.label
							})]
						}, s.label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						style: { marginBottom: 72 },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "landing-section-label",
								children: "THE TEAM"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								style: {
									fontFamily: "'Manrope',sans-serif",
									fontSize: 36,
									fontWeight: 800,
									letterSpacing: -1,
									marginBottom: 40
								},
								children: "Meet our instructors"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									display: "grid",
									gridTemplateColumns: "repeat(3, 1fr)",
									gap: 24
								},
								children: team.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										background: "var(--card)",
										border: "1px solid var(--border)",
										borderRadius: 14,
										padding: 24
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											style: {
												width: 52,
												height: 52,
												borderRadius: "50%",
												background: "var(--navy)",
												color: "var(--lime)",
												display: "grid",
												placeItems: "center",
												fontFamily: "'Manrope',sans-serif",
												fontWeight: 800,
												fontSize: 16,
												marginBottom: 16
											},
											children: t.initials
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											style: {
												fontFamily: "'Manrope',sans-serif",
												fontSize: 15,
												fontWeight: 700,
												display: "block",
												marginBottom: 4
											},
											children: t.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											style: {
												fontSize: 11,
												color: "var(--green)",
												fontWeight: 600,
												letterSpacing: .5,
												display: "block",
												marginBottom: 12
											},
											children: t.role
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											style: {
												fontSize: 12,
												color: "var(--muted-foreground)",
												lineHeight: 1.7,
												margin: 0
											},
											children: t.bio
										})
									]
								}, t.name))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						style: {
							background: "var(--secondary)",
							border: "1px solid var(--border)",
							borderRadius: 14,
							padding: 32,
							marginBottom: 72
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "landing-section-label",
								children: "TECHNOLOGY"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								style: {
									fontFamily: "'Manrope',sans-serif",
									fontSize: 24,
									fontWeight: 700,
									marginBottom: 20
								},
								children: "Built with modern tools"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									display: "grid",
									gridTemplateColumns: "repeat(2, 1fr)",
									gap: 16
								},
								children: [
									{
										name: "TanStack Start",
										desc: "Full-stack React framework with file-based routing"
									},
									{
										name: "React 19",
										desc: "UI components with the latest concurrent features"
									},
									{
										name: "Tailwind CSS v4",
										desc: "Utility-first CSS with custom design tokens"
									},
									{
										name: "TypeScript",
										desc: "End-to-end type safety across the entire codebase"
									},
									{
										name: "Vitest",
										desc: "Fast, modern unit testing for all business logic"
									},
									{
										name: "Hybrid CF+CBF",
										desc: "Custom recommendation engine — pure TypeScript, no ML servers"
									}
								].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										display: "flex",
										gap: 12,
										alignItems: "flex-start"
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
										width: 8,
										height: 8,
										borderRadius: 2,
										background: "var(--green)",
										marginTop: 4,
										flexShrink: 0
									} }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										style: {
											fontSize: 12,
											display: "block",
											marginBottom: 2
										},
										children: s.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: {
											fontSize: 11,
											color: "var(--muted-foreground)"
										},
										children: s.desc
									})] })]
								}, s.name))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: { textAlign: "center" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "landing-section-label",
								style: {
									display: "flex",
									justifyContent: "center"
								},
								children: "JOIN US"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								style: {
									fontFamily: "'Manrope',sans-serif",
									fontSize: 32,
									fontWeight: 800,
									letterSpacing: -1,
									marginBottom: 16
								},
								children: "Ready to start learning?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
							})
						]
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
export { About as component };
