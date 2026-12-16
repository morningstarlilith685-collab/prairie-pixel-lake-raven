import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as FullGate } from "./paywall-Cz-2gpBx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hooks-BMOX2NtO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var emptySave = () => ({
	index: 0,
	phase: "hook",
	history: {},
	flags: [],
	warning: "",
	warnMode: "",
	custom: null
});
function classifyWarning(msg, mode, knew) {
	const t = msg.toLowerCase();
	const accuse = /killer|murder|guilty|you did|confess|you killed/.test(t);
	const care = /please|safe|don't know|do not know|afraid|warn|help|i fear/.test(t);
	const namesRiddle = /riddle|eleventh|count the living|eleven plates/.test(t);
	const evidence = /plate|bell|boat|manifest|seal|tide|cord/.test(t) || namesRiddle;
	let response;
	let echo;
	if (accuse) {
		response = "She reads it once. Then she thanks the guest across from her, not you. “Someone thinks I need a verdict.” She does not confess. Being accused does not make her the killer.";
		echo = "The warning became a judgment. No crime has been assigned to her. She trusts you less.";
	} else if (namesRiddle && !knew) {
		response = "She watches your hands. “Show me where you read that. I will not bet my life on a line you cannot point to.”";
		echo = "You used a riddle you had not actually found. The warning stalls.";
	} else if (evidence) {
		response = "She stops on one concrete thing you named. “Then you saw it too.” She does not tell you who she is afraid of. The inviter is still unsigned.";
		echo = "Evidence landed. You still cannot say who invited you, or who is next.";
	} else if (care) {
		response = "She reads it twice. “You wrote that you don’t know. Everyone else is certain.” Her voice shakes. She is afraid, and she is not absolved of anything by being afraid.";
		echo = "You treated her as a person in danger. Rescue and accountability stayed separate.";
	} else {
		response = "She thanks you warmly. Then she turns, with the same warmth, and thanks someone else, as if the warning had two authors.";
		echo = "Gratitude, performed. You do not know which thank-you was real.";
	}
	return {
		response,
		echo,
		cliff: mode === "public" ? "The whole table heard it. A later recording will be able to quote your warning without needing a secret." : mode === "anonymous" ? "She folds the unsigned note and thanks the empty chair. “Who else did you send those words to?”" : "She folds your note until it is small enough to hide. “Who else did you send those words to?”"
	};
}
function EpisodeRun({ episodes, storageKey }) {
	const [save, setSave] = (0, import_react.useState)(emptySave());
	const [ready, setReady] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [mode, setMode] = (0, import_react.useState)("private");
	(0, import_react.useEffect)(() => {
		const raw = localStorage.getItem(storageKey);
		if (raw) try {
			const parsed = JSON.parse(raw);
			if (parsed && typeof parsed.index === "number") setSave({
				...emptySave(),
				...parsed
			});
		} catch {}
		setReady(true);
	}, [storageKey]);
	(0, import_react.useEffect)(() => {
		if (ready) localStorage.setItem(storageKey, JSON.stringify(save));
	}, [
		ready,
		save,
		storageKey
	]);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "min-h-dvh bg-bg" });
	const shell = "min-h-dvh bg-bg text-fg";
	const gold = "text-gold";
	const line = "border-line";
	const button = "rounded-card border border-line px-4 py-3 text-left";
	const primary = "inline-flex h-12 w-full items-center justify-center rounded-card bg-gold font-semibold text-bg";
	if (save.phase === "done") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: `mx-auto max-w-2xl px-5 py-10 ${shell}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `text-xs tracking-widest uppercase ${gold}`,
				children: "The girl in the painting"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display mt-3 text-5xl leading-tight",
				children: "Which face did we answer?"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-lg leading-relaxed",
				children: "A childhood likeness said Papa first. The daughter she became has not finished her sentence. No ending has been chosen. The boy is not a key. The garden’s joy was not consent."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setSave(emptySave()),
				className: `mt-8 ${primary}`,
				children: "Play the five again"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: `mt-4 block text-sm ${gold}`,
				children: "Back to the book"
			})
		]
	});
	const episode = episodes[save.index];
	const chosen = episode.choices.find((choice) => choice.id === save.history[episode.id]);
	function inspect(index) {
		const spot = episode.spots[index];
		setSave((current) => {
			const flags = new Set(current.flags);
			flags.add(`seen:${spot.name}`);
			if (spot.flag) flags.add(spot.flag);
			return {
				...current,
				flags: [...flags]
			};
		});
	}
	function deliver() {
		const text = draft.trim();
		if (!text) return;
		const result = classifyWarning(text, mode, save.flags.includes("riddle"));
		setSave((current) => ({
			...current,
			phase: "end",
			warning: text,
			warnMode: mode,
			history: {
				...current.history,
				[episode.id]: mode
			},
			custom: result
		}));
	}
	const endCliff = save.custom?.cliff ?? chosen?.cliff ?? "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: `mx-auto max-w-2xl px-5 py-6 pb-16 ${shell}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "text-xs tracking-widest text-[#9c907c] uppercase",
					children: "Cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: `text-xs tracking-widest uppercase ${gold}`,
					children: [
						episode.title,
						" · ",
						save.index + 1,
						"/5"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex gap-1",
				children: episodes.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1 flex-1 ${index <= save.index ? "bg-gold" : "bg-[#2a261f]"}` }, item.id))
			}),
			episode.art && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: episode.art,
				alt: "",
				className: `mt-6 aspect-video w-full border object-cover ${line}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `font-display mt-6 text-3xl leading-tight sm:text-4xl ${gold}`,
				children: episode.hook
			}),
			save.phase === "hook" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-[#b7aa96]",
				children: episode.reason
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setSave((current) => ({
					...current,
					phase: "look"
				})),
				className: `mt-8 ${primary}`,
				children: "The three seconds are over"
			})] }),
			save.phase === "look" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-lg leading-relaxed",
					children: episode.setup
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: `mt-8 text-xs tracking-widest uppercase ${gold}`,
					children: "Look"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 space-y-2",
					children: episode.spots.map((spot, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => inspect(index),
						className: `w-full ${button}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm",
							children: spot.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpotDetail, {
							spot,
							flags: save.flags
						})]
					}, spot.name))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSave((current) => ({
						...current,
						phase: "choice",
						custom: null
					})),
					className: `mt-6 ${primary}`,
					children: episode.warn ? "Write the warning" : "Choose"
				})
			] }),
			save.phase === "choice" && episode.warn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-lg leading-relaxed",
					children: episode.setup
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "mt-6 block text-xs tracking-widest text-[#d6b25e] uppercase",
					htmlFor: "warning",
					children: "Your words, not a menu"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					id: "warning",
					value: draft,
					onChange: (event) => setDraft(event.target.value),
					placeholder: "I don’t know who invited us. I know this much…",
					className: "mt-3 min-h-32 w-full border border-[#8a7040] bg-black p-3 text-base leading-relaxed"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 grid gap-2",
					children: [
						["private", "Give it to her alone"],
						["public", "Read it at the table"],
						["anonymous", "Leave it unsigned"]
					].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setMode(id),
						className: `w-full ${button} ${mode === id ? "border-[#d6b25e]" : ""}`,
						children: label
					}, id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: deliver,
					className: `mt-4 ${primary}`,
					children: "Deliver it"
				})
			] }),
			save.phase === "choice" && !episode.warn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 leading-relaxed text-[#cfc3b0]",
				children: episode.reason
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 space-y-2",
				children: episode.choices.map((choice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setSave((current) => ({
						...current,
						phase: "end",
						custom: null,
						history: {
							...current.history,
							[episode.id]: choice.id
						}
					})),
					className: `w-full ${button}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `text-xs tracking-widest uppercase ${gold}`,
						children: choice.letter
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block",
						children: choice.title
					})]
				}, choice.id))
			})] }),
			save.phase === "end" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: `mt-8 text-xs tracking-widest uppercase ${gold}`,
					children: "What it cost"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-lg leading-relaxed",
					children: save.custom?.response ?? chosen?.response
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-[#b7aa96]",
					children: save.custom?.echo ?? chosen?.echo
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: `mt-6 border-t pt-4 text-lg leading-relaxed ${line}`,
					children: endCliff
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSave((current) => current.index >= episodes.length - 1 ? {
						...current,
						phase: "done"
					} : {
						...current,
						index: current.index + 1,
						phase: "hook",
						custom: null
					}),
					className: `mt-6 ${primary}`,
					children: save.index === episodes.length - 1 ? "Leave it unfinished" : "Next hook"
				})
			] })
		]
	});
}
function SpotDetail({ spot, flags }) {
	if (!flags.includes(`seen:${spot.name}`)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "mt-1 block text-sm text-[#9c907c]",
		children: "Closed."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "mt-1 block text-sm leading-relaxed text-[#d9d0c2]",
		children: spot.detail
	});
}
var unwrittenHooks = [
	{
		id: "page",
		title: "The Page Writes Back",
		hook: "We didn’t turn the page. It turned us.",
		art: "/art/scene-page.jpg",
		setup: "She is reading beside her father’s unfinished portrait. The book prints the next sound before the room makes it. A woman she cannot see offers a garden where nobody will hurry her.",
		reason: "We need her to remember the father who may still be searching.",
		spots: [
			{
				name: "The dedication",
				detail: "Under the new ink, his uneven hand still argues with her about the ending. He misspells the same word he always misspells.",
				flag: "anchor"
			},
			{
				name: "The unfinished hands",
				detail: "He never painted her hands. In the dark they are moving anyway. The margin is open. It is not an exit."
			},
			{
				name: "The next sentence",
				detail: "The page writes a footstep on the stair before the stair makes it. The book is ahead of the house."
			}
		],
		choices: [
			{
				id: "anchor",
				letter: "A",
				title: "Read his dedication aloud.",
				response: "You stumble on the word he always misspells. The new ink shrinks off those letters. The woman in the picture goes quiet, which is not the same as leaving.",
				echo: "The memory anchor holds. A copied voice will have a harder time pretending to be him.",
				cliff: "A new sentence appears in that same uneven hand. He has not written it. It says: Do not trust the voice that calls me Papa."
			},
			{
				id: "call",
				letter: "B",
				title: "Call toward the studio.",
				response: "You shout. Downstairs a chair scrapes. “I’m coming.” The page takes you at the knees anyway. He heard something a closed book cannot make.",
				echo: "He starts searching with a witnessed impossible sound. The dedication can still be found later.",
				cliff: "He finds the sentence on his own chair, in his handwriting, and his pen is still capped. Do not trust the voice that calls me Papa."
			},
			{
				id: "follow",
				letter: "C",
				title: "Follow her into the garden.",
				response: "“Is Papa there?” “Not yet. Nobody will hurry you.” Sunlight. You step through. Wanting the garden is not agreeing to stay.",
				echo: "You arrive faster. Her hold tightens. Curiosity is still not consent.",
				cliff: "The warning is already framed on the garden wall, in a hand too perfect to be his. Do not trust the voice that calls me Papa. She is teaching the warning to lie."
			}
		]
	},
	{
		id: "hen",
		title: "Yesterday’s Chicken",
		hook: "We buried the hen. She’s eating again.",
		art: "/art/victims.jpg",
		setup: "The garden is warm, and the happiness in it is real. A hen repeats yesterday’s death between mouthfuls. A place is set for a child who is not at the table.",
		reason: "We want her to feel joy without calling the joy a permission.",
		spots: [
			{
				name: "The hen’s shadow",
				detail: "Her shadow dies a second before she does. Then both of them return, pecking three times, as if grief were a trick you could rehearse.",
				flag: "loop"
			},
			{
				name: "The red rose",
				detail: "The thorn moves when the woman speaks and the air does not. Worn, it lets her listen. Hidden, it can catch a thread. It is not a gift.",
				flag: "rose"
			},
			{
				name: "The empty place",
				detail: "Bread, a cup, and no child. The plate is waiting for someone who has not come in yet."
			}
		],
		choices: [
			{
				id: "shadow",
				letter: "A",
				title: "Compare the hen with the sun.",
				response: "The sun has not moved. The hen has died and eaten in the same minute. You laugh once, because the bread smells true, and then you stop trusting the clock.",
				echo: "The joy was real. The day was manufactured. Pleasure is not freedom.",
				cliff: "An extra plate is set. On it, a drawing of a child who has not arrived. The pencil is still wet."
			},
			{
				id: "feed",
				letter: "B",
				title: "Feed them, and keep the joy.",
				response: "You scatter grain and tell the hen about a cold kitchen floor. For a moment the garden smells like that floor. The woman loses her smile. You do not give her the memory.",
				echo: "Happiness kept. The house does not get to own it.",
				cliff: "The extra plate holds a drawing of her, smaller than she is now. Someone is inviting the child she was, and not the girl who is eating."
			},
			{
				id: "rose",
				letter: "C",
				title: "Trace the rose. Do not wear it.",
				response: "“Then I will always know where to find you.” You hide it under the shawl. The thorn catches cloth. She looks at your empty hand.",
				echo: "A listening mark, unaccepted. The rose can catch a thread later. It cannot open a sealed child.",
				cliff: "The extra plate shows a child who is not here yet, and the rose in the drawing is listening at their ear."
			}
		]
	},
	{
		id: "road",
		title: "The Road That Follows Us",
		hook: "We ran home. The road followed us.",
		art: "/art/scene-road.jpg",
		setup: "A boy runs toward a house that never gets closer. The trees stay. The white stone stays. His footprints are disappearing before his feet do.",
		reason: "He is not a clue you may spend. He is afraid of forgetting what home means.",
		spots: [
			{
				name: "The white stone",
				detail: "You mark it. He passes it again without the road having bent. The mark is yours. The distance is not.",
				flag: "stone"
			},
			{
				name: "His chalk",
				detail: "The tally on the chalk has grown. He will not say which memory the last mark replaced."
			},
			{
				name: "The unpainted edge",
				detail: "A strip of canvas was never finished. It can hide a body the road has not been taught to count. He will not enter it on your order."
			}
		],
		choices: [
			{
				id: "mark",
				letter: "A",
				title: "Mark the road and test it.",
				response: "Three marks. Three returns to the same stone. He watches you understand, and some of the brittleness leaves his mouth. “It isn’t turning,” he says. “I am.”",
				echo: "The world is intact. The boy is what the house is taking.",
				cliff: "The next milestone wears a sketch of a girl’s face. Neither of you has met her. The chalk is older than your hand."
			},
			{
				id: "margin",
				letter: "B",
				title: "Hide in the unpainted margin.",
				response: "The strip holds you. The road cannot count what it was never given. He stays on the stone. He does not trust a gap someone else found.",
				echo: "You are briefly uncounted. He is more alone. Hiding is not his rescue.",
				cliff: "From the margin you see the milestone. Her face is already on it, drawn from a side he cannot have seen."
			},
			{
				id: "stay",
				letter: "C",
				title: "Stay beside him. Do not make him run.",
				response: "You sit. He does not perform bravery. He lets you hear the footstep that should have sounded and does not. He still will not list what home has lost.",
				echo: "Trust, not a rescue. He remains a person who can refuse you.",
				cliff: "He shows you the milestone and goes quiet. The girl’s face was sketched before either of you reached this road."
			},
			{
				id: "chase",
				letter: "D",
				title: "Chase the sign that keeps changing.",
				response: "The sign says HOME, then a window, then a name you almost know. You run. He told you the road likes that. It does.",
				echo: "You treated the trap as a direction. His trust thins. He is not sealed. He is angry.",
				cliff: "The sign becomes her face, and the face turns to follow you."
			}
		]
	},
	{
		id: "chapel",
		title: "The Chapel of Borrowed Voices",
		hook: "We heard Papa praying. He’s not here.",
		art: "/art/scene-witch.jpg",
		setup: "Inside a chapel the size of a hand, loved voices repeat. One of them is the father searching outside. It never stops to breathe. Another child is listening, and the voice is using her too.",
		reason: "We want reunion, not a counterfeit that spends their trust.",
		spots: [
			{
				name: "The missing rest",
				detail: "The child’s hum stops for one beat a copy never keeps. The prayer does not. That gap is how you tell a living mouth from a used one.",
				flag: "rest"
			},
			{
				name: "The muted bell",
				detail: "The clapper is wrapped. If a bell rings later, it is not this one. A sound in this room is a choice someone made."
			},
			{
				name: "The doorway",
				detail: "The voice says it has found the painting and can bring her home. It uses his worry. It does not use his breath."
			}
		],
		choices: [
			{
				id: "memory",
				letter: "A",
				title: "Test a memory the house was not given.",
				response: "“What did you say when the soup burned?” The prayer starts again, word for word, with no inhale. The child covers her ears and almost smiles. “We didn’t have that pot.”",
				echo: "A counterfeit, identified. Wanting him does not make this voice his.",
				cliff: "A different voice finally breathes. It knows about the soup. It begs you not to open the chapel door."
			},
			{
				id: "silence",
				letter: "B",
				title: "Keep the silence between the strikes.",
				response: "You do not fill the rest. In the gap you hear a brush on canvas, small as a mouse. The child lowers her hands. “It likes people who finish its sentences.”",
				echo: "You heard the living pause. She can use that test again. You did not spend her voice to do it.",
				cliff: "The breathing voice uses the same rest she uses. “Do not open the door. She learns the shape of a pause.”"
			},
			{
				id: "follow",
				letter: "C",
				title: "Follow his voice, because you miss him.",
				response: "You go toward the door. The prayer never inhales. Comfort pulls harder than proof. The child does not follow. She will not pay for your missing him.",
				echo: "You followed a theft of him. Her testimony is intact because she refused.",
				cliff: "The voice that finally breathes is not his. “Don’t open it. I’m still on the other side of the wood.”"
			},
			{
				id: "protect",
				letter: "D",
				title: "Do not make her prove it out loud.",
				response: "You ask nothing that she would have to sing. She looks at you as if you have handed something back. “If I say it, the door learns it.”",
				echo: "Her testimony stays hers. Trust is possible later, and it is not obedience.",
				cliff: "She breathes once, on purpose, and begs you not to open the door for her sake, not for yours."
			}
		]
	},
	{
		id: "frame",
		title: "The Daughter in the Wrong Frame",
		hook: "We found her older than her portrait.",
		art: "/art/scene-brush.jpg",
		setup: "Years inside. Nights outside. She is at the glass, not the child he last held. The woman offers to repaint her as that child. A second, smiling likeness is already standing behind her.",
		reason: "He has to love the daughter he cannot return to the past.",
		spots: [
			{
				name: "The locket",
				detail: "Hair, and a line in his bad handwriting. It does not make her little. It proves he once looked long enough to misspell something for her.",
				flag: "name"
			},
			{
				name: "The journal",
				detail: "Open. Touched. Sealed. A sealed person is not restored by painting their face again. The brush can change a room. It cannot invent a life.",
				flag: "rule"
			},
			{
				name: "The unpainted inch",
				detail: "A strip between frame and picture. A passage, not a younger girl. You do not know what would come through it."
			}
		],
		choices: [
			{
				id: "name",
				letter: "A",
				title: "Show the locket. Recover the name, not the age.",
				response: "She reads the misspelling and shuts her eyes. “That’s the word you wouldn’t let me fix.” The name is hers. The years are also hers.",
				echo: "NAME. Recognition, not a cure. The little portrait does not get to replace her.",
				cliff: "A smiling childhood likeness steps in behind her and says Papa first. She answers with the name the locket actually uses. The likeness cannot say it."
			},
			{
				id: "truth",
				letter: "B",
				title: "Listen to who she has become.",
				response: "“It will take a long time.” “Then I’ll listen.” He does not reach for the brush. She does not become easier to hold.",
				echo: "TRUTH. He does not get the child back. He gets the person who lived the nights he missed.",
				cliff: "The childhood likeness says Papa first. He does not answer it. He waits for the woman she is."
			},
			{
				id: "margin",
				letter: "C",
				title: "Use the brush on the unfinished margin only.",
				response: "You do not draw her younger. You draw a narrow space that belongs to nobody yet. The woman catches your wrist. “Do you know what might come through?” “No.”",
				echo: "A passage, not a restoration. No promise it leads home.",
				cliff: "The likeness steps in behind her and says Papa first, with the mouth you refused to repaint. The margin stays open."
			},
			{
				id: "refuse",
				letter: "D",
				title: "Refuse the false reunion.",
				response: "“I can make her as you remember.” “That isn’t who she is.” The offer remains on the table, smiling. She does not step aside to make room for it.",
				echo: "The little girl is declined. She is not corrected into being lovable.",
				cliff: "The likeness says Papa first anyway. The real daughter does not move. The question of which of them he answers is still in his mouth."
			}
		]
	}
];
var SplitComponent = function UnwrittenHooks() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FullGate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EpisodeRun, {
		episodes: unwrittenHooks,
		storageKey: "unwritten-hooks"
	}) });
};
//#endregion
export { SplitComponent as component };
