import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { u as useHub } from "./store-BVsNh4qp.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { a as ShieldCheck } from "../_libs/lucide-react5.mjs";
import { t as CircleAlert } from "../_libs/lucide-react8.mjs";
import { t as CircleCheck } from "../_libs/lucide-react9.mjs";
import { p as Shell, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
import { t as Route } from "./verify-BCuButU2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/verify-BqiO8b45.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Verify() {
	const hub = useHub();
	const search = Route.useSearch();
	const [code, setCode] = (0, import_react.useState)(search.code ?? "");
	const [checked, setChecked] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [result, setResult] = (0, import_react.useState)({ valid: false });
	async function check(e) {
		e.preventDefault();
		if (!code.trim()) return;
		setLoading(true);
		setChecked(false);
		try {
			const r = await hub.verifyCertificate(code.trim().toUpperCase());
			setResult(r);
		} catch {
			setResult({ valid: false });
		} finally {
			setChecked(true);
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		title: "Certificate verification",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: "An achievement you can verify.",
			description: "Check a LearnHub certificate's verification code."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "panel",
			style: { maxWidth: 550 },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "notice",
					children: [
						"Verification codes have the form ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "LH-USER-COURSE" }),
						". The code appears on every issued certificate."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: check,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "field",
						children: ["Verification code", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							required: true,
							"aria-label": "Verification code",
							value: code,
							onChange: (e) => {
								setCode(e.target.value);
								setChecked(false);
							},
							placeholder: "LH-STUDENT-REACT",
							style: {
								textTransform: "uppercase",
								letterSpacing: 1
							}
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "btn primary",
						disabled: loading,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 15 }), loading ? "Checking…" : "Verify certificate"]
					})]
				}),
				checked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "notification",
					style: { marginTop: 20 },
					children: [result.valid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { style: { color: "var(--green)" } }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { style: { color: "var(--destructive)" } }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: result.valid ? "Valid LearnHub certificate" : "Certificate not found" }),
						result.valid && result.userName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: result.userName }),
							" successfully completed",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: result.courseTitle }),
							"."
						] }),
						!result.valid && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"No matching certificate found. Check the code and try again, or",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/certificates",
								style: { color: "var(--green)" },
								children: "view your own certificates"
							}),
							"."
						] })
					] })]
				})
			]
		})]
	});
}
//#endregion
export { Verify as component };
