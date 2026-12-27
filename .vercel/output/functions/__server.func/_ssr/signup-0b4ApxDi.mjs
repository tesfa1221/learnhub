import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { r as categories, u as useHub } from "./store-BVsNh4qp.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { t as useNavigate } from "../_libs/tanstack__react-router3.mjs";
import { t as GraduationCap } from "../_libs/lucide-react.mjs";
import { t as ArrowLeft } from "../_libs/lucide-react3.mjs";
import { t as Check } from "../_libs/lucide-react7.mjs";
import { t as EyeOff } from "../_libs/lucide-react11.mjs";
import { t as Eye } from "../_libs/lucide-react12.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/signup-0b4ApxDi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Signup() {
	const hub = useHub();
	const navigate = useNavigate();
	const [step, setStep] = (0, import_react.useState)(1);
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		email: "",
		password: "",
		confirm: "",
		role: "student"
	});
	const [interests, setInterests] = (0, import_react.useState)([]);
	const [showPw, setShowPw] = (0, import_react.useState)(false);
	const [showConfirm, setShowConfirm] = (0, import_react.useState)(false);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [loading, setLoading] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (hub.ready && hub.user) navigate({ to: "/dashboard" });
	}, [
		hub.ready,
		hub.user,
		navigate
	]);
	function set(key, value) {
		setForm((prev) => ({
			...prev,
			[key]: value
		}));
		setErrors((prev) => {
			const copy = { ...prev };
			delete copy[key];
			delete copy["general"];
			return copy;
		});
	}
	function validateStep1() {
		const errs = {};
		if (!form.name.trim()) errs.name = "Name is required.";
		if (!form.email.trim()) errs.email = "Email is required.";
		else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email address.";
		if (!form.password) errs.password = "Password is required.";
		else if (form.password.length < 8) errs.password = "Password must be at least 8 characters.";
		if (form.password !== form.confirm) errs.confirm = "Passwords do not match.";
		setErrors(errs);
		return Object.keys(errs).length === 0;
	}
	function handleStep1(e) {
		e.preventDefault();
		if (!validateStep1()) return;
		if (form.role === "instructor") submit([]);
		else setStep(2);
	}
	function toggleInterest(cat) {
		setInterests((prev) => prev.includes(cat) ? prev.filter((x) => x !== cat) : [...prev, cat]);
		setErrors((prev) => {
			const copy = { ...prev };
			delete copy["interests"];
			return copy;
		});
	}
	async function submit(selectedInterests) {
		if (form.role === "student" && selectedInterests.length === 0) {
			setErrors((prev) => ({
				...prev,
				interests: "Select at least one interest."
			}));
			return;
		}
		setLoading(true);
		setErrors({});
		try {
			await hub.register(form.name.trim(), form.email.trim(), form.password, form.role, selectedInterests);
			navigate({ to: "/dashboard" });
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Registration failed. Please try again.";
			setErrors({ general: msg });
			setStep(1);
		} finally {
			setLoading(false);
		}
	}
	function handleStep2(e) {
		e.preventDefault();
		submit(interests);
	}
	if (!hub.ready) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "auth-layout",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "auth-story",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "brand",
					style: { color: "var(--hero-text)" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-mark",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 23 })
						}),
						"LearnHub",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-dot",
							children: "."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
					"Start your",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"learning ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "journey." })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "50+ expert-led courses, real certificates, and a community of curious learners — all free, always." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					style: {
						listStyle: "none",
						padding: 0,
						margin: "auto 0 0",
						display: "flex",
						flexDirection: "column",
						gap: 10
					},
					children: [
						"Free to join, free to learn",
						"Earn real certificates",
						"Track your progress",
						"Learn at your own pace"
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: 9,
							fontSize: 12,
							color: "color-mix(in oklch,var(--hero-text) 70%,transparent)"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
							size: 14,
							style: { color: "var(--lime)" }
						}), item]
					}, item))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "auth-form-wrap",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "auth-form",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "auth-steps",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `auth-step ${step === 1 ? "active" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "auth-step-num",
								children: "1"
							}), "Your details"]
						}), form.role === "student" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "auth-step-divider" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `auth-step ${step === 2 ? "active" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "auth-step-num",
								children: "2"
							}), "Interests"]
						})] })]
					}),
					errors.general && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "error-text",
						role: "alert",
						children: errors.general
					}),
					step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Create your account" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Join thousands of learners. It's free, always." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleStep1,
							noValidate: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field",
									children: [
										"Full name",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											autoComplete: "name",
											value: form.name,
											onChange: (e) => set("name", e.target.value),
											placeholder: "Your full name",
											"aria-invalid": !!errors.name
										}),
										errors.name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "auth-field-error",
											children: errors.name
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field",
									children: [
										"Email address",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "email",
											autoComplete: "email",
											value: form.email,
											onChange: (e) => set("email", e.target.value),
											placeholder: "you@example.com",
											"aria-invalid": !!errors.email
										}),
										errors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "auth-field-error",
											children: errors.email
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field",
									children: [
										"Password",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "password-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: showPw ? "text" : "password",
												autoComplete: "new-password",
												value: form.password,
												onChange: (e) => set("password", e.target.value),
												placeholder: "Minimum 8 characters",
												"aria-invalid": !!errors.password
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "password-toggle",
												"aria-label": showPw ? "Hide password" : "Show password",
												onClick: () => setShowPw((v) => !v),
												children: showPw ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 16 })
											})]
										}),
										errors.password && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "auth-field-error",
											children: errors.password
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "field",
									children: [
										"Confirm password",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "password-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: showConfirm ? "text" : "password",
												autoComplete: "new-password",
												value: form.confirm,
												onChange: (e) => set("confirm", e.target.value),
												placeholder: "Repeat your password",
												"aria-invalid": !!errors.confirm
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "password-toggle",
												"aria-label": showConfirm ? "Hide" : "Show",
												onClick: () => setShowConfirm((v) => !v),
												children: showConfirm ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 16 })
											})]
										}),
										errors.confirm && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "auth-field-error",
											children: errors.confirm
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: { marginBottom: 18 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											fontSize: 12,
											marginBottom: 10
										},
										children: "I want to"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "role-select-grid",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: `role-option ${form.role === "student" ? "selected" : ""}`,
											onClick: () => set("role", "student"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Learn" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Enroll in courses, track progress, earn certificates" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: `role-option ${form.role === "instructor" ? "selected" : ""}`,
											onClick: () => set("role", "instructor"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Teach" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Create courses and reach thousands of learners" })]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "btn primary",
									type: "submit",
									disabled: loading,
									children: form.role === "student" ? "Next: choose interests" : loading ? "Creating account…" : "Create account"
								})
							]
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn",
							style: {
								marginBottom: 16,
								gap: 7,
								alignSelf: "flex-start"
							},
							onClick: () => setStep(1),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 14 }), " Back"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "What do you want to learn?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Select at least one topic. This helps us recommend the right courses for you." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleStep2,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "interest-grid",
									children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: `interest-chip ${interests.includes(cat) ? "selected" : ""}`,
										onClick: () => toggleInterest(cat),
										children: [interests.includes(cat) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 12 }), cat]
									}, cat))
								}),
								errors.interests && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "auth-field-error",
									style: { marginBottom: 12 },
									children: errors.interests
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "btn primary",
									type: "submit",
									disabled: loading || interests.length === 0,
									children: loading ? "Creating account…" : `Create account${interests.length > 0 ? ` with ${interests.length} interest${interests.length > 1 ? "s" : ""}` : ""}`
								})
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
						style: {
							marginTop: 20,
							display: "block",
							textAlign: "center"
						},
						children: ["Already have an account? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/login",
							style: { color: "var(--green)" },
							children: "Sign in →"
						})]
					})
				]
			})
		})]
	});
}
//#endregion
export { Signup as component };
