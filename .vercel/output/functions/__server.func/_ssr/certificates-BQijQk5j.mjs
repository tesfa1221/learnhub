import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as API_ENABLED, u as useHub } from "./store-BVsNh4qp.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { t as GraduationCap } from "../_libs/lucide-react.mjs";
import { a as ShieldCheck } from "../_libs/lucide-react5.mjs";
import { a as Award } from "../_libs/lucide-react6.mjs";
import { t as Printer } from "../_libs/lucide-react15.mjs";
import { c as Empty, p as Shell, t as Access, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/certificates-BQijQk5j.js
var import_jsx_runtime = require_jsx_runtime();
function certificateCode(userId, courseId) {
	return `LH-${userId}-${courseId}`.toUpperCase();
}
function formatIssueDate(d) {
	return d.toLocaleDateString("en-US", {
		year: "numeric",
		month: "long",
		day: "numeric"
	});
}
function Certificates() {
	const hub = useHub();
	const today = formatIssueDate(/* @__PURE__ */ new Date());
	const earned = API_ENABLED ? hub.certificates.map((cert) => ({
		code: cert.code,
		course: hub.courses.find((c) => c.id === cert.courseId)
	})).filter((entry) => Boolean(entry.course)) : hub.courses.filter(hub.certified).map((c) => ({
		code: certificateCode(hub.user?.id ?? "", c.id),
		course: c
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Access, {
		role: "student",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
			title: "Certificates",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				title: "Your effort, recognized.",
				description: "Complete every lesson and pass the course quiz to celebrate your achievement."
			}), earned.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "notice",
				children: "Demo certificates recognize sample learning only. They are not accredited credentials, and verification lasts only within this session."
			}), earned.map(({ code, course }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "certificate",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "brand",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {}), "LearnHub."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { size: 48 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: "A NEW CHAPTER, COMPLETED"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Certificate of Completion" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This is proudly presented to" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "recipient",
						children: hub.user?.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "for successfully completing all lessons and the assessment for" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: course.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "With curiosity, dedication, and a commitment to lifelong learning." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "certificate-meta",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Issued ", today] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: code }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [course.instructor, " · Instructor"] })
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "print-actions",
				style: {
					display: "flex",
					justifyContent: "center",
					gap: 12
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "btn primary",
					onClick: () => window.print(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { size: 15 }), "Print / Save as PDF"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/verify",
					search: { code },
					className: "btn",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 15 }), "Verify certificate"]
				})]
			})] }, course.id))] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
				title: "Great things take a little effort",
				text: "Your first certificate is one completed course away. Finish every lesson and pass its quiz to earn it."
			})]
		})
	});
}
//#endregion
export { certificateCode, Certificates as component };
