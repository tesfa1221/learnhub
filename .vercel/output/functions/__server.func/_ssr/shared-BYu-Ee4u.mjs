import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as categoryImages, u as useHub } from "./store-BVsNh4qp.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { t as useNavigate } from "../_libs/tanstack__react-router3.mjs";
import { t as useRouterState } from "../_libs/tanstack__react-router4.mjs";
import { t as GraduationCap } from "../_libs/lucide-react.mjs";
import { _ as ChartNoAxesCombined, a as ShieldCheck, c as Play, d as LayoutDashboard, f as Heart, g as ChevronRight, h as CircleQuestionMark, i as SlidersHorizontal, l as Moon, m as Clock, n as Star, o as Settings, p as Compass, r as Sparkles, s as Search, t as Sun, u as LogOut, v as Bell, y as ArrowUpRight } from "../_libs/lucide-react5.mjs";
import { a as Award, i as BookOpen, n as ChevronUp, r as ChevronDown, t as Users } from "../_libs/lucide-react6.mjs";
import { t as Check } from "../_libs/lucide-react7.mjs";
import { n as Menu, t as X } from "../_libs/lucide-react14.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog~users-CZobhvuc~settings-B8k3I3id~saved-Z4eWStBo~recommendation~mhlhgenk+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as SelectItemIndicator, c as SelectPortal, d as SelectSeparator$1, f as SelectTrigger$1, i as SelectItem$1, l as SelectScrollDownButton$1, m as SelectViewport, n as SelectContent$1, o as SelectItemText, p as SelectValue$1, r as SelectIcon, s as SelectLabel$1, t as Select$1, u as SelectScrollUpButton$1 } from "../_libs/@radix-ui/react-select~users-CZobhvuc~settings-B8k3I3id~saved-Z4eWStBo~recommendation~hgxuhz3h+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shared-BYu-Ee4u.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var Select = Select$1;
var SelectValue = SelectValue$1;
var SelectTrigger = import_react.forwardRef(({ className, size = "default", children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
	ref,
	"data-size": size,
	className: cn("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[size=sm]:h-8 data-[placeholder]:text-muted-foreground focus:outline-hidden focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 opacity-50" })
	})]
}));
SelectTrigger.displayName = SelectTrigger$1.displayName;
var SelectScrollUpButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" })
}));
SelectScrollUpButton.displayName = SelectScrollUpButton$1.displayName;
var SelectScrollDownButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
}));
SelectScrollDownButton.displayName = SelectScrollDownButton$1.displayName;
var SelectContent = import_react.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent$1, {
	ref,
	className: cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className),
	position,
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
			className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})
	]
}) }));
SelectContent.displayName = SelectContent$1.displayName;
var SelectLabel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", className),
	...props
}));
SelectLabel.displayName = SelectLabel$1.displayName;
var SelectItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
	ref,
	className: cn("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm focus:outline-hidden focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children })]
}));
SelectItem.displayName = SelectItem$1.displayName;
var SelectSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
SelectSeparator.displayName = SelectSeparator$1.displayName;
function Choice({ value, onChange, options, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
		value,
		onValueChange: onChange,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
			"aria-label": label,
			className: "choice",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: options.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
			value: x,
			children: x
		}, x)) })]
	});
}
function Shell({ children, title = "Overview" }) {
	const hub = useHub();
	const navigate = useNavigate();
	const [mobile, setMobile] = (0, import_react.useState)(false);
	const [notifications, setNotifications] = (0, import_react.useState)(false);
	const [help, setHelp] = (0, import_react.useState)(false);
	const path = useRouterState({ select: (s) => s.location.pathname });
	const links = hub.user?.role === "instructor" ? [
		[
			"/dashboard",
			"Overview",
			LayoutDashboard
		],
		[
			"/instructor",
			"My courses",
			BookOpen
		],
		[
			"/analytics",
			"Analytics",
			ChartNoAxesCombined
		]
	] : hub.user?.role === "administrator" ? [
		[
			"/dashboard",
			"Overview",
			LayoutDashboard
		],
		[
			"/admin",
			"Course approvals",
			ShieldCheck
		],
		[
			"/users",
			"User management",
			Users
		],
		[
			"/recommendations",
			"Recommendations",
			SlidersHorizontal
		],
		[
			"/analytics",
			"Analytics",
			ChartNoAxesCombined
		]
	] : [
		[
			"/dashboard",
			"Overview",
			LayoutDashboard
		],
		[
			"/courses",
			"Explore courses",
			Compass
		],
		[
			"/learning",
			"My learning",
			BookOpen
		],
		[
			"/saved",
			"Saved courses",
			Heart
		],
		[
			"/analytics",
			"My analytics",
			ChartNoAxesCombined
		],
		[
			"/certificates",
			"Certificates",
			Award
		]
	];
	function handleLogout() {
		hub.logout();
		navigate({ to: "/login" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "layout",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: `sidebar ${mobile ? "is-open" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "brand",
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "mobile-close icon-button",
						"aria-label": "Close navigation",
						onClick: () => setMobile(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "workspace",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "workspace-icon",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 19 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Personal workspace" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [hub.user?.role ?? "Guest", " account"] })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 14 })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "nav-label",
						children: "WORKSPACE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { children: links.map(([to, label, Icon]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to,
						className: `nav-item ${path === to ? "active" : ""}`,
						onClick: () => setMobile(false),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 19 }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
							label === "My learning" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "nav-count",
								children: hub.myEnrolled.length
							})
						]
					}, to)) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sidebar-bottom",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "growth-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "growth-icon",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 20 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
										"A little every day.",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"A lot over time."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"Your next chapter is one",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"lesson away."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/courses",
										children: ["Discover something new ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 14 })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "nav-item",
								onClick: () => setHelp(true),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { size: 19 }),
									"Help & resources",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 15 })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/settings",
								className: `nav-item ${path === "/settings" ? "active" : ""}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { size: 19 }), "Settings"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sidebar-profile",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "avatar",
										children: hub.user?.name.split(" ").map((x) => x[0]).join("") ?? "G"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: hub.user?.name ?? "Guest" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: hub.user?.role === "student" ? "Lifelong learner" : hub.user?.role ?? "Welcome" })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										"aria-label": "Sign out",
										style: {
											marginLeft: "auto",
											background: "transparent",
											border: 0,
											color: "var(--muted-foreground)",
											cursor: "pointer",
											display: "grid",
											placeItems: "center",
											padding: 4
										},
										onClick: handleLogout,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 17 })
									})
								]
							})
						]
					})
				]
			}),
			mobile && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "nav-backdrop",
				"aria-label": "Dismiss navigation",
				onClick: () => setMobile(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "main-area",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "topbar",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "topbar-title",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "icon-button mobile-menu",
									"aria-label": "Open navigation",
									onClick: () => setMobile(true),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 22 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Workspace" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 13 }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/courses",
							className: "global-search",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 17 }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Search for something to learn..." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", { children: "⌘ K" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "topbar-actions",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "icon-button",
									"aria-label": "Toggle colour theme",
									onClick: () => hub.setDark((v) => !v),
									children: hub.dark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { size: 19 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { size: 19 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "icon-button notification-button",
									"aria-label": "Notifications",
									onClick: () => setNotifications(true),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { size: 19 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/settings",
									className: "avatar small-avatar",
									"aria-label": "Account settings",
									children: hub.user?.name.split(" ").map((x) => x[0]).join("") ?? "G"
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "main-content",
					children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
						className: "page-footer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" LearnHub. Keep your curiosity alive."
						] })
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: notifications,
				onOpenChange: setNotifications,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Your learning updates" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "A little encouragement for your next chapter." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "notification",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Your recommendations are ready" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Discover courses chosen from your interests and similar learners." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/courses",
								onClick: () => setNotifications(false),
								children: "Explore courses →"
							})
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "notification",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pick up where you left off" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Your enrolled courses are waiting in My learning." })] })]
					})
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: help,
				onOpenChange: setHelp,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Make the most of LearnHub" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Your guide to learning on LearnHub." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Explore courses, enroll, complete every lesson, and pass the course quiz to earn a certificate. Save courses to revisit and leave ratings on enrolled courses." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						style: { marginTop: 12 },
						children: "Instructors can create and manage courses. Administrators approve content, manage users, and tune the recommendation engine."
					})
				] })
			})
		]
	});
}
function PageHeading({ eyebrow, title, description, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-heading",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "eyebrow",
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description })
		] }), action]
	});
}
function SectionHeading({ title, description, link, linkText = "View all" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "section-heading",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description })] }), link && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: link,
			children: [linkText, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 15 })]
		})]
	});
}
function Progress({ value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "progress-track",
		role: "progressbar",
		"aria-valuenow": value,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: `${value}%` } })
	});
}
function CourseCard({ course, reason }) {
	const hub = useHub();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "course-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/course/$courseId",
				params: { courseId: course.id },
				className: "course-art",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: course.image,
					alt: `${course.category} course illustration`,
					loading: "lazy",
					onError: (e) => {
						const el = e.target;
						const fb = categoryImages[course.category];
						if (fb && el.src !== fb) el.src = fb;
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "difficulty",
					children: course.difficulty
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: `save-button ${hub.favorites.includes(course.id) ? "saved" : ""}`,
				"aria-label": `${hub.favorites.includes(course.id) ? "Unsave" : "Save"} ${course.title}`,
				disabled: hub.user?.role !== "student",
				onClick: () => void hub.favorite(course.id).catch((err) => toast.error(err instanceof Error ? err.message : "Could not update saved courses.")),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
					size: 16,
					fill: hub.favorites.includes(course.id) ? "currentColor" : "none"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "course-card-body",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `category-label ${course.category === "UI/UX Design" ? "design" : course.category === "Data Science" ? "data" : ""}`,
						children: course.category
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/course/$courseId",
						params: { courseId: course.id },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: course.title })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "instructor-name",
						children: course.instructor
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "course-meta",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
								size: 13,
								className: "rating-star",
								fill: "currentColor"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: course.rating }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
								"(",
								course.students.toLocaleString(),
								")"
							] })
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { size: 13 }),
							course.duration,
							" hours"
						] })]
					})
				]
			}),
			reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "recommend-reason",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: reason })]
			})
		]
	});
}
function LearningCard({ course }) {
	const hub = useHub();
	const done = course.lessons.filter((l) => hub.myCompleted.includes(l.id)).length;
	const value = Math.round(done / course.lessons.length * 100);
	const lesson = course.lessons.find((l) => !hub.myCompleted.includes(l.id)) ?? course.lessons[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "learning-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: course.image,
				alt: `${course.category} illustration`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "learning-card-content",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "category-label",
						children: course.category
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/course/$courseId",
						params: { courseId: course.id },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: course.title })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: lesson?.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "learning-progress",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [value, "%"] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
						done,
						" of ",
						course.lessons.length,
						" lessons completed"
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/learn/$courseId",
				params: { courseId: course.id },
				className: "resume-button",
				"aria-label": `Continue ${course.title}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
					size: 15,
					fill: "currentColor"
				})
			})
		]
	});
}
function Empty({ title, text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "empty-state",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 35 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: text }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/courses",
				className: "btn primary",
				children: ["Explore courses ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 16 })]
			})
		]
	});
}
function Access({ role, children }) {
	const hub = useHub();
	const navigate = useNavigate();
	if (!hub.ready) return null;
	if (!hub.user) {
		navigate({ to: "/login" });
		return null;
	}
	if (role && hub.user.role !== role) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "This workspace belongs to another role",
		text: "Contact an administrator if you believe this is an error."
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
//#endregion
export { DialogContent as a, Empty as c, Progress as d, SectionHeading as f, Dialog as i, LearningCard as l, Choice as n, DialogDescription as o, Shell as p, CourseCard as r, DialogTitle as s, Access as t, PageHeading as u };
