export type Spot = { id: string; name: string; body: string };
export type Choice = { id: string; label: string; echo: string; flag: string };
export type Beat = {
  id: string;
  title: string;
  art: string;
  video?: string;
  lines: string[];
  spots: Spot[];
  choices: Choice[];
  cliff: string;
};

export const beats: Beat[] = [
  {
    id: "page",
    title: "The Page That Breathes",
    art: "/art/scene-page.jpg",
    video: "/videos/scene-page.mp4",
    lines: [
      "Your father is downstairs. You hear the chair, then the cough he makes when he leans too close to wet paint. Rain ticks the pane. You were told to sleep.",
      "The next sentence was not in the book this morning. The girl turned the page because she had no idea the page was looking back.",
      "The drawing is your chair, your candle, your knees. In the drawing the candle is already out. Yours dies while you are still reading.",
      "A hand presses up through the paper into your palm. Not hard. The way someone takes a hand they have decided is already theirs.",
    ],
    spots: [
      { id: "dedication", name: "The dedication under the new ink", body: "His handwriting, uneven, still there. He argued with you about the ending. He never finished the argument." },
      { id: "hands", name: "The unfinished hands in his portrait", body: "He never painted your hands. In the dark they are moving anyway, turning a page he did not draw." },
      { id: "sentence", name: "The wet sentence", body: "One more page and you will never have to be alone. The ink shines. It is not dry. It is not his." },
    ],
    choices: [
      { id: "close", label: "Shut the book.", echo: "The cover closes. The hand does not. It is on your wrist now, polite, as if you offered it.", flag: "shut-book" },
      { id: "call", label: "Call for him.", echo: "You say Papa. From the painting, in your voice, something answers first. He does not hear the second one.", flag: "called" },
      { id: "read", label: "Read the sentence aloud.", echo: "The room accepts it. A chair by roses, still warm, is waiting where the page said a garden had room for another daughter.", flag: "read-aloud" },
    ],
    cliff: "Downstairs a spoon touches a bowl. He is eating. He sounds grateful.",
  },
  {
    id: "chair",
    title: "The Empty Chair",
    art: "/art/scene-hall.jpg",
    lines: [
      "You are out of the page and the house is wrong. The table is set for three. Your place. His. Hers. Her chair is empty and the napkin is still folded for a woman who was expected to sit.",
      "Under the plate, in a hand that is not your mother’s: I loved him first.",
      "In the window your face is a child’s. Behind the glass a woman in a veil stands in the yard, watching the chair she was not given.",
    ],
    spots: [
      { id: "plate", name: "Turn the plate", body: "He left. He chose a wife. He chose a daughter. He wrote her three lines and called it kindness." },
      { id: "seat", name: "The empty seat", body: "Warm. Someone sat after the table was laid, then stood up fast enough to drag the napkin." },
      { id: "veil", name: "The woman in the yard", body: "She does not knock. She already knows which door was left unlatched for a restorer returning a painting." },
    ],
    choices: [
      { id: "hide", label: "Hide the plate. He does not need this yet.", echo: "You turn it writing-down. The words are still there when you blink. Silence is not a kindness. It is a delay.", flag: "hid-plate" },
      { id: "speak", label: "Read the words into the room.", echo: "The house answers in a voice that used to be gentle. Then you already know what he did to me.", flag: "spoke-plate" },
      { id: "follow", label: "Go to the window.", echo: "She does not run. She waits at the end of the hall the way a person waits who has already been invited.", flag: "followed" },
    ],
    cliff: "A knife is set down on wood. Not used. Set down. She wants you to hear that she is finished with it.",
  },
  {
    id: "meal",
    title: "The Meal He Does Not Remember",
    art: "/art/father.jpg",
    lines: [
      "He is at the table in a room that should have been searched already. Thinner. Smiling. “She made this,” he says. “Your mother. Before she went to lie down.”",
      "The bowl in front of him is nearly empty. Your mother’s wedding ring is in the napkin, cleaned, as if it had been taken off so it would not be in the way.",
      "There is nothing on his hands. That is the cruelty. He did not have to do it. He only had to be hungry, and thankful.",
    ],
    spots: [
      { id: "ring", name: "The ring", body: "Hers. The date inside is the day he married her. The day the other woman was already gone from his letters." },
      { id: "bowl", name: "What is left in the bowl", body: "He has eaten almost all of it. He remembers being full. He does not remember the night." },
      { id: "mouth", name: "The corner of his mouth", body: "He wiped his face. Not well enough. He will ask you, later, to taste what she made." },
    ],
    choices: [
      { id: "take", label: "Take the bowl away.", echo: "He looks hurt. “Why would you waste what she made?” He does not know what he is defending.", flag: "stopped-him" },
      { id: "ask", label: "Ask where she went.", echo: "The smile fails. “She said she was tired. She said the woman with the paintings would look after you.” He has not seen her since.", flag: "asked-mother" },
      { id: "let", label: "Tell him it is fine. Let him finish.", echo: "He thanks you. The spoon scrapes the bottom. You will hear that sound in rooms that do not have a table.", flag: "let-him" },
    ],
    cliff: "In the kitchen the pot is still warm. The lid is on. You do not lift it. You already know you should not.",
  },
  {
    id: "voice",
    title: "A Voice That Never Breathes",
    art: "/art/poster-voice.jpg",
    video: "/videos/voice.mp4",
    lines: [
      "A door at the end of the hall is locked from your side. From the other side your mother says your name.",
      "She sounds frightened in the right places. She says a woman came to return a painting, and that your father let her in because he was sorry.",
      "Then she says it again, in the same breath, with no breath in it.",
    ],
    spots: [
      { id: "key", name: "The key on your side", body: "Whatever is in there cannot open the door. That does not make it your mother." },
      { id: "breath", name: "Wait for her to breathe", body: "She never does. Your mother stopped in the middle of sentences when she was afraid. This mouth does not." },
      { id: "secret", name: "Ask the name only she used", body: "It answers with the name on the parish record. Not the one she used when she was cross with you." },
    ],
    choices: [
      { id: "open", label: "Unlock the door.", echo: "The room is empty. The laugh is behind you now, in the hall, wearing her mouth.", flag: "opened" },
      { id: "test", label: "Ask about the night the bread burned.", echo: "A pause, then, perfectly: “I never burned bread.” True. And the wrong mouth.", flag: "tested" },
      { id: "refuse", label: "Leave it locked. Do not answer.", echo: "The voice gets smaller. It says your name until it sounds like a recording of a recording.", flag: "refused-voice" },
    ],
    cliff: "She is on the stairs. Not hiding. She looks at the locked door the way a person looks at a gift they have already opened.",
  },
  {
    id: "road",
    title: "The Boy Who Never Arrives",
    art: "/art/scene-road.jpg",
    video: "/videos/scene-road.mp4",
    lines: [
      "Through a frame in the hall you see a boy running toward a house. The roof never gets closer. The white stone by the ditch is always the next thing he reaches.",
      "He sees you. He does not ask you to save him. He asks you to believe the road is wrong, because nobody else will.",
      "A thread sits at his sleeve. One small thing at a time is leaving him: the weight of a step, the end of a sentence, the sense that someone is beside him.",
    ],
    spots: [
      { id: "stone", name: "The white stone", body: "He has cut tally marks into a piece of chalk. The number climbs. The road does not." },
      { id: "window", name: "The figure in the window", body: "It waves in the same rhythm every time. Last night it waved with the wrong hand. He does not look anymore." },
      { id: "stitch", name: "The thread at his cuff", body: "Open. Not sealed. If you touch it, it learns your hand. If you leave it, it keeps taking him in pieces." },
    ],
    choices: [
      { id: "believe", label: "Tell him you believe the road is a lie.", echo: "He almost cries and refuses to. “Then don’t follow me. Following is how it keeps you.”", flag: "believed" },
      { id: "touch", label: "Touch the thread.", echo: "It sticks to your finger like a hair in paint. Somewhere a stitch you did not make closes by a breath.", flag: "touched-stitch" },
      { id: "leave-boy", label: "Step back from the frame.", echo: "He keeps running. The house in the distance waves with the wrong hand. You will hear his steps and never his arrival.", flag: "left-boy" },
    ],
    cliff: "She speaks from the stairs, almost kind. “He is brave. Bravery is not a way out.”",
  },
  {
    id: "witch",
    title: "What She Loved",
    art: "/art/scene-witch.jpg",
    video: "/videos/scene-witch.mp4",
    lines: [
      "“I loved him,” she says. She does not raise her voice. “I restored what he abandoned. I learned the weight of his brush. I waited.”",
      "“He married her. He had you. He sent me a letter that said he was happy, as if happiness were an explanation.”",
      "She looks at your hands, which are older than the night you opened the book. “I did not take you to punish you. I took you so he would have to come looking. He did not come looking for me.”",
    ],
    spots: [
      { id: "letter", name: "The letter", body: "Three lines. He is married. There is a child. He hopes she will be glad for him. He does not ask how she is." },
      { id: "promise", name: "The ring in her pocket", body: "Not a wedding ring. Older. Sized for a hand that was promised something and then left holding a brush." },
      { id: "pot", name: "Ask what was in the pot", body: "She almost answers. Then she smiles the way people smile when the truth would end the conversation. “He was hungry. I fed him.”" },
    ],
    choices: [
      { id: "name", label: "Make her say what she did to your mother.", echo: "She will not give you the act. She gives you the reason. “He left me. I made sure he could not leave her.”", flag: "named" },
      { id: "pity", label: "Tell her you are sorry he left.", echo: "For a moment she is only a woman who was not chosen. Then she remembers she is the one holding the key to the last door.", flag: "pitied" },
      { id: "hate", label: "Tell her love is not a right to a person.", echo: "She goes still. “That is what he said, at the end. You sound like him. That is why you will not leave unchanged.”", flag: "refused-her" },
    ],
    cliff: "She steps aside. The last room is not a painting. Your father is already in it, looking for a face he recognizes.",
  },
  {
    id: "door",
    title: "The Last Unpainted Inch",
    art: "/art/trap.jpg",
    lines: [
      "He sees you and he breaks. “You’re here. You’re small. Thank God you’re small.”",
      "You are not as small as the night you were taken. He has not asked who you became. He asks, carefully, where your mother is.",
      "A door stands at the end of the room. It is ordinary wood. It might actually open. She stands on one side of it. He stands on the other. Neither will walk through unless you ask.",
    ],
    spots: [
      { id: "eyes", name: "His eyes", body: "He wants the child he failed to finish painting. He has not asked what you saw at the table." },
      { id: "fleck", name: "His mouth", body: "A fleck of the meal is still there. If you tell him, he will put a hand over it and not take the hand away." },
      { id: "margin", name: "The unfinished edge of the door", body: "The way out has always been the part no one painted. The key is your mother’s key to the studio. It fits. It has fit the whole time." },
    ],
    choices: [
      { id: "alone", label: "Go through alone, and tell him the truth first.", echo: "You tell him the meal was her. He does not believe you. Then he does. You step into rain. You are out. You are not a child. The street does not know your name.", flag: "alone" },
      { id: "with", label: "Take him with you. Do not make her say it.", echo: "He follows, grateful and ignorant. At the threshold he gags once, as if the house is trying to give the meal back. You do not turn around.", flag: "with-him" },
      { id: "stay", label: "Stay until she says she is sorry.", echo: "She will not. The door stays open behind you. Staying is also a sentence, and you chose the length of it.", flag: "stayed" },
    ],
    cliff: "The plate is still in the house, turned the wrong way up.",
  },
];
