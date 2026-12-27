import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { u as useHub } from "./store-BVsNh4qp.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { t as useNavigate } from "../_libs/tanstack__react-router3.mjs";
import { t as GraduationCap } from "../_libs/lucide-react.mjs";
import { t as ArrowRight } from "../_libs/lucide-react4.mjs";
import { n as Star } from "../_libs/lucide-react5.mjs";
import { a as Award } from "../_libs/lucide-react6.mjs";
import { t as PublicNav } from "./PublicNav-CKADERrm.mjs";
import { r as CourseCard } from "./shared-BYu-Ee4u.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-bTLyjGLK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var heroImage = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80";
function Landing() {
	const hub = useHub();
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		if (hub.ready && hub.user) navigate({ to: "/dashboard" });
	}, [
		hub.ready,
		hub.user,
		navigate
	]);
	if (!hub.ready) return null;
	if (hub.user) return null;
	const featured = hub.courses.filter((c) => c.status === "approved").slice(0, 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "landing",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicNav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "landing-hero landing-container",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "landing-hero-text",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "landing-section-label",
							children: "YOUR NEXT CHAPTER STARTS HERE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
							"Learn anything.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Grow" }),
							" everywhere."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Build real skills with expert-led courses. Follow your curiosity, track your progress, and earn certificates — all free, at your own pace." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "landing-hero-cta",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/signup",
								className: "btn primary",
								style: {
									fontSize: 13,
									padding: "13px 24px"
								},
								children: ["Get started free ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/courses",
								className: "btn",
								style: {
									fontSize: 13,
									padding: "13px 24px"
								},
								children: "Browse courses"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "landing-hero-photo-wrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							className: "landing-hero-photo",
							src: heroImage,
							alt: "Learners collaborating on a course project",
							loading: "eager",
							fetchPriority: "high",
							onError: (e) => {
								e.target.style.visibility = "hidden";
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "landing-hero-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "landing-hero-card-title",
									children: "React: From Zero to Hero"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "landing-hero-card-meta",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Web Development" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Intermediate" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "landing-hero-card-progress",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										fontSize: 10,
										color: "var(--muted-foreground)",
										marginBottom: 16
									},
									children: "65% complete · 4 of 6 lessons"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										display: "flex",
										gap: 6,
										alignItems: "center",
										fontSize: 11
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
											size: 12,
											style: { color: "var(--gold)" },
											fill: "currentColor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "4.9" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											style: { color: "var(--muted-foreground)" },
											children: "(4,823 learners)"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "landing-floating-badge",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "50+" }), "Expert courses"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "landing-floating-cert",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { size: 16 }), "Certificate earned!"]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "landing-stats",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "landing-stats-inner",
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
							value: "Free",
							label: "Certificates included"
						}
					].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "landing-stat",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: s.value }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.label })]
					}, s.label))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				style: {
					padding: "80px 28px",
					maxWidth: 1200,
					margin: "0 auto"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "landing-section-label",
						children: "HANDPICKED FOR YOU"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						style: {
							fontFamily: "'Manrope',sans-serif",
							fontSize: 36,
							fontWeight: 800,
							letterSpacing: -1,
							marginBottom: 12
						},
						children: "Popular courses"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						style: {
							fontSize: 14,
							color: "var(--muted-foreground)",
							lineHeight: 1.8,
							marginBottom: 40,
							maxWidth: 520
						},
						children: "From web development to design, data science to business — something for everyone."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "course-grid",
						children: featured.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseCard, { course: c }, c.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: {
							textAlign: "center",
							marginTop: 36
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/courses",
							className: "btn",
							style: {
								fontSize: 13,
								padding: "12px 28px"
							},
							children: ["View all 50 courses ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 15 })]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				style: {
					background: "var(--secondary)",
					padding: "80px 28px"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						maxWidth: 1200,
						margin: "0 auto"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "landing-section-label",
							children: "HOW IT WORKS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							style: {
								fontFamily: "'Manrope',sans-serif",
								fontSize: 36,
								fontWeight: 800,
								letterSpacing: -1,
								marginBottom: 12
							},
							children: "Three steps to your next skill"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								fontSize: 14,
								color: "var(--muted-foreground)",
								lineHeight: 1.8,
								marginBottom: 40,
								maxWidth: 520
							},
							children: "LearnHub makes it simple to find, learn, and certify — no subscriptions, no barriers."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "landing-steps",
							children: [
								{
									n: "01",
									title: "Browse courses",
									body: "Explore 50+ expert-led courses across 10 categories. Filter by level, topic, or rating to find the perfect fit."
								},
								{
									n: "02",
									title: "Enroll & learn",
									body: "Sign up free and start learning instantly. Watch lessons, take notes, and track your progress at your own pace."
								},
								{
									n: "03",
									title: "Earn certificates",
									body: "Complete every lesson and pass the quiz to earn your certificate. Download it as a PDF or share the verification link."
								}
							].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "landing-step",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "landing-step-num",
										children: s.n
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: s.title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: s.body })
								]
							}, s.n))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				style: {
					padding: "80px 28px",
					maxWidth: 1200,
					margin: "0 auto"
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "landing-section-label",
						children: "WHAT LEARNERS SAY"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						style: {
							fontFamily: "'Manrope',sans-serif",
							fontSize: 36,
							fontWeight: 800,
							letterSpacing: -1,
							marginBottom: 40
						},
						children: "Real people, real results"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "landing-testimonials",
						children: [
							{
								initials: "AJ",
								name: "Amara Johnson",
								role: "Frontend Developer",
								text: "LearnHub's React course took me from zero to building real apps in weeks. The projects are practical and the explanations are crystal clear. I landed my first dev job within two months."
							},
							{
								initials: "MP",
								name: "Marcus Patel",
								role: "Product Designer",
								text: "The UI/UX and Figma courses are genuinely world-class. I redesigned our company's product using techniques from LearnHub and got promoted. Worth every minute."
							},
							{
								initials: "SK",
								name: "Sofia Kim",
								role: "Data Analyst",
								text: "I went from knowing nothing about Python to running full data pipelines in three months. The certificates are a great way to show employers you mean business."
							}
						].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "landing-testimonial",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "landing-testimonial-stars",
									children: "★★★★★"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"\"",
									t.text,
									"\""
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "landing-testimonial-author",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "landing-testimonial-avatar",
										children: t.initials
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: t.role })] })]
								})
							]
						}, t.name))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: {
					maxWidth: 1200,
					margin: "0 auto"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "landing-cta",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "landing-section-label",
							style: { color: "var(--lime)" },
							children: "START TODAY, FOR FREE"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Your next chapter is one click away." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Join thousands of learners building real skills on LearnHub. No credit card. No commitments. Just learning." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "landing-cta-buttons",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/signup",
								className: "btn",
								style: {
									background: "var(--lime)",
									color: "var(--navy)",
									borderColor: "var(--lime)",
									fontSize: 13,
									padding: "13px 28px"
								},
								children: ["Get started free ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/courses",
								className: "btn",
								style: {
									background: "transparent",
									color: "var(--hero-text)",
									borderColor: "color-mix(in oklch,var(--hero-text) 25%,transparent)",
									fontSize: 13,
									padding: "13px 28px"
								},
								children: "Browse courses"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				style: {
					borderTop: "1px solid var(--border)",
					padding: "32px 28px"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "landing-footer",
					style: { maxWidth: 1200 },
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
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/login",
									children: "Log in"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/signup",
									children: "Sign up"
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
export { Landing as component };
