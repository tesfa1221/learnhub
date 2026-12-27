import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { a as evaluate, u as useHub } from "./store-BVsNh4qp.mjs";
import { p as Shell, t as Access, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/recommendations-BB8r6aqk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function bar(value, color) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: {
			display: "flex",
			alignItems: "center",
			gap: 10
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: {
				flex: 1,
				height: 8,
				background: "var(--muted)",
				borderRadius: 4,
				overflow: "hidden"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
				height: "100%",
				width: `${value * 100}%`,
				background: color,
				borderRadius: 4,
				transition: "width .4s"
			} })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			style: {
				fontSize: 10,
				minWidth: 34,
				textAlign: "right"
			},
			children: [(value * 100).toFixed(1), "%"]
		})]
	});
}
function Recommendations() {
	const hub = useHub();
	const [cf, setCf] = (0, import_react.useState)(hub.weights.cf * 100);
	const results = evaluate(hub.users, hub.courses, hub.interactions);
	function save() {
		hub.configure(cf / 100);
	}
	const cfFraction = cf / 100;
	const cbfFraction = 1 - cfFraction;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Access, {
		role: "administrator",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
			title: "Recommendations",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
					title: "Tune the recommendation engine.",
					description: "Adjust how much collaborative filtering (CF) and content-based filtering (CBF) contribute to each learner's recommendations."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "settings-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								style: {
									fontSize: 17,
									marginBottom: 10
								},
								children: "Blending weights"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								style: {
									color: "var(--muted-foreground)",
									fontSize: 12,
									lineHeight: 1.8,
									marginBottom: 22
								},
								children: "CF learns from what similar learners enjoyed. CBF matches a learner's stated interests to course content. The two scores blend into one ranked list."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "weights-bar",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									style: {
										width: `${cf}%`,
										minWidth: cf > 5 ? 40 : 0
									},
									children: cf > 10 ? `CF ${cf.toFixed(0)}%` : ""
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									style: {
										flex: 1,
										minWidth: cbfFraction * 100 > 5 ? 40 : 0
									},
									children: cbfFraction * 100 > 10 ? `CBF ${(cbfFraction * 100).toFixed(0)}%` : ""
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "weight-control",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										style: {
											fontSize: 12,
											fontWeight: 500
										},
										children: [
											"Collaborative filtering — ",
											cf.toFixed(0),
											"%"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 0,
										max: 100,
										step: 5,
										value: cf,
										onChange: (e) => setCf(Number(e.target.value))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "weight-values",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "0% CF / 100% CBF" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100% CF / 0% CBF" })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "btn primary",
								onClick: save,
								children: "Save configuration"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "algorithm-info",
								style: { marginTop: 24 },
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Current setting:" }),
										" ",
										cfFraction.toFixed(2),
										" CF · ",
										cbfFraction.toFixed(2),
										" CBF"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Live weight:" }),
										" ",
										hub.weights.cf.toFixed(2),
										" CF · ",
										hub.weights.cbf.toFixed(2),
										" CBF"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cold-start rule:" }), " new learners (<3 interactions) fall back to pure CBF."] })
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							style: {
								fontSize: 17,
								marginBottom: 10
							},
							children: "How it works"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "algorithm-info",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Cosine similarity" }), " compares a learner's interaction vector against every peer's vector to find the closest neighbours."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Content profile" }), " is built from the learner's declared interests plus a weighted average of the categories they've interacted with."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Hybrid score" }), " = CF_weight × normalised_neighbour_score + CBF_weight × content_match."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"All logic is pure TypeScript in ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										style: {
											fontSize: 10,
											background: "var(--muted)",
											padding: "2px 5px",
											borderRadius: 4
										},
										children: "src/lib/recommendations.ts"
									}),
									" with no external AI."
								] })
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					style: { marginTop: 28 },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							style: {
								fontSize: 16,
								marginBottom: 6,
								fontFamily: "Manrope,sans-serif"
							},
							children: "Offline evaluation — leave-one-out cross-validation"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "results-count",
							style: { marginBottom: 18 },
							children: "Each variant holds out the most recent interaction per student, recommends top-3, and measures whether the held-out course was predicted."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Algorithm variant" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Precision@3" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Recall@3" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "F1" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Samples" })
									] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: results.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: r.name }) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: { minWidth: 160 },
											children: bar(r.precision, "var(--green)")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: { minWidth: 160 },
											children: bar(r.recall, "var(--blue)")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											style: { minWidth: 160 },
											children: bar(r.f1, "var(--purple)")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r.samples })
									] }, r.name)) })]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "field-hint",
							style: { marginTop: 12 },
							children: [
								"Metrics are low due to the small demo dataset (8 student peers, sparse interactions). The evaluation logic in ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									style: { fontSize: 10 },
									children: "recommendations.ts"
								}),
								" scales correctly with real data."
							]
						})
					]
				})
			]
		})
	});
}
//#endregion
export { Recommendations as component };
