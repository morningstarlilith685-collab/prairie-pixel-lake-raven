import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as FullGate } from "./paywall-Cz-2gpBx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/trials-Bba9Sno3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var trials = [
	{
		id: "empty",
		title: "The Empty Chair",
		art: "/art/scene-hall.jpg",
		setup: [
			"You got out. The paint let you go, or you tore yourself free. The house on the other side is not the one you left.",
			"The table is set for three. Your chair. His chair. Hers. Her chair is empty, and the napkin is folded as if someone still expects her to sit.",
			"A woman’s handwriting is on the underside of a plate. Not your mother’s. Older. Angrier. It says: I loved him first."
		],
		look: [
			{
				id: "plate",
				name: "The underside of the plate",
				body: "I loved him first. He left. He chose a wife. He chose a daughter. He did not choose me."
			},
			{
				id: "chair",
				name: "The empty chair",
				body: "The seat is warm. Someone sat here after the table was laid, and then stood up in a hurry."
			},
			{
				id: "window",
				name: "The dark window",
				body: "Your reflection is a child. The glass behind it shows a woman in a bridal veil, watching you from the yard."
			}
		],
		choices: [
			{
				id: "keep",
				label: "Hide the plate. He does not need to see this yet.",
				echo: "You turn the plate over. The words are still there when you are not looking. Silence is not safety.",
				flag: "hid-plate"
			},
			{
				id: "read",
				label: "Read the words out loud.",
				echo: "The house answers in a voice that used to be kind. “Then you already know what he did to me.”",
				flag: "spoke-it"
			},
			{
				id: "follow",
				label: "Follow the woman in the glass.",
				echo: "She does not run. She waits at the end of the hall, as if she has been waiting since the wedding.",
				flag: "followed"
			}
		],
		cliff: "Somewhere a knife is set down on wood. Not used. Set down. Someone wants you to hear that they are finished with it."
	},
	{
		id: "meal",
		title: "The Meal He Does Not Remember",
		art: "/art/father.jpg",
		setup: [
			"Your father is at the table in a room that should not still exist. He is eating. He looks thinner than the night you vanished, and happier than a man should look.",
			"“She made this,” he says. “Your mother. Before she went to lie down. Taste it. She would want you to.”",
			"The bowl in front of him is almost empty. A wedding ring sits in the napkin, cleaned, as if it had been taken off for the cooking."
		],
		look: [
			{
				id: "ring",
				name: "The wedding ring",
				body: "It is your mother’s. The inside is engraved with the date he married her. The date the witch was already gone."
			},
			{
				id: "bowl",
				name: "His bowl",
				body: "He has eaten nearly all of it. He does not remember the night. He remembers being full, and being grateful."
			},
			{
				id: "hands",
				name: "His hands",
				body: "There is no blood on them. That is the cruel part. He never had to do it. He only had to be hungry."
			}
		],
		choices: [
			{
				id: "stop",
				label: "Take the bowl away from him.",
				echo: "He looks hurt. “Why would you waste what she made?” He does not know what he is defending.",
				flag: "stopped-him"
			},
			{
				id: "ask",
				label: "Ask him where Mother went.",
				echo: "He smiles, then the smile fails. “She said she was tired. She said the witch would look after you.” He has not seen her since.",
				flag: "asked"
			},
			{
				id: "lie",
				label: "Tell him the meal is fine. Let him finish.",
				echo: "He thanks you. He eats the last of it. You will have to live with the sound of the spoon.",
				flag: "let-him"
			}
		],
		cliff: "In the kitchen, a pot is still warm. The lid is on. You do not lift it. You already know you should not."
	},
	{
		id: "voice",
		title: "The Wife’s Voice",
		art: "/art/scene-page.jpg",
		setup: [
			"A door at the end of the hall is locked from your side. From the other side, your mother calls your name.",
			"She sounds right. She sounds frightened. She says the witch came to the house as a woman returning a painting, and that your father let her in because he was sorry.",
			"Then she says it again, in the same breath, with no breath in it."
		],
		look: [
			{
				id: "door",
				name: "The locked door",
				body: "The key is on your side. Whatever is in there cannot open it. That does not mean it is your mother."
			},
			{
				id: "breath",
				name: "Listen for a breath",
				body: "The voice never takes one. Your mother used to stop in the middle of a sentence when she was afraid. This one does not."
			},
			{
				id: "name",
				name: "Ask it your secret name",
				body: "It answers with the name on your birth record. Not the one only your mother used when she was cross."
			}
		],
		choices: [
			{
				id: "open",
				label: "Unlock the door.",
				echo: "The room is empty. The voice is behind you now, in the hall, wearing your mother’s laugh.",
				flag: "opened"
			},
			{
				id: "test",
				label: "Ask what she said the night she burned the bread.",
				echo: "Silence. Then, perfectly: “I never burned bread.” That is true. And it is the wrong mouth saying it.",
				flag: "tested"
			},
			{
				id: "refuse",
				label: "Leave the door locked. Do not answer.",
				echo: "The voice gets smaller. It says your name until it sounds like a recording of a recording.",
				flag: "refused"
			}
		],
		cliff: "The witch is on the stairs. She is not hiding. She looks at the locked door the way a person looks at a gift they have already opened."
	},
	{
		id: "love",
		title: "What She Loved",
		art: "/art/scene-witch.jpg",
		setup: [
			"“I loved him,” the witch says. She does not raise her voice. “I restored his paintings. I learned the way he held a brush. I waited.”",
			"“He left. He married her. He had you. He sent me a letter that said he was happy, as if happiness were an explanation.”",
			"She looks at your hands. “I did not take you to punish you. I took you so he would have to come looking. He did not come looking for me.”"
		],
		look: [
			{
				id: "letter",
				name: "The letter he sent her",
				body: "Three lines. He is married. There is a child. He hopes she will be glad for him. He does not ask how she is."
			},
			{
				id: "ring2",
				name: "The second ring in her pocket",
				body: "Not a wedding ring. A promise ring, older, sized for a younger hand. She never gave it back."
			},
			{
				id: "mouth",
				name: "Ask her what was in the pot",
				body: "She almost answers. Then she smiles the way people smile when the truth would end the conversation. “He was hungry. I fed him.”"
			}
		],
		choices: [
			{
				id: "name",
				label: "Make her say what she did to your mother.",
				echo: "She will not give you the act. She gives you the reason. “He left me. I made sure he could not leave her.”",
				flag: "named"
			},
			{
				id: "pity",
				label: "Tell her you are sorry he left.",
				echo: "For a moment she is only a woman who was not chosen. Then she remembers she is the one holding the key.",
				flag: "pitied"
			},
			{
				id: "hate",
				label: "Tell her love is not a right to a person.",
				echo: "She goes still. “That is what he said, at the end. You sound like him. That is why I cannot let you out unchanged.”",
				flag: "refused-her"
			}
		],
		cliff: "She steps aside. The next room is a courtroom made of frames. Your father is already in it. He is looking for a face he recognizes."
	},
	{
		id: "father",
		title: "The Man at the Table",
		art: "/art/papa.jpg",
		setup: [
			"He sees you and he breaks. “You’re here. You’re small. Thank God you’re small.”",
			"You are not as small as the night you were taken. He does not notice yet. He asks, very carefully, where your mother is.",
			"Behind him, the witch waits with her hands folded, like a guest who has already been invited to stay."
		],
		look: [
			{
				id: "eyes",
				name: "His eyes",
				body: "He wants the child he painted. He has not asked who you became. He has not asked what you saw."
			},
			{
				id: "mouth2",
				name: "His mouth",
				body: "There is a fleck of the meal at the corner. He wiped his face. He did not wipe enough."
			},
			{
				id: "witch",
				name: "The witch behind him",
				body: "She is not threatening him. She is watching to see if you will protect him from the truth. That is also a kind of ownership."
			}
		],
		choices: [
			{
				id: "truth",
				label: "Tell him the meal was your mother.",
				echo: "He does not believe you. Then he does. He puts a hand over his mouth and does not take it away.",
				flag: "told"
			},
			{
				id: "spare",
				label: "Tell him she left. Spare him the plate.",
				echo: "He nods, broken and grateful. The witch looks almost proud of you. You have started to do her work.",
				flag: "spared"
			},
			{
				id: "ask-him",
				label: "Ask him why he left the witch.",
				echo: "He says he was young. He says he was afraid. He says he loved your mother. He does not say he is sorry to the woman on the stairs.",
				flag: "asked-him"
			}
		],
		cliff: "A door appears at the end of the room. It is not painted. It is ordinary, and it is the most frightening thing in the house, because it might actually open."
	},
	{
		id: "door",
		title: "The Sixth Door",
		art: "/art/trap.jpg",
		setup: [
			"Six rooms. Six answers. The door will open for a girl who can say what she is carrying out of the house.",
			"The witch stands on one side of it. Your father stands on the other. Neither of them will walk through with you unless you ask.",
			"Outside, it is the same night you were taken. Or it is years later. You will not know which until you step."
		],
		look: [
			{
				id: "frame",
				name: "The frame of the door",
				body: "Unfinished. A margin no one painted. The way out has always been the part that was never finished."
			},
			{
				id: "hands2",
				name: "Your hands",
				body: "They are older than the night you opened the book. The house did not give those years back."
			},
			{
				id: "key",
				name: "The key",
				body: "It is your mother’s key to the studio. It fits. It has fit the whole time."
			}
		],
		choices: [
			{
				id: "alone",
				label: "Go through alone, with the truth.",
				echo: "The door opens on rain. You are out. You are not a child. No one in the street knows your name.",
				flag: "alone"
			},
			{
				id: "with-him",
				label: "Take your father, and do not look back at her.",
				echo: "He follows. At the threshold he gags, once, as if the house is giving the meal back. You do not turn around.",
				flag: "with-father"
			},
			{
				id: "stay",
				label: "Stay. Make her say she is sorry before anyone leaves.",
				echo: "She will not. The door stays open behind you, and you understand that staying is also a sentence.",
				flag: "stayed"
			}
		],
		cliff: "The night takes you, or it does not. Either way, the plate is still in the house, turned the wrong way up."
	}
];
var KEY = "unwritten-six-trials";
var empty = {
	index: 0,
	phase: "read",
	notes: [],
	flags: [],
	lastEcho: "",
	lastChoice: ""
};
function SixTrials() {
	const [save, setSave] = (0, import_react.useState)(empty);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const raw = localStorage.getItem(KEY);
		if (raw) try {
			const parsed = JSON.parse(raw);
			if (parsed && typeof parsed.index === "number") setSave({
				...empty,
				...parsed
			});
		} catch {}
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (ready) localStorage.setItem(KEY, JSON.stringify(save));
	}, [ready, save]);
	(0, import_react.useEffect)(() => {
		if (ready) window.scrollTo(0, 0);
	}, [
		save.index,
		save.phase,
		ready
	]);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "min-h-dvh bg-bg" });
	if (save.phase === "done") {
		const alone = save.flags.includes("alone");
		const withFather = save.flags.includes("with-father");
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto min-h-dvh max-w-2xl px-5 py-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-gold uppercase",
					children: "Six trials"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display mt-3 text-5xl text-fg",
					children: alone ? "You got out." : withFather ? "You brought him out." : "You stayed."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-6 text-lg leading-relaxed",
					children: [
						alone && "The rain is real. So are the years. Your father is still in the house with a plate he will eventually turn over. The witch is still loved, and still not chosen.",
						withFather && "He is outside, and he knows. He cannot unknow the meal. He keeps asking if you are still his little girl. You do not know how to answer.",
						!alone && !withFather && "The door is open behind you. She will not say she is sorry. Love, in this house, is a hand on the back of a chair that is no longer empty."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted",
					children: "This is one cruel spine of Unwritten. It does not replace the seven endings."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSave(empty),
					className: "mt-8 inline-flex h-12 items-center rounded-card bg-gold px-5 font-semibold text-bg",
					children: "Walk it again"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "mt-4 block text-sm text-gold",
					children: "Cover"
				})
			]
		});
	}
	const trial = trials[save.index];
	function inspect(id, body) {
		setSave((current) => ({
			...current,
			notes: current.notes.includes(id) ? current.notes : [...current.notes, id],
			lastEcho: body
		}));
	}
	function choose(choice) {
		setSave((current) => ({
			...current,
			phase: "echo",
			lastChoice: choice.id,
			lastEcho: choice.echo,
			flags: choice.flag && !current.flags.includes(choice.flag) ? [...current.flags, choice.flag] : current.flags
		}));
	}
	function next() {
		setSave((current) => {
			if (current.index >= trials.length - 1) return {
				...current,
				phase: "done"
			};
			return {
				...current,
				index: current.index + 1,
				phase: "read",
				lastEcho: ""
			};
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-dvh max-w-2xl px-5 py-6 pb-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "text-xs tracking-widest text-muted uppercase",
					children: "Cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs tracking-widest text-gold uppercase",
					children: [
						"Trial ",
						save.index + 1,
						" / 6"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex gap-1",
				children: trials.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1 flex-1 rounded ${index <= save.index ? "bg-gold" : "bg-line"}` }, item.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: trial.art,
				alt: "",
				className: "mt-4 aspect-video w-full rounded-card border border-line object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display mt-5 text-4xl text-fg",
				children: trial.title
			}),
			save.phase === "read" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 space-y-4 text-lg leading-relaxed",
				children: trial.setup.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: line }, line.slice(0, 24)))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setSave((s) => ({
					...s,
					phase: "look"
				})),
				className: "mt-6 h-12 w-full rounded-card bg-gold font-semibold text-bg",
				children: "Look closer"
			})] }),
			save.phase === "look" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-2",
					children: trial.look.map((spot) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => inspect(spot.id, spot.body),
						className: "block w-full rounded-card border border-line px-4 py-3 text-left",
						children: spot.name
					}, spot.id))
				}),
				save.lastEcho && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 border-l border-gold/60 pl-3 text-sm text-gold",
					children: save.lastEcho
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSave((s) => ({
						...s,
						phase: "choose",
						lastEcho: ""
					})),
					className: "mt-6 h-12 w-full rounded-card bg-gold font-semibold text-bg",
					children: "Choose"
				})
			] }),
			save.phase === "choose" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xs tracking-widest text-gold uppercase",
					children: "What do you do"
				}), trial.choices.map((choice) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => choose(choice),
					className: "block w-full rounded-card border border-line px-4 py-3 text-left",
					children: choice.label
				}, choice.id))]
			}),
			save.phase === "echo" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs tracking-widest text-gold uppercase",
						children: "What it costs"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-lg leading-relaxed",
						children: save.lastEcho
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted",
						children: trial.cliff
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: next,
						className: "mt-6 h-12 w-full rounded-card bg-gold font-semibold text-bg",
						children: save.index === trials.length - 1 ? "Face the ending" : "Enter the next trial"
					})
				]
			})
		]
	});
}
var SplitComponent = function TrialsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FullGate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SixTrials, {}) });
};
//#endregion
export { SplitComponent as component };
