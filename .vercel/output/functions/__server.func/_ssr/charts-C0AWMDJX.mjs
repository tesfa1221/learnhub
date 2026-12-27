import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { u as useHub } from "./store-BVsNh4qp.mjs";
import { y as ArrowUpRight } from "../_libs/lucide-react5.mjs";
import { t as Check } from "../_libs/lucide-react7.mjs";
import { t as Flame } from "../_libs/lucide-react13.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/charts-C0AWMDJX.js
var import_jsx_runtime = require_jsx_runtime();
function ActivityChart() {
	const hub = useHub();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "panel activity-panel",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Learning activity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "subtle-pill",
					children: "This week"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "activity-total",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [hub.myCompleted.length * 24 / 60 + 8.7, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "hrs" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 13 }),
					" +18% ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "vs. last week" })
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bar-chart",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "chart-axis",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "3h" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "2h" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1h" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "0h" })
					]
				}), [
					1.1,
					1.8,
					1.4,
					2.7,
					2.1,
					.9,
					1.5
				].map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bar-column",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `bar ${i === 3 ? "highlight" : ""}`,
						style: { height: `${v / 3 * 100}%` },
						title: `${v} hours`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: [
						"M",
						"T",
						"W",
						"T",
						"F",
						"S",
						"S"
					][i] })]
				}, i))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "chart-caption",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "chart-dot" }),
					"Learning hours ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Daily goal: 2 hours" })
				]
			})
		]
	});
}
function Heatmap() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "panel heatmap-panel",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Consistency is your superpower" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A little progress, every single day." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "streak-badge",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { size: 15 }), "7-day streak"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "heatmap-months",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Oct" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Nov" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dec" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "heatmap-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "heatmap-days",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mon" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Wed" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fri" })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "heatmap",
					children: Array.from({ length: 126 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `heat-cell level-${i % 11 === 0 ? 0 : (i * 7 + i % 3) % 5}`,
						title: `Demo learning day ${i + 1}`
					}, i))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "heatmap-footer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "42" }), " active days in the last 3 months"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Less ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "heat-cell level-0" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "heat-cell level-1" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "heat-cell level-2" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "heat-cell level-3" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "heat-cell level-4" }),
					" More"
				] })]
			})
		]
	});
}
function Goals() {
	const hub = useHub();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "panel goals-panel",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Your weekly goal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "3 / 5 days" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "You're building a great habit. Keep going!" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "goal-days",
				children: [
					"M",
					"T",
					"W",
					"T",
					"F",
					"S",
					"S"
				].map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: i < 3 ? "done" : i === 3 ? "today" : "",
					children: i < 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 16 }) : d
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: d })] }, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "goal-foot",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { size: 19 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [hub.myCompleted.length, " lessons completed"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Every step takes you a little further." })] })]
			})
		]
	});
}
//#endregion
export { Goals as n, Heatmap as r, ActivityChart as t };
