import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as categories, u as useHub } from "./store-BVsNh4qp.mjs";
import { t as useNavigate } from "../_libs/tanstack__react-router3.mjs";
import { l as Moon, t as Sun, u as LogOut } from "../_libs/lucide-react5.mjs";
import { t as Check } from "../_libs/lucide-react7.mjs";
import { t as EyeOff } from "../_libs/lucide-react11.mjs";
import { t as Eye } from "../_libs/lucide-react12.mjs";
import { t as Trash2 } from "../_libs/lucide-react18.mjs";
import { a as DialogContent, i as Dialog, o as DialogDescription, p as Shell, s as DialogTitle, t as Access, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-B8k3I3id.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Settings() {
	const hub = useHub();
	const navigate = useNavigate();
	const [name, setName] = (0, import_react.useState)(hub.user?.name ?? "");
	const [email, setEmail] = (0, import_react.useState)(hub.user?.email ?? "");
	const [interests, setInterests] = (0, import_react.useState)(hub.user?.interests ?? []);
	const [currentPw, setCurrentPw] = (0, import_react.useState)("");
	const [newPw, setNewPw] = (0, import_react.useState)("");
	const [showPw, setShowPw] = (0, import_react.useState)(false);
	const [confirmDelete, setConfirmDelete] = (0, import_react.useState)(false);
	function saveProfile(e) {
		e.preventDefault();
		if (!hub.user) return;
		hub.updateProfile(name.trim() || hub.user.name, email.trim() || hub.user.email);
	}
	function handleChangePassword(e) {
		e.preventDefault();
		if (currentPw.length === 0 || newPw.length < 8) {
			toast.error("Password must be at least 8 characters.");
			return;
		}
		hub.changePassword(currentPw, newPw).then(() => {
			setCurrentPw("");
			setNewPw("");
			toast.success("Password updated successfully.");
		}).catch((err) => toast.error(err instanceof Error ? err.message : "Password update failed."));
	}
	function toggleInterest(cat) {
		setInterests((prev) => prev.includes(cat) ? prev.filter((x) => x !== cat) : [...prev, cat]);
	}
	function saveInterests() {
		if (hub.user?.role !== "student") return;
		hub.updateInterests(interests).catch((err) => toast.error(err instanceof Error ? err.message : "Interests could not be updated."));
	}
	function handleLogout() {
		hub.logout();
		navigate({ to: "/login" });
	}
	function handleDeleteAccount() {
		hub.deleteAccount();
		toast.success("Account deleted. We hope to see you again.");
		navigate({ to: "/" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Access, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		title: "Settings",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				title: "Your account settings.",
				description: "Manage your profile, appearance, and account preferences."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "settings-grid",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Profile" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Your display name and email shown across the workspace." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: saveProfile,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "field",
										children: ["Display name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: name,
											onChange: (e) => setName(e.target.value),
											placeholder: "Your name"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "field",
										children: ["Email address", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "email",
											value: email,
											onChange: (e) => setEmail(e.target.value),
											placeholder: "you@example.com"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "btn primary",
										type: "submit",
										children: "Save profile"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Change password" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Update your password. Use at least 8 characters." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleChangePassword,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "field",
										children: ["Current password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: showPw ? "text" : "password",
											value: currentPw,
											onChange: (e) => setCurrentPw(e.target.value),
											placeholder: "Your current password",
											autoComplete: "current-password"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "field",
										children: ["New password", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "password-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: showPw ? "text" : "password",
												value: newPw,
												onChange: (e) => setNewPw(e.target.value),
												placeholder: "Minimum 8 characters"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "password-toggle",
												"aria-label": showPw ? "Hide" : "Show",
												onClick: () => setShowPw((v) => !v),
												children: showPw ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 16 })
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "btn primary",
										type: "submit",
										disabled: newPw.length === 0 || currentPw.length === 0,
										children: "Update password"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Appearance" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Choose how the interface looks." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "btn",
								style: { gap: 10 },
								onClick: () => hub.setDark((v) => !v),
								children: [hub.dark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { size: 16 }), hub.dark ? "Switch to light mode" : "Switch to dark mode"]
							})
						]
					}),
					hub.user?.role === "student" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel",
						style: { gridColumn: "1 / -1" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Learning interests" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Select the topics you care about most. Your interests shape the recommendations you receive on the dashboard and in the course catalogue." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "category-chips",
								style: {
									marginBottom: 18,
									marginTop: 14
								},
								children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `chip ${interests.includes(cat) ? "selected" : ""}`,
									onClick: () => toggleInterest(cat),
									style: {
										display: "flex",
										alignItems: "center",
										gap: 5
									},
									children: [interests.includes(cat) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 11 }), cat]
								}, cat))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "btn primary",
								onClick: saveInterests,
								disabled: interests.length === 0,
								children: "Save interests"
							}),
							interests.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "field-hint",
								style: { marginTop: 8 },
								children: "Select at least one interest."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Session" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Sign out of your account on this device." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "btn",
								style: { gap: 9 },
								onClick: handleLogout,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 15 }), "Sign out"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Delete account" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Permanently delete your account and all associated data. This cannot be undone." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "btn",
								style: {
									color: "var(--destructive)",
									borderColor: "var(--destructive)",
									gap: 9
								},
								onClick: () => setConfirmDelete(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 15 }), "Delete account"]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: confirmDelete,
				onOpenChange: setConfirmDelete,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Delete your account?" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "This will permanently remove your account, progress, and certificates. This action cannot be undone." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							gap: 10,
							marginTop: 8
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn",
							onClick: () => setConfirmDelete(false),
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn primary",
							style: {
								background: "var(--destructive)",
								borderColor: "var(--destructive)"
							},
							onClick: handleDeleteAccount,
							children: "Yes, delete account"
						})]
					})
				] })
			})
		]
	}) });
}
//#endregion
export { Settings as component };
