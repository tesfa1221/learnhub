import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { u as useHub } from "./store-BVsNh4qp.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { n as ChevronUp, r as ChevronDown } from "../_libs/lucide-react6.mjs";
import { t as CircleCheck } from "../_libs/lucide-react9.mjs";
import { t as CircleX } from "../_libs/lucide-react10.mjs";
import { t as Eye } from "../_libs/lucide-react12.mjs";
import { p as Shell, t as Access, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-DRpabfzF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Admin() {
	const hub = useHub();
	const [reason, setReason] = (0, import_react.useState)({});
	const [expanded, setExpanded] = (0, import_react.useState)(null);
	const pending = hub.courses.filter((c) => c.status === "pending");
	const all = hub.courses;
	const stats = [
		{
			label: "Total courses",
			value: all.length
		},
		{
			label: "Approved",
			value: all.filter((c) => c.status === "approved").length
		},
		{
			label: "Pending review",
			value: pending.length
		},
		{
			label: "Rejected",
			value: all.filter((c) => c.status === "rejected").length
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Access, {
		role: "administrator",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
			title: "Course approvals",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
					title: "Review submitted courses.",
					description: "Approve quality content for the catalogue or send it back with actionable feedback."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "analytics-stats",
					style: { marginBottom: 28 },
					children: stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: s.value })]
					}, s.label))
				}),
				pending.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					style: { marginBottom: 32 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						style: {
							fontSize: 16,
							marginBottom: 16,
							fontFamily: "Manrope,sans-serif"
						},
						children: ["Pending review — ", pending.length]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "panel",
						style: {
							padding: 0,
							overflow: "hidden"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "table-scroll",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "data-table",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Course" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Instructor" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Category" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Lessons" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Actions" })
								] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: pending.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: c.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
										c.difficulty,
										" · ",
										c.duration,
										"h"
									] })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.instructor }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.category }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.lessons.length }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "row-actions",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/course/$courseId",
												params: { courseId: c.id },
												className: "btn",
												title: "Preview course",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 13 })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												className: "btn",
												onClick: () => setExpanded(expanded === c.id ? null : c.id),
												title: "Add rejection feedback",
												children: [expanded === c.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 13 }), " Feedback"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												className: "btn primary",
												style: { gap: 7 },
												onClick: () => void hub.approve(c.id, true, ""),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 13 }), "Approve"]
											})
										]
									}) })
								] }), expanded === c.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 5,
									style: { padding: "12px 16px" },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										style: {
											display: "flex",
											gap: 8,
											alignItems: "flex-end"
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "field",
											style: {
												flex: 1,
												marginBottom: 0
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Rejection reason (required to reject)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												style: { minHeight: 70 },
												value: reason[c.id] ?? "",
												onChange: (e) => setReason((r) => ({
													...r,
													[c.id]: e.target.value
												})),
												placeholder: "Describe what needs to change before this course can be approved…"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											className: "btn",
											style: {
												color: "var(--destructive)",
												alignSelf: "flex-end",
												flexShrink: 0
											},
											disabled: !reason[c.id]?.trim(),
											onClick: () => {
												hub.approve(c.id, false, reason[c.id] ?? "");
												setExpanded(null);
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 13 }), "Reject"]
										})]
									})
								}) })] }, c.id)) })]
							})
						})
					})]
				}),
				pending.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "notice",
					style: { marginBottom: 24 },
					children: "No courses are waiting for review right now. Use the Instructor workspace to submit a new course."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					style: {
						fontSize: 16,
						marginBottom: 16,
						fontFamily: "Manrope,sans-serif"
					},
					children: ["All courses — ", all.length]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "panel",
					style: {
						padding: 0,
						overflow: "hidden"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "table-scroll",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "data-table",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Course" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Instructor" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Category" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Learners" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Rating" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Actions" })
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: all.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: c.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
									c.difficulty,
									" · ",
									c.duration,
									"h"
								] })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.instructor }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.category }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `status ${c.status}`,
									children: c.status
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.students.toLocaleString() }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.rating > 0 ? c.rating.toFixed(1) : "—" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "row-actions",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/course/$courseId",
											params: { courseId: c.id },
											className: "btn",
											title: "View course",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 13 })
										}),
										c.status === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											className: "btn",
											style: { color: "var(--destructive)" },
											onClick: () => void hub.approve(c.id, false, "Revoked by administrator."),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { size: 13 }), "Revoke"]
										}),
										(c.status === "rejected" || c.status === "pending") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											className: "btn primary",
											onClick: () => void hub.approve(c.id, true, ""),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 13 }), "Approve"]
										})
									]
								}) })
							] }, c.id)) })]
						})
					})
				})] })
			]
		})
	});
}
//#endregion
export { Admin as component };
