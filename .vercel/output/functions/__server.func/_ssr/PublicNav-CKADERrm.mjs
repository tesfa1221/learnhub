import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { u as useHub } from "./store-BVsNh4qp.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { t as useRouterState } from "../_libs/tanstack__react-router4.mjs";
import { t as GraduationCap } from "../_libs/lucide-react.mjs";
import { n as Menu, t as X } from "../_libs/lucide-react14.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PublicNav-CKADERrm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PublicNav() {
	const hub = useHub();
	const [open, setOpen] = (0, import_react.useState)(false);
	const path = useRouterState({ select: (s) => s.location.pathname });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: "public-nav",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "public-nav-inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "brand public-brand",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-mark",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 21 })
						}),
						"LearnHub",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-dot",
							children: "."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `public-nav-links ${open ? "is-open" : ""}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/courses",
							className: `public-nav-link ${path === "/courses" ? "active" : ""}`,
							onClick: () => setOpen(false),
							children: "Courses"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/about",
							className: `public-nav-link ${path === "/about" ? "active" : ""}`,
							onClick: () => setOpen(false),
							children: "About"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/pricing",
							className: `public-nav-link ${path === "/pricing" ? "active" : ""}`,
							onClick: () => setOpen(false),
							children: "Pricing"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "public-nav-actions",
					children: hub.user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/dashboard",
						className: "btn primary",
						style: { fontSize: 12 },
						children: "Go to dashboard"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/login",
						className: "btn",
						style: { fontSize: 12 },
						children: "Log in"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/signup",
						className: "btn primary",
						style: { fontSize: 12 },
						children: "Get started free"
					})] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "public-nav-toggle icon-button",
					"aria-label": open ? "Close menu" : "Open menu",
					onClick: () => setOpen((v) => !v),
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 22 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 22 })
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "public-nav-mobile",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/courses",
					className: "public-nav-link",
					onClick: () => setOpen(false),
					children: "Courses"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/about",
					className: "public-nav-link",
					onClick: () => setOpen(false),
					children: "About"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/pricing",
					className: "public-nav-link",
					onClick: () => setOpen(false),
					children: "Pricing"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						display: "flex",
						gap: 10,
						marginTop: 8
					},
					children: hub.user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/dashboard",
						className: "btn primary",
						onClick: () => setOpen(false),
						style: {
							flex: 1,
							justifyContent: "center"
						},
						children: "Go to dashboard"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/login",
						className: "btn",
						onClick: () => setOpen(false),
						style: {
							flex: 1,
							justifyContent: "center"
						},
						children: "Log in"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/signup",
						className: "btn primary",
						onClick: () => setOpen(false),
						style: {
							flex: 1,
							justifyContent: "center"
						},
						children: "Sign up"
					})] })
				})
			]
		})]
	});
}
//#endregion
export { PublicNav as t };
