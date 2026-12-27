import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { u as useHub } from "./store-BVsNh4qp.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { t as useNavigate } from "../_libs/tanstack__react-router3.mjs";
import { t as GraduationCap } from "../_libs/lucide-react.mjs";
import { a as Award, i as BookOpen, n as ChevronUp, r as ChevronDown, t as Users } from "../_libs/lucide-react6.mjs";
import { t as EyeOff } from "../_libs/lucide-react11.mjs";
import { t as Eye } from "../_libs/lucide-react12.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-BLzSFQ71.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var demoAccounts = [
	{
		name: "Alex Johnson",
		email: "alex@learnhub.demo",
		password: "student123",
		role: "Student",
		description: "Explore courses, track progress, earn certificates."
	},
	{
		name: "Sarah Johnson",
		email: "sarah@learnhub.demo",
		password: "instructor123",
		role: "Instructor",
		description: "Build and manage courses, view learner analytics."
	},
	{
		name: "Jordan Lee",
		email: "jordan@learnhub.demo",
		password: "admin123",
		role: "Administrator",
		description: "Approve content, manage users, tune recommendations."
	}
];
function Login() {
	const hub = useHub();
	const navigate = useNavigate();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPw, setShowPw] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [fieldErrors, setFieldErrors] = (0, import_react.useState)({});
	const [showDemo, setShowDemo] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (hub.ready && hub.user) navigate({ to: "/dashboard" });
	}, [
		hub.ready,
		hub.user,
		navigate
	]);
	function validate() {
		const errs = {};
		if (!email.trim()) errs.email = "Email is required.";
		else if (!/\S+@\S+\.\S+/.test(email)) errs.email = "Enter a valid email address.";
		if (!password) errs.password = "Password is required.";
		setFieldErrors(errs);
		return Object.keys(errs).length === 0;
	}
	async function handleSubmit(e) {
		e.preventDefault();
		setError("");
		if (!validate()) return;
		setLoading(true);
		try {
			await hub.login(email.trim(), password);
			navigate({ to: "/dashboard" });
		} catch (err) {
			setError(err instanceof Error ? err.message : "Sign in failed. Please try again.");
		} finally {
			setLoading(false);
		}
	}
	async function pickDemo(acc) {
		setLoading(true);
		setError("");
		try {
			await hub.login(acc.email, acc.password);
			navigate({ to: "/dashboard" });
		} catch (err) {
			setError(err instanceof Error ? err.message : "Demo login failed.");
		} finally {
			setLoading(false);
		}
	}
	function handleForgotPassword() {
		toast.info("Password reset is not available in this demo.");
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
					"Your next chapter",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"starts ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "here." })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Build new skills, follow your curiosity, and become the person you want to be — one lesson at a time." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					style: {
						display: "flex",
						gap: 24,
						marginTop: "auto",
						flexWrap: "wrap"
					},
					children: [
						{
							Icon: BookOpen,
							label: "50 courses"
						},
						{
							Icon: Award,
							label: "Certificates"
						},
						{
							Icon: Users,
							label: "Community"
						}
					].map(({ Icon, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: 8,
							fontSize: 11,
							opacity: .7
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 15 }), label]
					}, label))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "auth-form-wrap",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "auth-form",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Welcome back" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Sign in to your account to continue learning." }),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "error-text",
						role: "alert",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmit,
						noValidate: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "field",
								children: [
									"Email address",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "email",
										autoComplete: "email",
										value: email,
										onChange: (e) => {
											setEmail(e.target.value);
											setFieldErrors((prev) => {
												const { email: _, ...rest } = prev;
												return rest;
											});
										},
										placeholder: "you@example.com",
										"aria-invalid": !!fieldErrors.email
									}),
									fieldErrors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "auth-field-error",
										children: fieldErrors.email
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "field",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										style: {
											display: "flex",
											justifyContent: "space-between",
											alignItems: "center"
										},
										children: ["Password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "auth-demo-toggle",
											onClick: handleForgotPassword,
											children: "Forgot password?"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "password-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: showPw ? "text" : "password",
											autoComplete: "current-password",
											value: password,
											onChange: (e) => {
												setPassword(e.target.value);
												setFieldErrors((prev) => {
													const { password: _, ...rest } = prev;
													return rest;
												});
											},
											placeholder: "Enter your password",
											"aria-invalid": !!fieldErrors.password
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "password-toggle",
											"aria-label": showPw ? "Hide password" : "Show password",
											onClick: () => setShowPw((v) => !v),
											children: showPw ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 16 })
										})]
									}),
									fieldErrors.password && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "auth-field-error",
										children: fieldErrors.password
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "btn primary",
								type: "submit",
								disabled: loading,
								style: { marginTop: 4 },
								children: loading ? "Signing in…" : "Sign in"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "auth-demo",
						style: { marginTop: 20 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "auth-demo-toggle",
							style: {
								display: "flex",
								alignItems: "center",
								gap: 5
							},
							onClick: () => setShowDemo((v) => !v),
							children: [showDemo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 13 }), "Try a demo account"]
						}), showDemo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: {
								marginTop: 10,
								display: "grid",
								gap: 8
							},
							children: demoAccounts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "btn",
								disabled: loading,
								style: {
									flexDirection: "column",
									alignItems: "flex-start",
									gap: 3,
									padding: "12px 14px",
									textAlign: "left"
								},
								onClick: () => void pickDemo(a),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										style: { fontSize: 12 },
										children: [
											a.name,
											" · ",
											a.role
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: {
											fontSize: 10,
											color: "var(--muted-foreground)"
										},
										children: a.email
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: {
											fontSize: 10,
											color: "var(--muted-foreground)",
											fontWeight: 400
										},
										children: a.description
									})
								]
							}, a.email))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
						style: {
							marginTop: 20,
							display: "block",
							textAlign: "center"
						},
						children: ["Don't have an account? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/signup",
							style: { color: "var(--green)" },
							children: "Sign up free →"
						})]
					})
				]
			})
		})]
	});
}
//#endregion
export { Login as component };
