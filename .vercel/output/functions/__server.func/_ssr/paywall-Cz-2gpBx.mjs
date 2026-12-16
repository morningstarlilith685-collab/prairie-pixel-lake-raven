import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/paywall-Cz-2gpBx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FULL_PRICE = "5.00";
var KEY = "unwritten-full-game";
var EVENT = "unwritten-unlock";
function readUnlocked() {
	if (typeof localStorage === "undefined") return false;
	return localStorage.getItem(KEY) === "1";
}
function writeUnlocked() {
	localStorage.setItem(KEY, "1");
	window.dispatchEvent(new Event(EVENT));
}
function useUnlocked() {
	const [on, setOn] = (0, import_react.useState)(false);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setOn(readUnlocked());
		setReady(true);
		const sync = () => setOn(readUnlocked());
		window.addEventListener(EVENT, sync);
		window.addEventListener("storage", sync);
		return () => {
			window.removeEventListener(EVENT, sync);
			window.removeEventListener("storage", sync);
		};
	}, []);
	return {
		on,
		ready,
		unlock: writeUnlocked
	};
}
var included = [
	["The six scenes", "The girl, the road boy, and the two children the house has not named."],
	["The false road", "A boy who runs and never arrives."],
	["Five hooks", "Short nights. The garden does not age."],
	["The painting trap", "Five endings. None of them are kind."],
	["Six trials", "The rooms after she tears herself out of the frame."],
	["The novel", "The linear book, from the empty rooms to the last unpainted inch."]
];
function Paywall({ onClose }) {
	const { on, unlock } = useUnlocked();
	if (on) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-dvh max-w-2xl px-5 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-widest text-gold uppercase",
				children: "Full game"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display mt-3 text-5xl text-fg",
				children: "The house is open."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-lg leading-relaxed text-muted",
				children: "Saved on this device."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-8 divide-y divide-line border-y border-line",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/scenes",
						className: "block py-4 text-fg",
						children: "Six scenes"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/road",
						className: "block py-4 text-fg",
						children: "The false road"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/hooks",
						className: "block py-4 text-fg",
						children: "Five hooks"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/trap",
						className: "block py-4 text-fg",
						children: "The painting trap"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/trials",
						className: "block py-4 text-fg",
						children: "Six trials"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "block py-4 text-fg",
						children: "The novel, from the cover"
					}) })
				]
			}),
			onClose ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onClose,
				className: "mt-8 h-12 w-full rounded-card border border-line text-fg",
				children: "Back"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-8 block text-sm text-gold",
				children: "Cover"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-dvh max-w-2xl px-5 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-widest text-rose uppercase",
				children: "The free chapter ends"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "font-display mt-3 text-5xl leading-tight text-fg",
				children: [
					"The rest of the house is $",
					FULL_PRICE,
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-lg leading-relaxed text-muted",
				children: "One night is free. The other rooms, the road, and the novel stay shut until you open them."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-8 space-y-4",
				children: included.map(([title, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border-l border-gold/50 pl-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-fg",
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: body
					})]
				}, title))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: unlock,
				className: "mt-8 h-12 w-full rounded-card bg-gold font-semibold text-bg",
				children: ["Unlock the full game — $", FULL_PRICE]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-center text-sm text-muted",
				children: "The price is $5.00. This preview saves the unlock on this device. A card is not charged."
			}),
			onClose ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onClose,
				className: "mt-6 block w-full text-center text-sm text-gold",
				children: "Back to the cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-6 block text-center text-sm text-gold",
				children: "Back to the cover"
			})
		]
	});
}
function FullGate({ children }) {
	const { on, ready } = useUnlocked();
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "min-h-dvh bg-bg" });
	if (!on) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paywall, {});
	return children;
}
//#endregion
export { Paywall as n, useUnlocked as r, FullGate as t };
