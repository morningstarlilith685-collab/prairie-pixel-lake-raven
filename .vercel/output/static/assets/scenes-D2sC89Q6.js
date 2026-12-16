import{a as e,i as t,n,r}from"./index-CpuEsrgi.js";import{t as i}from"./paywall-BMi-wzHm.js";var a=e(t(),1),o={scenes:[{id:`01`,title:`THE PAGE THAT BREATHES`,art:`/art/scene-page.jpg`,narration:`At first, nothing in the room changes.

Your father is downstairs. You hear the faint scrape of his chair and the dry cough he makes when he leans over a painting for too long. Rain strikes the pane in small, honest taps. Your book rests against your knees. You are supposed to be sleeping, but the next page begins with a sentence you don't remember reading.

*The girl turned the page because she had no idea the page was looking back.*

You read it again.

The illustration shows a little room with a tall window, a candle, and a child sitting in a chair. You recognize the chair because you're in it. You recognize the candle because it is burning at your elbow. There is one mistake: in the book, the candle has already gone out.

A soft hiss rises from the page.

Your candle dies.

The room goes dark, except the flame inside the illustration, which now burns bright as a little heart.

"Papa?"

No answer.

You try to pull your hand away from the page. It stays where it is—not stuck, exactly. The paper has become warm, and a shape beneath it presses upward into your palm, gentle as another hand.

Words appear below the illustration in ink that gleams wetly: *One more page and you will never have to be alone.*

A woman speaks from the picture.

"That's a lovely way to hold a book," she says. "So carefully. As if the words might be hurt."

The voice is near your left ear. The woman is still inside the illustration. You cannot see her face, but you can see a red rose where her shadow ought to be.

"What are you?" you whisper.

"Someone who can keep a story from ending."

Beyond the book, your father's unfinished portrait creaks. It shows you reading in the same chair, but the painter never finished the hands. In the darkness, the painted hands are moving.

A single page turns without your touching it.

**A voice, your own voice, sounds from the other side:** "Papa... don't let her finish me."`,hotspots:[{name:`Inside front cover [LOOK CLOSER].`,detail:`A dedication in the father's uneven handwriting remains beneath the new ink. It recalls a small argument about how the story should end. Acquire **BOOK memory anchor** if the player reads it aloud or recognizes it rather than simply collecting it.`},{name:`Unfinished portrait [INSPECT].`,detail:`The lower right-hand corner has never been painted. When the girl looks directly at it, the woman's voice falters. Record **Open Margin** clue, not an exit yet.`},{name:`Door latch [TRY].`,detail:`The door is physically present but cannot be reached once the page has begun taking her; capture is fixed, and the action leaves a meaningful sound her father may hear.`}],choices:[{letter:`A`,title:`LOOK CLOSER: Read the dedication aloud.`,response:`You say the last line in your father's voice, stumbling over the word he always misspells. The black new ink shrinks away from the letters.

"That line isn't part of my book," the woman says.

"Papa wrote it."

Silence. Then: "Of course he did."`,echo:"Gain `BOOK=true`, `witch_hold=0`, `father_awareness=0`. The witch now knows the girl has recognized an original memory anchor; later copied explanations become easier to challenge."},{letter:`B`,title:`RUN: Call Papa and push for the door.`,response:`You fall to the floor. The book opens beneath you like a trapdoor made of warm paper. You shout his name with such force that the rain seems to stop to listen.

Downstairs, a chair scrapes back.

"I'm coming!"

His voice reaches you as the dark inside the page rises past your knees. The room is still there when you disappear from it.`,echo:"`father_awareness+1`; the father begins searching with a witnessed impossible sound. BOOK remains recoverable later in the studio."},{letter:`C`,title:`TRUST: Ask the woman to show you the garden.`,response:`"Is Papa there?" you ask.

"Not yet," she answers, warm as candlelight. "But nobody will hurry you here."

The illustration unfolds into a beautiful garden. You step forward, and it feels like walking into sunlight.`,echo:"`witch_hold+1`; earn escorted access to the garden, but the woman's later claim that the girl “asked to stay” is demonstrably false. Curiosity is not consent to captivity."}],cliff:`A candle relights in the father's real room. He reaches the doorway and finds the chair empty, the book open, and a wet footprint on the page. He bends close.

Inside the unfinished portrait, a little girl sits where his daughter sat a moment ago. Her mouth is moving.

He cannot hear her.

Until he lifts the frame.

"Papa," she says, and the sound comes not from the room, but from inside his hands.

**Scene outcome:** Inciting capture always occurs. Different routes preserve memory, witness, or trust conditions rather than pretending the first choice prevents the established disappearance.`,fatherText:``,fatherChoices:[]},{id:`02`,title:`THE CHICKENS KNOW YOUR NAME`,art:`/art/victims.jpg`,narration:`The first thing you smell is bread.

Fresh bread. Butter. Damp earth after rain. In the garden, a row of white hens wanders under an apple tree, and the sun shines from a part of the sky where you cannot see it. You wake on a bench beside a folded shawl. For an instant you are relieved. The story has become somewhere you can touch.

A hen comes toward you, pecks the stone three times, and tilts its head.

"You're the bold one," you tell her. "I'll call you Captain."

She pecks again. One. Two. Three.

You laugh. The sound is real; your stomach is real; the warm bread waiting on the table is real. Whatever the place is, it lets you feel happy. That almost makes you cry.

A woman stands at the gate with a shallow basket of grain. She is beautiful in a way that makes it difficult to remember her face after looking away.

"I knew you'd like them," she says. "Children always need something to look after."

"When can I see Papa?"

"When you are ready," she says.

"Ready for what?"

The woman drops grain onto the ground. Captain rushes toward it, pecks the stone three times, and tilts her head at exactly the angle she did before.

You hold your breath.

The woman smiles. "Breakfast."

From a distant well comes the sound of a child humming a lullaby. You look toward the sound. The well is dry, and there is nobody beside it.

"Is someone there?" you ask.

"There are always songs in old houses," the woman replies.

Your shadow points toward the gate. The woman's shadow points toward the tree. The sun has not moved.`,hotspots:[{name:`Captain's stone [INSPECT].`,detail:`Count three pecks, a pause and an identical head tilt on two consecutive cycles. Obtain **Repeated Gesture** clue. It indicates patterned repetition, not that the child's happiness is fake.`},{name:`Shadows [COMPARE].`,detail:`Two shadows disagree about the sun's direction. Obtain **No Single Sun** clue, which will later help identify one of the linked paintings.`},{name:`Dry well [LISTEN].`,detail:`Hear the unknown child deliberately **stop** singing for one beat before continuing. Obtain **Missing Measure** clue, leading to the proposed Bell Child later.`},{name:`The rose [INSPECT BEFORE ACCEPTING].`,detail:`A thorn twitches whenever the woman speaks, even when wind is absent. If worn by agreement, the rose lets the witch hear nearby words and track its bearer. If hidden and unaccepted, it can later catch thread.`}],choices:[{letter:`A`,title:`STAY: Feed the chickens and speak of home.`,response:`You scatter grain. Captain rushes toward you, and the woman watches from the gate. You tell the hen about a kitchen floor that always feels cold, even in summer, and the sound of your father knocking on the doorframe before coming in.

For one instant the garden smells of that real kitchen. The woman loses her smile.

"You keep such ordinary things," she says.

"They're mine."`,echo:"Acquire **HOME memory fragment**; `witch_hold` unchanged. Positive joy remains genuine; remembering home interrupts false comforts later."},{letter:`B`,title:`QUESTION: Ask the woman to explain the repeated pecking.`,response:`The woman goes still.

"The garden is very well tended," she says.

"So why does Captain do it again exactly the same way?"

"Perhaps she likes the sound."

"She does it when there isn't any grain."

For the first time, the woman's pleasant expression makes you afraid.

"Some things are more comfortable when they are predictable," she says.`,echo:`Gain **Loop Hypothesis**. The woman stops offering simple explanations and may become more direct about the costs of staying.`},{letter:`C`,title:`HIDE: Take the rose but do not accept her promise.`,response:`"You may wear it," the woman says. "Then I will always know where to find you."

"I only want to see it," you reply.

You conceal it beneath your shawl without wearing it. A sharp thorn catches the fabric. The woman looks at your empty hand, then toward the well.

"A gift that is not worn is a strange gift," she says.`,echo:`Gain **Unclaimed Rose / Thorn** without automatically granting surveillance. Later the thorn can interrupt Touched thread; not a sealed Stitch.`}],cliff:`The humming stops. Every hen freezes with one foot raised.

Somewhere below the well, a little voice whispers, "You mustn't sing the ending."

The woman at the gate calls, so gently that you almost obey, "Come inside. It's time to grow."

You look at your hand. It seems only a little larger than it did when you woke up.

A button at your wrist snaps loose.`,fatherText:``,fatherChoices:[]},{id:`03`,title:`THE HOUSE AT THE END OF THE FALSE ROAD`,art:`/art/scene-road.jpg`,narration:`You find the road beyond a narrow arch of painted ivy. The stones beneath your feet are cool and wet. Ahead of you is a little boy running as if he has been running his entire life.

"Wait!" you shout.

He doesn't turn.

He runs past a white stone beside the ditch. Three breaths later he is running toward the same white stone again. You think he has circled the road until you notice the trees. Their branches are in exactly the same positions. The house at the end has not shifted. Nothing seems to have moved except the boy.

"Stop," you say. "Please."

He stops so suddenly he nearly falls.

"Don't follow me," he says.

"Why?"

"Because it likes that."

"What does?"

The boy lifts one hand and points at the house. A curtain moves in the upstairs window, but there is no person behind it that you can see.

"That's where I live," he whispers. "Or it was. I don't remember the color of our front door anymore."

You step nearer. His sleeve is caught by a black thread so fine you mistake it for a hair.

"You're bleeding?" you ask.

"No. It's worse."

He takes a step. There is no sound from his shoe. His next step makes a soft crunch in the gravel.

"Sometimes," he says, "the ground forgets I'm standing on it."

You reach the white stone. A row of tally scratches marks the chalk tucked into his pocket. He guards it as if it is the most valuable thing he owns.

"That's how many times I've tried," he says. "I stopped counting the days. The days won't stay in order."`,hotspots:[{name:`The white stone [LOOK CLOSER].`,detail:`A naturally chipped corner and a patch of yellow lichen remain identical at the start and end of the boy's attempted run. Record **Unmoved Landmark**. The player must not claim that the witch has altered the road itself.`},{name:`The boy's chalk [ASK TO SEE, DO NOT STEAL].`,detail:`Count tally marks; a later tally includes a gap where a number should be. Record **Unfinished Count**; ask why he stopped counting one particular attempt.`},{name:`His shadow [COMPARE].`,detail:`It points the correct direction at dawn, then appears a fraction late when he moves. Record **Delayed Presence**. This is a warning of the boy's vulnerability, not evidence that he has already been sealed.`}],choices:[{letter:`A`,title:`STAY: Sit beside the boy and ask what he remembers.`,response:`You sit in the ditch without asking him to keep running. He watches you warily.

"You're not going to tell me I'm imagining it?"

"No."

"That's new."

For a long time he says nothing. Then: "My mother used to tell me to look at the sun when I got lost. I can't find it in this sky."`,echo:"`boy_trust+2`, learn **The Wrong Sky**; he offers to show you the road's hidden frame margin when he is ready."},{letter:`B`,title:`RUN: Take his hand and try to reach the house together.`,response:`He resists. Then he sees that you are not letting go just to prove him wrong, and begins to run beside you. You reach the stone again, breathless. The house hasn't come nearer.

"You see?" he says. "I told you."

"I believe you."

He looks at your hands as though he has forgotten what it felt like to hold someone's.`,echo:"`boy_trust+1`, acquire **Shared Loop**. Running fails as an escape but succeeds as corroboration; don't mistake failure for lack of agency."},{letter:`C`,title:`LOOK CLOSER: Follow the edge of the road's painted shadow.`,response:`You notice a narrow strip of colorless air between the road and the painted border of the sky. The boy steps toward it, then hesitates.

"That's the part she hasn't finished," he says. "It's not home. But it goes somewhere else."`,echo:`Obtain **Unclaimed Margin** clue. If the boy is willing, he helps map a future passage; the margin isn't automatically a safe exit.`}],cliff:`The house at the end of the road remains exactly where it was.

The boy lifts his foot. The dirt beneath it makes no mark.

He stares at the smooth surface. "I didn't do that."

A thread of black gold light catches his sleeve and pulls taut for an instant. Then it goes slack.

"It knows I'm here," he whispers.

From the far window of the distant house, a small figure raises a hand in welcome.

The boy turns away before you can ask who it resembles.

**Scene outcome:** Boy remains **Open** or **Touched** depending on later linked decisions; never automatically Sealed in this scene.`,fatherText:``,fatherChoices:[]},{id:`04`,title:`THE CHAPEL THAT SINGS BACK`,art:`/art/scene-witch.jpg`,narration:`You find the chapel by following music you can barely hear.

The painted door stands inside a picture no wider than your hand. It shows a little room with three pews and a bell hung above the aisle. When you lean close, the room leans close too. The candle smoke bends toward the gap. Then your shoes are on cold stone, and the picture has become a place.

A child sits beneath the bell with a scrap of music across her knees. She hums four notes, pauses, and hums four more.

"Who are you?" you ask.

She closes the music so fast the paper cracks.

"If you're her," she says, "you'll know the next word."

"Who is her?"

"The woman who comes without knocking. She knows everyone's next word."

You step into the aisle. The bell moves softly overhead. It makes no sound.

From a doorway behind the child comes a woman's voice, sweet and desperate.

"Darling? Come downstairs. I've been looking everywhere."

The child covers her ears.

"That's my mother's voice," she says. "But it isn't my mother."

"How do you know?"

She looks at you with a child's fierce exhaustion.

"My mother used to stop in the middle of that song because she couldn't remember the words. That one never stops."

The voice in the doorway repeats, without breath or hesitation, "Darling? Come downstairs. I've been looking everywhere."

You see the girl counting under her breath: four notes, a rest, four notes.

"Please," she says. "If you speak to it, it learns how you sound."`,hotspots:[{name:`Music sheet [READ].`,detail:`A rest appears where a note has been painted over, forming a gap in the melody. Record **Missing Measure** (corroborates well clue).`},{name:`Bell clapper [INSPECT].`,detail:`Wrapped in velvet; movement cannot produce sound, so a later ringing noise cannot be casually attributed to the chapel bell. Record **Muted Bell**.`},{name:`Doorway voice [LISTEN].`,detail:`The false speaker repeats an entire sentence with identical timing. The girl's own hum contains one irregular breath and intentional silence. Record **Breath Difference**. The witch may be imitating a familiar voice; neither resemblance nor its emotional force is proof the actual family member is there.`}],choices:[{letter:`A`,title:`LISTEN: Wait through the silent measure.`,response:`You say nothing. The voice in the doorway repeats again, but in the place where a breath should come, you hear a faint scrape, like a brush against rough canvas.

The child lowers her hands.

"You heard it too," she whispers.

You nod.

"Good. It likes people who fill the silence for it."`,echo:"`bell_child_trust+2`; gain **False Voice Test**. The child can later identify an imitated call in another painting."},{letter:`B`,title:`QUESTION: Ask the copied voice to name an unshared memory.`,response:`"What did you say when you burned the bread?" you call.

The voice answers immediately: "Darling? Come downstairs. I've been looking everywhere."

The child lets out a shaky laugh that turns into a sob.

"She never burned bread," she says. "We didn't even have an oven."`,echo:"Gain **Imitation Contradiction**; `bell_child_trust+1`. This offers evidence but also frightens the child. The player can offer comfort afterward."},{letter:`C`,title:`TRUST: Promise to take the child away now.`,response:`"I'll get you out," you say before you know how.

The child looks toward the doorway. "Don't say things you can't do. She collects promises."

"I meant it."

"Then learn how first."`,echo:`A **Promise Debt** flag is set, not a magical punishment. The child may later test whether you respect her choices rather than demand she follow you blindly; potential trust can be repaired by honest action.`}],cliff:`The chapel door swings inward.

The voice outside is no longer the child's mother.

It is your father.

"Where are you?" he calls, ragged with relief. "I found the painting. I can bring you home."

You open your mouth.

The Bell Child catches your wrist.

"Wait for him to breathe," she says.

He speaks again.

This time, he doesn't.`,fatherText:``,fatherChoices:[]},{id:`05`,title:`THE CLASSROOM OF THE OTHER YOU`,art:`/art/faces.jpg`,narration:`You enter through a frame inside another frame. The room smells of chalk and old fabric. There are two desks, one teacher's table, and a blackboard on which someone has written in a childish hand: **WE ARE VERY HAPPY HERE.**

A boy in a blue coat sits at the window.

He looks up when you enter, smiles politely, and says, "Welcome. Everything is lovely."

From beneath the other desk comes a hard knock.

You crouch. Another boy is hiding there, wearing the same blue coat and the same frightened face.

"Don't listen to him," the hidden boy whispers.

The boy at the window laughs. "Of course I would say that. We look alike."

"Which one of you is real?" you ask.

The hidden boy flinches as if the question hurts.

"I'm trying to remember," he says.

The other boy answers promptly: "I am the one who behaves properly."

You look at the blackboard. The letters are perfectly shaped, as though someone has drawn them instead of learning to write them.

"Ask us something," says the boy at the window. "Anything."

"No," says the hidden one. "Not anything. She can teach them the things you say out loud."

The copy stands, adjusts his coat, and tilts his head exactly as you do.

Then he tilts it **before** you move.

"See?" he says brightly. "I'm getting better."`,hotspots:[{name:`Slate [INSPECT].`,detail:"Under the hidden desk is a half-written sentence: `___ is not a kindness when you can't leave.` The missing first word was withheld on purpose. Record **Unfinished Sentence**."},{name:`Window reflection [LOOK CLOSER].`,detail:`One boy's reflection moves half a breath later than his body. A copy's motion can be excellent; a lag doesn't prove someone is evil or that the reflected figure is the genuine person, but it shows the room contains manufactured performance.`},{name:`Paper boat [INSPECT].`,detail:`A tiny paper boat folded from the edge of an exhibition brochure; the inside fold contains a pencil mark made by the child outside the painting. Record **Private Fold**, a piece of evidence that survives across representations.`}],choices:[{letter:`A`,title:`QUESTION: Quietly ask the hidden boy why he left the sentence incomplete.`,response:`He looks at the slate.

"Because she wanted me to finish it with her word," he says. "She said the word was 'obedience.' I wanted it to be 'safety.' Then I decided it could stay blank."

"Why?"

"Because it was mine."`,echo:"Gain **Chosen Silence**; `copy_child_trust+2`. The original child confirms a deliberate choice the witch's moving likeness cannot independently originate; do not treat the copy as a living replacement."},{letter:`B`,title:`LOOK CLOSER: Examine the paper boat without speaking.`,response:`Its fold matches the child hiding beneath the desk, who remembers making it when he still thought the room was an exhibition. The copy at the window reaches for it and says, "I made that. I can make another."

"That isn't the point," the hidden boy says.`,echo:"Gain **Private Fold**; `copy_child_trust+1`. Player learns the difference between duplicating an object and remembering its personal meaning."},{letter:`C`,title:`TRUST: Take the window boy's hand and ask him to lead you out.`,response:`He stands and opens a door you hadn't seen. "Of course. I'm very good at helping."

The hidden boy presses both hands over his mouth. He wants to shout, but he is afraid that any word he says will be copied.

At the door, the polished boy whispers, "She will be so pleased you chose the better one."`,echo:"`copy_child_trust−1`; unlock **Imitation Route**, a dangerous but recoverable side corridor. A clue in the mirror shows the exit is a painted interior wall, not a true margin. The player can return and reconsider."}],cliff:`The hidden child emerges at last. He looks at the boy by the window, and for a moment both stand at the same angle under the same light.

"If you're really me," the copy says pleasantly, "why does she keep you under the desk?"

The hidden boy answers without looking away: "Because I still know how to say no."

Someone writes a new sentence on the board with no chalk touching it:

**ONE OF YOU WILL BE FINISHED.**

The copy smiles.

The real child begins to cry—not because he believes it, but because he understands what the threat means.`,fatherText:``,fatherChoices:[]},{id:`06`,title:`THE LAST UNPAINTED INCH`,art:`/art/scene-brush.jpg`,narration:`The room is beautiful in a way that makes you want to leave before you can explain why.

Candles burn at different heights. Paintings hang so close together that their frames seem to lean against each other for support. Roses have been laid on a long worktable beside a black brush, a narrow spool of thread, and an open journal whose pages have been written over many times.

The witch stands with her back to you.

"I wondered when you'd find this room," she says.

You look at the journal. There are lines of ordinary accounts—varnish, pigments, frames, drying time—then names crossed out so carefully that the paper has worn thin beneath them.

"Those are people," you say.

"They are things I kept safe."

"You crossed them out."

The witch turns. "You think I took them because I hated them? Time would have ruined them. People grow old. They forget. They disappoint the ones who love them. I stopped that."

On the nearest canvas a tiny painted hand presses against the surface from the inside. The hand is not yours.

From somewhere beyond the frames comes the Road Boy's voice.

"Don't touch the gold line. It doesn't hurt at first."

The witch glances toward the sound, not surprised, only faintly displeased.

"He won't stop running," she says. "Some children cannot bear to be cared for."

"Care isn't a trap," you say.

For the first time, she looks at you with something like sadness.

"Everything worth keeping must be held in place."

She raises the brush toward an unfinished margin. Gold-black thread quivers between two frames. One delicate loop tightens around a painted wrist at the edge of your vision.

**The room is not asking who you are. It is asking who has the right to keep you.**`,hotspots:[{name:`The journal [READ].`,detail:`Compare ordinary restoration notes with later entries. Find the words **OPEN → TOUCHED → SEALED**. A margin note warns that a final Stitch cannot restore a person by painting their likeness anew. Record **Sealing Rule**.`},{name:`The black brush [INSPECT].`,detail:`It can alter painted spaces and create likenesses, but cannot invent another person's lived identity. Touching it recklessly may reveal your location; don't declare it a universal resurrection tool.`},{name:`The rose thorn [USE if unclaimed].`,detail:`It can catch a still-loose thread, buying the boy time if he is only Open or Touched. It has no retroactive effect on a Sealed child.`},{name:`The unfinished edge [LOOK CLOSER].`,detail:`A narrow unclaimed band between frame and painting might allow movement; it cannot guarantee a safe route home without recognized anchors and a later consent-based decision.`}],choices:[{letter:`A`,title:`SAVE: Interrupt the loose Stitch before it closes.`,response:`*(Requires Rose Thorn or an alternative discovered method.)*

You hook the fine thread with the thorn. The whole room goes quiet. The witch turns her head slowly toward your hand.

"You would spoil a painting," she says, "for a boy you only just met?"

"He's not a painting."

Something on the other side of the frame breathes.`,echo:`If boy is **Open/Touched**, set a temporary **Held Open** rescue window. He is still an independent person and must choose whether to use it. No unconditional promise of escape.`},{letter:`B`,title:`QUESTION: Confront the witch with her own journal.`,response:`"Your book calls it 'sealing.' You said you were keeping them safe. Why did you cross out their names?"

The witch's eyes move to the page as though seeing it for the first time.

"Do you know what a restorer does?" she asks.

"Saves what is damaged."

"Sometimes you remove a little of the old thing so the picture can survive."

"They're not pictures."

Her smile goes very still. "That's the part you refuse to understand."`,echo:"Gain **The Witch's Contradiction**, `witch_hold−1` if the player names possession as different from preservation. Opens later debate, not a cure."},{letter:`C`,title:`PAINT: Try to open the unfinished strip without copying a person.`,response:`*(Requires knowledge of the margin.)*

You lift the brush. It is far heavier than its size suggests. Instead of drawing a face, you draw a narrow space beside the frame—a doorway that belongs to nobody yet.

The witch reaches for your wrist.

"A place without a person," she says, sounding suddenly frightened. "Do you know what might come through it?"

"No."

"Then stop."`,echo:`Gain **Unclaimed Passage** with unknown destination, not an assured exit. The player sees that painting spaces is different from painting obedient likenesses; the passage will need future evidence and willing participants.`}],cliff:`Outside, thunder fades. Inside the picture, the witch stands behind the girl with the spool of thread in her hand.

"You see?" she tells the father. "I have given her years. She has become extraordinary."

He keeps looking at his daughter.

The witch lifts the thread.

"Now tell me," she says softly, "which version of her do you intend to save?"

The girl's hand rises against the glass.

"Papa," she whispers. "Before you answer, there's something I need you to know."

At the edge of the frame, the Bell Child's song starts again, but the last note is missing. The Road Boy's footsteps go silent. The Copy Child says the one word his copy has never learned.

**Cut to black before revealing the word.**

**Six-scene mini-arc complete.** The next act continues with the protected eighteen-scene outline: journal investigation, father–daughter truth, rescue choices, and one of the author's approved ending routes. The witch's final intention, new children’s long-term fates, and the true escape outcome remain open for creator decisions.`,fatherText:`The perspective changes **only after** the girl's chosen action. The father stands in his real studio before the portrait that has been aging without him. He has heard a voice from it—a familiar voice made unfamiliar by the passing of years.

"Papa?" it says.

He turns.

In the painting, his daughter is no longer the age she was when he last held her hand. She looks back with her own hard-won recognition. She is frightened, but she is not a picture of fear. She is a person who has lived without him.

He reaches for the brush.`,fatherChoices:[{letter:`1`,title:`SAY: 'Tell me what happened to you.'`,response:`"It will take a long time," she says.

"Then I'll listen."`,echo:`Begin **TRUTH anchor path**. Does not instantly free her.`},{letter:`2`,title:`SAY: 'I can paint you exactly as you were.'`,response:`She takes a step back from the glass.

"That isn't who I am anymore."`,echo:"`father_respect−1`; temptation toward false restoration established; recoverable through later listening."},{letter:`3`,title:`LOOK CLOSER: Read the dedication he wrote before she vanished.`,response:`He finds the imperfect sentence in his own hand. He remembers what she said when he tried to finish it for her: *You don't get to pick the end of my story.*`,echo:`Recover **BOOK** if missed; strengthens later truth conversation, not automatic rescue.`}]}]},s=[{id:`girl`,name:`The Reading Girl`,proposed:!1,meetsAt:0,need:`To be heard as the person she becomes, not only remembered as the child she was.`,clue:`A dedication in her father’s uneven hand, still under the new ink.`,question:`If the painted years were real to her, who has the right to erase them?`,paragraphs:[`Her father painted her because she never sat still long enough for him to remember her face. She argued with authors. She asked why every lost girl in a story needed someone else to tell her where home was. He never finished the portrait. One evening she sat beside it and read one more page.`,`The sentence under her finger said the garden had room for another daughter. She woke on birthdays nobody outside had celebrated. The same hen pecked the same stone. Her sleeves grew short. A little portrait in the hall never grew, and then she realized the portrait was herself.`,`The worst of it is not dying. It is reaching her father and hearing him beg for the small child he remembers, while she has become someone he has never met.`]},{id:`boy`,name:`The Road Boy`,proposed:!1,meetsAt:2,need:`To be believed when he says the road is wrong.`,clue:`Tally marks on a piece of chalk. The number rises. The road does not.`,question:`When the world stops registering his footsteps, can another child still help him out?`,paragraphs:[`He remembers a small errand and a door closing behind him. The road was familiar. The roof at the end was the right roof. He ran, certain he would be scolded for being late.`,`The trees never moved. The white stone beside the ditch never moved. He did. Every attempt ended at that stone. A figure in the window waved in the same rhythm, and the next time it waved with the wrong hand. He stopped looking.`,`The stitch takes one small thing at a time: the weight of a footstep, the end of a sentence, the sense that someone is standing beside him. The road stays. He becomes less able to exist on it.`]},{id:`bell`,name:`The Bell Child`,proposed:!0,meetsAt:3,need:`To own her own voice again.`,clue:`A missing measure. The silence is a pause only a frightened child would leave.`,question:`When a voice is recognizable but belongs to the wrong mouth, whom do you believe?`,paragraphs:[`She sang when she was nervous, and when she thought nobody could hear. A woman repairing a painting asked her to sing beside a chapel portrait, so the room could be remembered. The next morning her melody came out of the painting after she had stopped.`,`On the third day her mother’s voice called from upstairs and never took a breath. She followed it in. Outside, the house still sings pieces of her. Inside, she cannot tell which of the searching voices are her family. She has started leaving silences a copy never makes.`]},{id:`copy`,name:`The Copy Child`,proposed:!0,meetsAt:4,need:`To remain a person who can choose, rather than a perfect copy.`,clue:`A slate with the first word missing. He remembers why he refused to write it.`,question:`If someone wearing your face says they are happier than you, will anyone believe you are real?`,paragraphs:[`He made paper boats and tiny doors. At an exhibition a restorer asked if he would help finish a portrait of a boy in a blue coat. He was proud enough to say yes.`,`The boy in the painting copied his smile half a heartbeat late, then his frown, then began to speak before he did. The copies thank her. They say they are happy. When he resists, she asks why he cannot be more like himself.`,`He hid an unpainted strip behind the slate and would not give up the first word of a private sentence. A face can be reproduced. The choice inside it cannot.`]}],c=r(),l=o.scenes,u=`unwritten-six`,d={chapter:0,phase:`explore`,choice:null,read:[],notes:[],history:{},fatherChoice:null};function f(e){return e.toLowerCase().replace(/\b\w/g,e=>e.toUpperCase())}function p({text:e}){let t=e.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);return(0,c.jsx)(c.Fragment,{children:t.map((e,t)=>e.startsWith(`**`)&&e.endsWith(`**`)?(0,c.jsx)(`strong`,{className:`text-gold`,children:e.slice(2,-2)},t):e.startsWith(`*`)&&e.endsWith(`*`)?(0,c.jsx)(`em`,{className:`text-gold`,children:e.slice(1,-1)},t):(0,c.jsx)(`span`,{children:e},t))})}function m({text:e}){return e?(0,c.jsx)(`div`,{className:`space-y-4 text-lg leading-relaxed`,children:e.split(/\n\n+/).map(e=>(0,c.jsx)(`p`,{children:(0,c.jsx)(p,{text:e})},e.slice(0,40)))}):null}function h(){let[e,t]=(0,a.useState)(d),[r,i]=(0,a.useState)(!1),[o,s]=(0,a.useState)(null),[p,h]=(0,a.useState)(!1);if((0,a.useEffect)(()=>{let e=localStorage.getItem(u);if(e)try{let n=JSON.parse(e);n&&typeof n.chapter==`number`&&t({...d,...n})}catch{}i(!0)},[]),(0,a.useEffect)(()=>{r&&localStorage.setItem(u,JSON.stringify(e))},[e,r]),(0,a.useEffect)(()=>{r&&window.scrollTo(0,0)},[e.chapter,e.phase,r]),!r)return(0,c.jsx)(`main`,{className:`min-h-dvh bg-bg`});if(e.phase===`done`)return(0,c.jsxs)(`main`,{className:`mx-auto min-h-dvh max-w-2xl px-5 py-10`,children:[(0,c.jsx)(`p`,{className:`text-xs tracking-widest text-gold uppercase`,children:`Six scenes`}),(0,c.jsx)(`h1`,{className:`font-display mt-3 text-5xl text-fg`,children:`The word is still missing.`}),(0,c.jsx)(`p`,{className:`mt-6 text-lg leading-relaxed`,children:`The witch asks which version of the girl he means to save. The Bell Child’s last note does not arrive. The boy’s footsteps go quiet. The Copy Child says the one word his copy never learned. You do not hear it.`}),(0,c.jsx)(`p`,{className:`mt-4 text-muted`,children:`The Reading Girl and the Road Boy are the children from the paintings. The Bell Child and the Copy Child are new. None of the seven endings has been chosen.`}),(0,c.jsxs)(`p`,{className:`mt-4 text-sm text-muted`,children:[e.notes.length,` pieces of evidence kept.`]}),(0,c.jsx)(`button`,{type:`button`,onClick:()=>h(!0),className:`mt-8 inline-flex h-12 items-center rounded-card border border-gold px-5 text-gold`,children:`Read the four children`}),(0,c.jsx)(`button`,{type:`button`,onClick:()=>t(d),className:`mt-3 inline-flex h-12 items-center rounded-card bg-gold px-5 font-semibold text-bg`,children:`Play it differently`}),(0,c.jsx)(n,{to:`/`,className:`mt-3 block text-sm text-gold`,children:`Back to the book`}),p&&(0,c.jsx)(g,{chapter:l.length,done:!0,onClose:()=>h(!1)})]});let _=l[e.chapter],v=e.choice===null?null:_.choices[e.choice],y=e.history[1]===2,b=e.fatherChoice===null?null:_.fatherChoices[e.fatherChoice],x=_.fatherChoices.length>0&&e.fatherChoice===null;function S(n){let r=`${e.chapter}:${n}`,i=_.hotspots[n];s(i.detail),t(e=>e.read.includes(r)?e:{...e,read:[...e.read,r],notes:e.notes.includes(i.name)?e.notes:[...e.notes,i.name]})}return(0,c.jsxs)(`main`,{className:`mx-auto min-h-dvh max-w-2xl px-5 py-6 pb-16`,children:[(0,c.jsxs)(`div`,{className:`flex items-center justify-between gap-3`,children:[(0,c.jsx)(n,{to:`/`,className:`text-xs tracking-widest text-muted uppercase`,children:`Cover`}),(0,c.jsxs)(`p`,{className:`text-xs tracking-widest text-gold uppercase`,children:[`Scene `,_.id,` / 06`]}),(0,c.jsx)(`button`,{type:`button`,onClick:()=>h(!0),className:`text-xs tracking-widest text-gold uppercase`,children:`Children`})]}),(0,c.jsx)(`div`,{className:`mt-4 flex gap-1`,children:l.map((t,n)=>(0,c.jsx)(`div`,{className:`h-1 flex-1 rounded ${n<=e.chapter?`bg-gold`:`bg-line`}`},t.id))}),(0,c.jsx)(`figure`,{className:`mt-6 overflow-hidden rounded-card border border-line`,children:(0,c.jsx)(`img`,{src:_.art,alt:``,className:`aspect-video w-full object-cover`})}),(0,c.jsx)(`h1`,{className:`font-display mt-5 text-4xl leading-tight text-fg`,children:f(_.title)}),(_.id===`04`||_.id===`05`)&&(0,c.jsx)(`p`,{className:`mt-3 text-sm text-muted`,children:`A proposed child. Not the girl in the book, and not the boy on the road.`}),e.phase===`explore`&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`div`,{className:`mt-6`,children:(0,c.jsx)(m,{text:_.narration})}),(0,c.jsx)(`h2`,{className:`mt-8 text-xs tracking-widest text-gold uppercase`,children:`Look closer`}),(0,c.jsx)(`div`,{className:`mt-3 space-y-2`,children:_.hotspots.map((t,n)=>{let r=e.read.includes(`${e.chapter}:${n}`);return(0,c.jsx)(`button`,{type:`button`,onClick:()=>S(n),className:`w-full rounded-card border px-4 py-3 text-left ${r?`border-gold/50 bg-raised`:`border-line`}`,children:(0,c.jsx)(`span`,{className:`text-sm text-fg`,children:t.name})},t.name)})}),o&&(0,c.jsx)(`p`,{className:`mt-4 border-l border-gold/60 pl-3 text-sm leading-relaxed text-gold`,children:o}),(0,c.jsx)(`button`,{type:`button`,onClick:()=>t(e=>({...e,phase:`choice`})),className:`mt-6 inline-flex h-12 w-full items-center justify-center rounded-card bg-gold font-semibold text-bg`,children:`Choose what to do`})]}),e.phase===`choice`&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`h2`,{className:`mt-8 text-xs tracking-widest text-gold uppercase`,children:`Your choice changes the next room`}),(0,c.jsx)(`div`,{className:`mt-3 space-y-2`,children:_.choices.map((n,r)=>{let i=e.chapter===5&&r===0&&!y;return(0,c.jsxs)(`button`,{type:`button`,disabled:i,onClick:()=>t(e=>({...e,choice:r,phase:`outcome`,history:{...e.history,[String(e.chapter)]:r}})),className:`w-full rounded-card border border-line px-4 py-3 text-left disabled:opacity-40`,children:[(0,c.jsx)(`span`,{className:`text-xs tracking-widest text-gold uppercase`,children:n.letter}),(0,c.jsx)(`span`,{className:`mt-1 block text-fg`,children:n.title}),i&&(0,c.jsx)(`span`,{className:`mt-1 block text-sm text-muted`,children:`You need the unclaimed rose thorn. Hide the rose in the garden, and do not wear it.`})]},n.letter)})})]}),e.phase===`outcome`&&v&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`h2`,{className:`mt-8 text-xs tracking-widest text-gold uppercase`,children:`Consequence`}),(0,c.jsx)(`div`,{className:`mt-3`,children:(0,c.jsx)(m,{text:v.response})}),v.echo&&(0,c.jsx)(`p`,{className:`mt-3 text-sm text-muted`,children:v.echo}),x?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`div`,{className:`mt-8`,children:(0,c.jsx)(m,{text:_.fatherText})}),(0,c.jsx)(`h2`,{className:`mt-6 text-xs tracking-widest text-gold uppercase`,children:`The father chooses`}),(0,c.jsx)(`div`,{className:`mt-3 space-y-2`,children:_.fatherChoices.map((e,n)=>(0,c.jsxs)(`button`,{type:`button`,onClick:()=>t(e=>({...e,fatherChoice:n})),className:`w-full rounded-card border border-line px-4 py-3 text-left`,children:[(0,c.jsx)(`span`,{className:`text-xs tracking-widest text-gold uppercase`,children:e.letter}),(0,c.jsx)(`span`,{className:`mt-1 block text-fg`,children:e.title})]},e.letter))})]}):(0,c.jsxs)(c.Fragment,{children:[b&&(0,c.jsxs)(`div`,{className:`mt-6`,children:[(0,c.jsx)(`h2`,{className:`text-xs tracking-widest text-gold uppercase`,children:`The father`}),(0,c.jsx)(`div`,{className:`mt-3`,children:(0,c.jsx)(m,{text:b.response})}),(0,c.jsx)(`p`,{className:`mt-3 text-sm text-muted`,children:b.echo})]}),(0,c.jsx)(`div`,{className:`mt-8 border-t border-line pt-5`,children:(0,c.jsx)(m,{text:_.cliff})}),(0,c.jsx)(`button`,{type:`button`,onClick:()=>t(e=>e.chapter>=l.length-1?{...e,phase:`done`}:{...e,chapter:e.chapter+1,phase:`explore`,choice:null,fatherChoice:null}),className:`mt-6 inline-flex h-12 w-full items-center justify-center rounded-card bg-gold font-semibold text-bg`,children:e.chapter===l.length-1?`Hear what is withheld`:`Enter the next scene`})]})]}),e.notes.length>0&&e.phase!==`outcome`&&(0,c.jsxs)(`section`,{className:`mt-10 border-t border-line pt-4`,children:[(0,c.jsx)(`h2`,{className:`text-xs tracking-widest text-gold uppercase`,children:`Evidence`}),(0,c.jsx)(`ul`,{className:`mt-2 space-y-1 text-sm text-muted`,children:e.notes.map(e=>(0,c.jsx)(`li`,{children:e},e))})]}),p&&(0,c.jsx)(g,{chapter:e.chapter,done:!1,onClose:()=>h(!1)})]})}function g({chapter:e,done:t,onClose:n}){return(0,c.jsx)(`div`,{className:`fixed inset-0 z-40 overflow-y-auto bg-black/80`,role:`dialog`,"aria-modal":`true`,"aria-label":`The four children`,children:(0,c.jsxs)(`div`,{className:`mx-auto min-h-full max-w-2xl bg-bg px-5 py-6`,children:[(0,c.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,c.jsx)(`h2`,{className:`font-display text-3xl text-fg`,children:`Four children`}),(0,c.jsx)(`button`,{type:`button`,onClick:n,className:`text-sm text-muted`,children:`Close`})]}),(0,c.jsx)(`p`,{className:`mt-3 text-sm leading-relaxed text-muted`,children:`Two of them are already in the paintings. Two are proposals. None of them chose this, and none of their endings is decided.`}),(0,c.jsx)(`div`,{className:`mt-6 space-y-4`,children:s.map(n=>{let r=t||e>=n.meetsAt;return(0,c.jsxs)(`article`,{className:`rounded-card border border-line px-4 py-4`,children:[(0,c.jsx)(`p`,{className:`text-xs tracking-widest text-gold uppercase`,children:n.proposed?`Proposed`:`From the paintings`}),(0,c.jsx)(`h3`,{className:`font-display mt-1 text-2xl text-fg`,children:n.name}),r?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`p`,{className:`mt-3 text-sm text-gold`,children:n.need}),n.paragraphs.map(e=>(0,c.jsx)(`p`,{className:`mt-3 leading-relaxed`,children:e},e.slice(0,24))),(0,c.jsxs)(`p`,{className:`mt-3 text-sm text-muted`,children:[`Clue. `,n.clue]}),(0,c.jsx)(`p`,{className:`mt-2 text-sm text-fg`,children:n.question})]}):(0,c.jsx)(`p`,{className:`mt-3 text-sm text-muted`,children:`You have not met this child. The house will not introduce them early.`})]},n.id)})})]})})}var _=function(){return(0,c.jsx)(i,{children:(0,c.jsx)(h,{})})};export{_ as component};