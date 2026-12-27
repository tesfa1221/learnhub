import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as categoryImages, u as useHub } from "./store-BVsNh4qp.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { t as ArrowRight } from "../_libs/lucide-react4.mjs";
import { a as ShieldCheck, c as Play, f as Heart, m as Clock, n as Star } from "../_libs/lucide-react5.mjs";
import { a as Award, i as BookOpen, t as Users } from "../_libs/lucide-react6.mjs";
import { t as CircleCheck } from "../_libs/lucide-react9.mjs";
import { t as PublicNav } from "./PublicNav-CKADERrm.mjs";
import { c as Empty, f as SectionHeading, p as Shell, r as CourseCard, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
import { t as Route } from "./course._courseId-CjYkhdCN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/course._courseId-Bk3hll36.js
var import_jsx_runtime = require_jsx_runtime();
function CourseDetails() {
	const hub = useHub();
	const { courseId } = Route.useParams();
	const c = hub.courses.find((c) => c.id === courseId && c.status === "approved");
	if (!c) return null;
	const enrolled = hub.myEnrolled.includes(c.id);
	const isStudent = hub.user?.role === "student";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "Your next learning adventure",
			description: "Everything you need to take the next step.",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/courses",
				className: "btn",
				children: "Back to courses"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "detail-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "detail-text",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						className: "detail-cover",
						src: c.image,
						alt: `${c.category} illustration`,
						fetchPriority: "high",
						onError: (e) => {
							const el = e.target;
							const fb = categoryImages[c.category];
							if (fb && el.src !== fb) el.src = fb;
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "category-label",
						children: [
							c.category,
							" · ",
							c.difficulty
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: c.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: c.description }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "detail-meta",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
									size: 15,
									className: "rating-star",
									fill: "currentColor"
								}),
								c.rating,
								" course rating"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { size: 15 }),
								c.students.toLocaleString(),
								" learners"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["With ", c.instructor] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel curriculum",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Your course curriculum" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "results-count",
								children: [c.lessons.length, " lessons · Practical, self-paced learning"]
							}),
							c.lessons.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lesson-row",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "lesson-index",
										children: String(i + 1).padStart(2, "0")
									}),
									hub.myCompleted.includes(l.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 15 }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: l.title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [l.duration, " min"] })
								]
							}, l.id))
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "panel enrollment-panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: "INVEST IN YOURSELF"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Knowledge opens doors." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "results-count",
						style: { marginTop: 12 },
						children: "Free learning. Lasting possibilities."
					}),
					!hub.user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/signup",
						className: "btn primary",
						children: ["Sign up to enroll ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
					}) : isStudent ? enrolled ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/learn/$courseId",
						params: { courseId: c.id },
						className: "btn primary",
						children: ["Continue learning ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "btn primary",
						onClick: () => void hub.enroll(c.id).catch((err) => toast.error(err instanceof Error ? err.message : "Enrollment failed.")),
						children: ["Enroll in course ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/login",
						className: "btn primary",
						children: "Sign in as a student"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "feature-list",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 17 }),
								c.lessons.length,
								" focused lessons"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 17 }),
								c.duration,
								" hours of learning"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { size: 17 }), "Certificate of completion"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 17 }), "Learn at your own pace"] })
						]
					}),
					isStudent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "btn",
						onClick: () => void hub.favorite(c.id).catch((err) => toast.error(err instanceof Error ? err.message : "Could not update saved courses.")),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 15 }), hub.favorites.includes(c.id) ? "Remove from saved" : "Save for later"]
					}),
					enrolled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						style: {
							fontSize: 12,
							marginTop: 20
						},
						children: "How's your learning experience?"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "detail-rating",
						children: [
							1,
							2,
							3,
							4,
							5
						].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							"aria-label": `Rate ${v} stars`,
							onClick: () => void hub.rate(c.id, v).catch((err) => toast.error(err instanceof Error ? err.message : "Rating failed.")),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
								size: 24,
								fill: (hub.ratings[`${hub.user?.id}:${c.id}`] ?? 0) >= v ? "currentColor" : "none"
							})
						}, v))
					})] })
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "dashboard-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				title: "Keep your curiosity going",
				link: "/courses"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "course-grid",
				children: hub.courses.filter((x) => x.status === "approved" && x.id !== c.id && x.category === c.category).slice(0, 3).map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseCard, { course: x }, x.id))
			})]
		})
	] });
}
function Details() {
	const hub = useHub();
	const { courseId } = Route.useParams();
	const c = hub.courses.find((c) => c.id === courseId && c.status === "approved");
	if (!hub.ready) return null;
	if (!c) {
		if (!hub.user) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "public-page",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicNav, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: {
					maxWidth: 1200,
					margin: "0 auto",
					padding: "40px 28px"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
					title: "This course isn't available",
					text: "Explore the catalogue to find another course."
				})
			})]
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "This course isn't available",
			text: "Explore the catalogue to find another course."
		}) });
	}
	if (!hub.user) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "public-page",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicNav, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: {
				maxWidth: 1200,
				margin: "0 auto",
				padding: "40px 28px"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseDetails, {})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		title: "Course details",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseDetails, {})
	});
}
//#endregion
export { Details as component };
