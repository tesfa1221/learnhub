import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { u as useHub } from "./store-BVsNh4qp.mjs";
import { s as Search } from "../_libs/lucide-react5.mjs";
import { n as UserCheck, t as UserX } from "../_libs/lucide-react19.mjs";
import { p as Shell, t as Access, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/users-CZobhvuc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var roleColors = {
	student: "approved",
	instructor: "pending",
	administrator: "rejected"
};
function UserManagement() {
	const hub = useHub();
	const [q, setQ] = (0, import_react.useState)("");
	const [roleFilter, setRoleFilter] = (0, import_react.useState)("all");
	const filtered = hub.users.filter((u) => (roleFilter === "all" || u.role === roleFilter) && (!q || `${u.name} ${u.email}`.toLowerCase().includes(q.toLowerCase())));
	function toggle(id) {
		const target = hub.users.find((u) => u.id === id);
		hub.setUsers((prev) => prev.map((u) => u.id === id ? {
			...u,
			active: !u.active
		} : u));
		toast.success(target?.active ? `${target.name} deactivated.` : `${target?.name} reactivated.`);
	}
	const counts = {
		all: hub.users.length,
		student: hub.users.filter((u) => u.role === "student").length,
		instructor: hub.users.filter((u) => u.role === "instructor").length,
		administrator: hub.users.filter((u) => u.role === "administrator").length
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Access, {
		role: "administrator",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
			title: "User management",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
					title: "Manage your learning community.",
					description: "View, filter, and control access for every member of the platform."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "analytics-stats",
					style: { marginBottom: 24 },
					children: [
						"all",
						"student",
						"instructor",
						"administrator"
					].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel",
						style: {
							cursor: "pointer",
							border: roleFilter === r ? "2px solid var(--primary)" : void 0
						},
						onClick: () => setRoleFilter(r),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							style: { textTransform: "capitalize" },
							children: r === "all" ? "All users" : `${r}s`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: counts[r] })]
					}, r))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "filter-bar",
					style: { marginBottom: 20 },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "search-field",
						style: { maxWidth: 340 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 17 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							"aria-label": "Search users",
							placeholder: "Search by name or email…",
							value: q,
							onChange: (e) => setQ(e.target.value)
						})]
					})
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
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "User" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Role" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Interests" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Action" })
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: filtered.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: u.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: u.email })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `status ${roleColors[u.role]}`,
									children: u.role
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										display: "flex",
										gap: 5,
										flexWrap: "wrap"
									},
									children: u.interests.length ? u.interests.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "status",
										children: i
									}, i)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: {
											color: "var(--muted-foreground)",
											fontSize: 10
										},
										children: "—"
									})
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `status ${u.active ? "approved" : "rejected"}`,
									children: u.active ? "Active" : "Inactive"
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "btn",
									style: {
										gap: 7,
										color: u.active ? "var(--destructive)" : "var(--green)"
									},
									disabled: u.id === hub.user?.id,
									title: u.id === hub.user?.id ? "Cannot deactivate your own account" : void 0,
									onClick: () => toggle(u.id),
									children: [u.active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { size: 13 }), u.active ? "Deactivate" : "Reactivate"]
								}) })
							] }, u.id)) })]
						})
					})
				}),
				filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "results-count",
					style: {
						textAlign: "center",
						marginTop: 20
					},
					children: "No users match your search."
				})
			]
		})
	});
}
//#endregion
export { UserManagement as component };
