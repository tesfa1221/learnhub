import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { u as useHub } from "./store-BVsNh4qp.mjs";
import { d as Progress, p as Shell, t as Access, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
import { r as Heatmap, t as ActivityChart } from "./charts-C0AWMDJX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/analytics-BAbo14ec.js
var import_jsx_runtime = require_jsx_runtime();
function Analytics() {
	const hub = useHub();
	const student = hub.user?.role === "student";
	const courses = hub.courses.filter((c) => student ? hub.myEnrolled.includes(c.id) : hub.user?.role === "instructor" ? c.instructorId === hub.user.id : true);
	const completed = courses.filter((c) => c.lessons.every((l) => hub.myCompleted.includes(l.id))).length;
	const scores = Object.entries(hub.scores).filter(([key]) => key.startsWith(`${hub.user?.id}:`));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Access, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		title: student ? "My analytics" : "Platform analytics",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				title: student ? "See how far you’ve come." : "Learning, in perspective.",
				description: "Meaningful progress is more than a number. Here’s your bigger picture."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "notice",
				children: "Course progress and quiz scores reflect this demo session. Historical hours and activity charts are illustrative seed data."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "analytics-stats",
				children: [
					[student ? "Ongoing courses" : "Published courses", student ? courses.length - completed : courses.filter((c) => c.status === "approved").length],
					[student ? "Completed courses" : "Total enrollments", student ? completed : courses.reduce((s, c) => s + c.students, 0)],
					[student ? "Average quiz score" : "Average course rating", student ? scores.length ? `${Math.round(scores.reduce((s, [, v]) => s + v, 0) / scores.length)}%` : "No quizzes yet" : (courses.reduce((s, c) => s + c.rating, 0) / (courses.length || 1)).toFixed(1)]
				].map(([title, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: value })]
				}, title))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "dashboard-bottom",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityChart, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						style: { fontSize: 16 },
						children: "Your learning by category"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "category-chart",
						children: [...new Set(courses.map((c) => c.category))].map((category) => {
							const count = courses.filter((c) => c.category === category).length;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: category }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: Math.round(count / (courses.length || 1) * 100) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: count })
							] }, category);
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heatmap, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "panel",
				style: { marginTop: 24 },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					style: {
						fontSize: 16,
						marginBottom: 20
					},
					children: student ? "Course progress" : "Most popular courses"
				}), courses.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						style: { flex: 1 },
						children: c.title
					}), student ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: Math.round(c.lessons.filter((l) => hub.myCompleted.includes(l.id)).length / c.lessons.length * 100) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
						c.lessons.filter((l) => hub.myCompleted.includes(l.id)).length,
						"/",
						c.lessons.length,
						" lessons"
					] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
						c.students.toLocaleString(),
						" learners · ",
						c.rating,
						" rating"
					] })]
				}, c.id))]
			})
		]
	}) });
}
//#endregion
export { Analytics as component };
