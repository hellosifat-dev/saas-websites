// Twenty-four loading animations. Each is one element and a few spans, drawn inside a box of 1em by 1em.
// --c is the main colour, --d the second one, --t how long one round takes. Change font-size to change the size.
const s = (n) => Array.from({ length: n }, (_, i) => `<i style="--i:${i}"></i>`).join('');
export const LOADERS = [
  { id: 'kettle', name: 'Kettle', t: 1.6, use: 'Something is warming up and you know it will finish.', html: '<b></b><i></i><i style="--i:1"></i><i style="--i:2"></i>', css: `
.kettle b { position: absolute; left: .18em; right: .26em; bottom: .1em; height: .46em; background: var(--c); border-radius: .2em .2em .08em .08em; animation: kettle-rattle calc(var(--t) / 8) infinite alternate; }
.kettle b::before { content: ''; position: absolute; left: .18em; top: -.09em; width: .2em; height: .07em; background: var(--d); border-radius: .04em; animation: kettle-lid var(--t) infinite; }
.kettle b::after { content: ''; position: absolute; left: 96%; top: .1em; width: .17em; height: .08em; background: var(--c); transform: rotate(-38deg); transform-origin: 0 50%; }
.kettle i { position: absolute; left: calc(.72em + var(--i, 0) * .07em); top: .3em; width: .07em; height: .07em; border-radius: 50%; background: var(--d); opacity: 0; animation: kettle-steam var(--t) calc(var(--i, 0) * var(--t) / 3) infinite; }
@keyframes kettle-rattle { to { transform: rotate(1.6deg); } }
@keyframes kettle-lid { 0%, 60%, 100% { transform: none; } 70%, 90% { transform: translateY(-.05em) rotate(-9deg); } 80% { transform: translateY(-.02em) rotate(7deg); } }
@keyframes kettle-steam { 20% { opacity: 1; } 100% { opacity: 0; transform: translate(.1em, -.34em) scale(2); } }` },
  { id: 'queue', name: 'The queue', t: 2, use: 'Jobs are done one after another.', html: s(5), css: `
.queue i { position: absolute; bottom: .3em; left: calc(var(--i) * .2em); width: .16em; height: .28em; border-radius: .08em; background: var(--c); animation: queue-step var(--t) infinite; }
.queue i::before { content: ''; position: absolute; left: .02em; top: -.15em; width: .12em; height: .12em; border-radius: 50%; background: inherit; }
.queue i:first-child { background: var(--d); animation-name: queue-go; }
.queue i:last-child { animation-name: queue-join; }
@keyframes queue-step { 0%, 45% { transform: none; } 55% { transform: translate(-.1em, -.05em); } 65%, 100% { transform: translateX(-.2em); } }
@keyframes queue-go { 0%, 12% { transform: none; opacity: 1; } 40%, 100% { transform: translateX(-.3em); opacity: 0; } }
@keyframes queue-join { 0%, 45% { transform: translateX(.3em); opacity: 0; } 75%, 100% { transform: translateX(-.2em); opacity: 1; } }` },
  { id: 'teabag', name: 'Tea bag', t: 2.4, use: 'It gets better the longer it takes.', html: '<b></b><i></i>', css: `
.teabag { overflow: hidden; }
.teabag b { position: absolute; left: .12em; right: .24em; bottom: .12em; height: .42em; border-radius: .04em .04em .2em .2em; background: linear-gradient(var(--d) 0 0) 0 100% / 100% 82% no-repeat; box-shadow: inset 0 0 0 .05em var(--c); z-index: 1; animation: teabag-brew calc(var(--t) * 3) infinite; }
.teabag b::after { content: ''; position: absolute; left: 98%; top: .08em; width: .13em; height: .18em; border: .05em solid var(--c); border-left: 0; border-radius: 0 .12em .12em 0; }
.teabag i { position: absolute; left: .36em; top: -.3em; width: .03em; height: .62em; background: var(--c); animation: teabag-dunk var(--t) ease-in-out infinite; }
.teabag i::after { content: ''; position: absolute; left: -.08em; top: 100%; width: .19em; height: .2em; background: var(--c); clip-path: polygon(30% 0, 70% 0, 100% 25%, 100% 100%, 0 100%, 0 25%); }
@keyframes teabag-dunk { 50% { transform: translateY(.22em); } }
@keyframes teabag-brew { 0%, 100% { background-size: 100% 20%; } 80% { background-size: 100% 82%; } }` },
  { id: 'lift', name: 'Lift', t: 3, use: 'There are stages, and people like to know which.', html: s(4) + '<b></b>', css: `
.lift { border: .05em solid var(--c); border-radius: .06em; width: .6em !important; margin: 0 .2em; }
.lift i { position: absolute; left: 0; right: 0; bottom: calc(var(--i) * 25%); height: .03em; background: var(--c); opacity: .35; }
.lift b { position: absolute; left: .07em; right: .07em; bottom: .04em; height: .165em; background: linear-gradient(90deg, var(--d) 47%, transparent 47% 53%, var(--d) 53%); animation: lift-up var(--t) infinite; }
@keyframes lift-up { 0%, 12% { transform: none; } 22%, 34% { transform: translateY(-.225em); } 44%, 56% { transform: translateY(-.45em); } 66%, 80% { transform: translateY(-.67em); } 100% { transform: none; } }` },
  { id: 'cradle', name: 'Five balls', t: 1.2, use: 'Short waits with a steady beat.', html: s(5), css: `
.cradle { border-top: .05em solid var(--c); margin-top: .12em; height: .88em !important; }
.cradle i { position: absolute; top: 0; left: calc(.12em + var(--i) * .16em); width: .02em; height: .56em; background: var(--c); transform-origin: 50% 0; }
.cradle i::after { content: ''; position: absolute; left: -.07em; top: 100%; width: .16em; height: .16em; border-radius: 50%; background: var(--c); }
.cradle i:first-child, .cradle i:last-child { animation: cradle-l var(--t) infinite; } .cradle i:last-child { animation-name: cradle-r; }
.cradle i:first-child::after, .cradle i:last-child::after { background: var(--d); }
@keyframes cradle-l { 0%, 50%, 100% { transform: none; animation-timing-function: cubic-bezier(0, .5, .5, 1); } 25% { transform: rotate(38deg); animation-timing-function: cubic-bezier(.5, 0, 1, .5); } }
@keyframes cradle-r { 0%, 50%, 100% { transform: none; } 50% { animation-timing-function: cubic-bezier(0, .5, .5, 1); } 75% { transform: rotate(-38deg); animation-timing-function: cubic-bezier(.5, 0, 1, .5); } }` },
  { id: 'door', name: 'Revolving door', t: 3, use: 'Signing in, signing out.', html: `<b>${s(4)}</b>`, css: `
.door { perspective: 2.4em; border-block: .06em solid var(--c); border-radius: .1em; }
.door b { position: absolute; inset: .03em 0; transform-style: preserve-3d; animation: door-turn var(--t) linear infinite; }
.door i { position: absolute; left: 50%; top: 0; bottom: 0; width: 46%; background: var(--c); transform-origin: 0 50%; transform: rotateY(calc(var(--i) * 90deg)); opacity: .9; }
.door i:nth-child(even) { background: var(--d); }
@keyframes door-turn { to { transform: rotateY(360deg); } }` },
  { id: 'washing', name: 'Spin cycle', t: 2, use: 'Files being sorted, cleaned or mixed.', html: '<b><i></i></b>', css: `
.washing { background: var(--c); border-radius: .1em; }
.washing::before { content: ''; position: absolute; left: .1em; top: .07em; width: .08em; height: .08em; border-radius: 50%; background: var(--d); box-shadow: .14em 0 var(--d); }
.washing b { position: absolute; left: .17em; top: .23em; width: .66em; height: .66em; border-radius: 50%; background: #fff; overflow: hidden; }
.washing b::after { content: ''; position: absolute; left: -20%; top: 52%; width: 140%; height: 140%; border-radius: 42%; background: var(--d); opacity: .55; animation: washing-spin calc(var(--t) * 1.6) linear infinite; }
.washing i { position: absolute; inset: .06em; border-radius: 50%; background: radial-gradient(circle at 24% 60%, var(--c) .1em, transparent .105em), radial-gradient(circle at 46% 82%, var(--d) .12em, transparent .125em), radial-gradient(circle at 72% 70%, var(--c) .07em, transparent .075em); animation: washing-spin var(--t) cubic-bezier(.4, .1, .6, .9) infinite; }
@keyframes washing-spin { to { transform: rotate(360deg); } }` },
  { id: 'domino', name: 'Dominoes', t: 2.4, use: 'One thing sets off the next.', html: s(6), css: `
.domino i { position: absolute; bottom: .2em; left: calc(.02em + var(--i) * .155em); width: .07em; height: .5em; border-radius: .02em; background: var(--c); transform-origin: 100% 100%; animation: domino-fall var(--t) calc(var(--i) * var(--t) / 22) infinite; }
.domino i:last-child { background: var(--d); }
.domino::after { content: ''; position: absolute; left: 0; right: 0; bottom: .14em; height: .04em; background: var(--c); }
@keyframes domino-fall { 0%, 8% { transform: none; } 22%, 55% { transform: rotate(62deg); } 72%, 100% { transform: none; } }` },
  { id: 'snail', name: 'Inchworm', t: 1.8, use: 'Slow, but moving. Good on poor connections.', html: '<b></b>', css: `
.snail { overflow: hidden; }
.snail::after { content: ''; position: absolute; left: 0; right: 0; bottom: .22em; height: .04em; background: var(--c); }
.snail b { position: absolute; left: -.5em; bottom: .26em; width: .42em; height: .12em; border: .11em solid var(--d); border-bottom: 0; border-radius: .1em .1em 0 0; animation: snail-arch var(--t) infinite, snail-go calc(var(--t) * 4) steps(4) infinite; }
@keyframes snail-arch { 0%, 100% { width: .5em; height: .11em; border-radius: .06em; } 50% { width: .26em; height: .34em; border-radius: .2em .2em 0 0; margin-left: .22em; } }
@keyframes snail-go { to { translate: 1.6em 0; } }` },
  { id: 'zip', name: 'Zip', t: 2.2, use: 'Packing, sending, closing a deal.', html: s(7) + '<b></b>', css: `
.zip { --n: 7; }
.zip i { position: absolute; left: .34em; right: .34em; top: calc(.04em + var(--i) * .135em); height: .07em; }
.zip i::before, .zip i::after { content: ''; position: absolute; top: 0; width: .18em; height: 100%; background: var(--c); border-radius: .02em; animation: zip-l var(--t) infinite; animation-delay: calc(var(--i) * var(--t) / -20); }
.zip i::before { left: 0; } .zip i::after { right: 0; top: .06em; animation-name: zip-r; }
.zip b { position: absolute; left: .39em; top: 0; width: .22em; height: .16em; border-radius: .04em .04em .1em .1em; background: var(--d); animation: zip-pull var(--t) infinite; }
@keyframes zip-l { 0%, 100% { transform: translateX(-.14em); } 45%, 65% { transform: none; } }
@keyframes zip-r { 0%, 100% { transform: translateX(.14em); } 45%, 65% { transform: none; } }
@keyframes zip-pull { 0%, 100% { transform: translateY(.84em); } 45%, 65% { transform: none; } }` },
  { id: 'metronome', name: 'Metronome', t: 1.6, use: 'Audio, or anything with a rhythm.', html: '<b></b><i></i>', css: `
.metronome b { position: absolute; inset: .14em .16em .06em; background: var(--c); clip-path: polygon(34% 0, 66% 0, 100% 100%, 0 100%); }
.metronome i { position: absolute; left: .48em; bottom: .16em; width: .04em; height: .74em; background: var(--d); transform-origin: 50% 100%; animation: metronome-tick var(--t) cubic-bezier(.45, 0, .55, 1) infinite alternate; }
.metronome i::after { content: ''; position: absolute; left: -.06em; top: .14em; width: .16em; height: .12em; background: var(--d); clip-path: polygon(0 0, 100% 0, 80% 100%, 20% 100%); }
@keyframes metronome-tick { from { transform: rotate(-32deg); } to { transform: rotate(32deg); } }` },
  { id: 'blinds', name: 'Blinds', t: 2.6, use: 'A picture or a page about to show.', html: s(5), css: `
.blinds { display: grid; gap: .03em; perspective: 3em; }
.blinds i { background: linear-gradient(90deg, var(--c), var(--c)); animation: blinds-turn var(--t) calc(var(--i) * var(--t) / 16) infinite; }
.blinds { background: radial-gradient(circle at 50% 50%, var(--d) .24em, transparent .25em); }
@keyframes blinds-turn { 0%, 12%, 100% { transform: none; } 42%, 70% { transform: rotateX(84deg); } }` },
  { id: 'pancake', name: 'Pancake', t: 1.5, use: 'Nearly ready. A light touch for short waits.', html: '<i></i><b></b>', css: `
.pancake b { position: absolute; left: .04em; bottom: .2em; width: .6em; height: .1em; background: var(--c); border-radius: 0 0 .1em .1em; transform-origin: 160% 50%; animation: pancake-pan var(--t) infinite; }
.pancake b::after { content: ''; position: absolute; left: 100%; top: .01em; width: .34em; height: .05em; background: var(--c); border-radius: .03em; }
.pancake i { position: absolute; left: .12em; bottom: .3em; width: .44em; height: .07em; border-radius: .04em; background: var(--d); animation: pancake-flip var(--t) infinite; }
@keyframes pancake-pan { 0%, 100% { transform: none; } 12% { transform: rotate(-5deg); } 24% { transform: rotate(7deg); } 40% { transform: none; } 86% { transform: rotate(-2deg); } }
@keyframes pancake-flip { 0%, 18% { transform: none; animation-timing-function: cubic-bezier(.1, .6, .5, 1); } 50% { transform: translateY(-.46em) rotate(190deg); animation-timing-function: cubic-bezier(.5, 0, .9, .4); } 84%, 100% { transform: rotate(360deg); } }` },
  { id: 'tide', name: 'Tide', t: 3, use: 'Filling up. Works well as a background.', html: '<b></b>', css: `
.tide { border-radius: 50%; overflow: hidden; box-shadow: inset 0 0 0 .06em var(--c); }
.tide b, .tide::after { content: ''; position: absolute; left: -50%; width: 200%; height: 200%; top: 46%; border-radius: 40%; background: var(--c); animation: tide-roll var(--t) linear infinite; }
.tide::after { background: var(--d); border-radius: 43%; top: 54%; animation-duration: calc(var(--t) * 1.45); animation-direction: reverse; }
@keyframes tide-roll { to { transform: rotate(360deg); } }` },
  { id: 'ticket', name: 'Take a ticket', t: 2, use: 'Orders and bookings.', html: '<i></i><b></b>', css: `
.ticket b { position: absolute; left: .06em; right: .06em; top: .08em; height: .34em; border-radius: .07em; background: var(--c); }
.ticket b::after { content: ''; position: absolute; left: .13em; right: .13em; bottom: .07em; height: .05em; background: var(--d); border-radius: .03em; }
.ticket { overflow: hidden; }
.ticket i { position: absolute; left: .22em; right: .22em; top: .34em; height: .5em; background: linear-gradient(var(--c) 0 0) 50% 34% / 56% .05em no-repeat, linear-gradient(var(--c) 0 0) 50% 56% / 56% .05em no-repeat, var(--d); animation: ticket-out var(--t) infinite; }
@keyframes ticket-out { 0% { transform: translateY(-100%); } 18% { transform: translateY(-72%); } 24% { transform: translateY(-72%); } 42% { transform: translateY(-38%); } 48% { transform: translateY(-38%); } 66%, 78% { transform: none; } 100% { transform: translateY(1em) rotate(9deg); } }` },
  { id: 'knit', name: 'Knitting', t: 3, use: 'Built piece by piece. Good for long jobs.', html: s(16), css: `
.knit { display: grid; grid-template-columns: repeat(4, 1fr); gap: .03em; padding: .04em; }
.knit i { position: relative; animation: knit-in var(--t) calc(var(--i) * var(--t) / 34) infinite; opacity: 0; }
.knit i::before, .knit i::after { content: ''; position: absolute; inset: 0 48% 0 10%; background: var(--c); border-radius: 50%; transform: rotate(-28deg); }
.knit i::after { inset: 0 10% 0 48%; transform: rotate(28deg); } .knit i:nth-child(3n)::before, .knit i:nth-child(3n)::after { background: var(--d); }
@keyframes knit-in { 0% { opacity: 0; transform: translateY(-.06em); } 6%, 76% { opacity: 1; transform: none; } 86%, 100% { opacity: 0; } }` },
  { id: 'lights', name: 'Traffic lights', t: 3, use: 'Connecting, checking, ready.', html: s(3), css: `
.lights { width: .42em !important; margin: 0 .29em; background: var(--c); border-radius: .14em; }
.lights i { position: absolute; left: .09em; top: calc(.08em + var(--i) * .3em); width: .24em; height: .24em; border-radius: 50%; background: var(--d); opacity: .22; animation: lights-on var(--t) calc(var(--i) * var(--t) / 3) infinite; }
@keyframes lights-on { 0%, 30% { opacity: 1; transform: scale(1.06); } 34%, 100% { opacity: .22; transform: none; } }` },
  { id: 'yoyo', name: 'Yo-yo', t: 1.4, use: 'Fetching something and bringing it back.', html: '<i></i>', css: `
.yoyo::before { content: ''; position: absolute; left: .36em; top: 0; width: .28em; height: .07em; border-radius: .04em; background: var(--c); }
.yoyo i { position: absolute; left: .49em; top: .05em; width: .025em; height: .62em; background: var(--c); transform-origin: 50% 0; animation: yoyo-string var(--t) cubic-bezier(.4, 0, .6, 1) infinite alternate; }
.yoyo::after { content: ''; position: absolute; left: .34em; top: .07em; width: .32em; height: .32em; border-radius: 50%; background: conic-gradient(var(--d) 25%, var(--c) 0 50%, var(--d) 0 75%, var(--c) 0); animation: yoyo-drop var(--t) cubic-bezier(.4, 0, .6, 1) infinite alternate; }
@keyframes yoyo-string { from { transform: scaleY(.12); } }
@keyframes yoyo-drop { to { transform: translateY(.58em) rotate(540deg); } }` },
  { id: 'flap', name: 'Departure board', t: 2, use: 'Text or numbers on their way.', html: '<b></b><b style="--i:1"></b>', css: `
.flap { display: flex; gap: .05em; align-items: center; perspective: 2em; }
.flap b { position: relative; flex: 1; height: .68em; border-radius: .06em; background: linear-gradient(var(--c) 49%, transparent 49% 51%, var(--c) 51%); }
.flap b::before { content: ''; position: absolute; left: 24%; right: 24%; top: 20%; bottom: 20%; background: var(--d); border-radius: .03em; clip-path: polygon(0 0, 100% 0, 100% 49%, 0 49%, 0 51%, 100% 51%, 100% 100%, 0 100%); }
.flap b::after { content: ''; position: absolute; inset: 0 0 51% 0; border-radius: .06em .06em 0 0; background: var(--c); border-bottom: .03em solid var(--d); transform-origin: 50% 100%; animation: flap-turn calc(var(--t) / 2) calc(var(--i, 0) * var(--t) / 8) cubic-bezier(.5, 0, .8, .5) infinite; }
@keyframes flap-turn { 0%, 30% { transform: none; } 70%, 100% { transform: rotateX(-180deg); } }` },
  { id: 'fishing', name: 'Gone fishing', t: 3, use: 'You cannot say how long it will take.', html: '<b></b><i></i>', css: `
.fishing { overflow: hidden; border-radius: .08em; }
.fishing::after { content: ''; position: absolute; left: -10%; right: -10%; bottom: 0; height: .34em; background: radial-gradient(circle at 50% 0, transparent .07em, var(--c) .075em) 0 0 / .2em 100%; animation: fishing-sea var(--t) linear infinite; }
.fishing b { position: absolute; left: .49em; top: -.1em; width: .02em; height: .66em; background: var(--c); }
.fishing i { position: absolute; left: .4em; top: .46em; width: .2em; height: .24em; border-radius: 50%; background: linear-gradient(var(--d) 50%, #fff 50%); box-shadow: 0 0 0 .025em var(--c); animation: fishing-bob var(--t) infinite; }
@keyframes fishing-sea { to { transform: translateX(.2em); } }
@keyframes fishing-bob { 0%, 100% { transform: rotate(6deg); } 25% { transform: translateY(.04em) rotate(-6deg); } 50% { transform: rotate(5deg); } 60% { transform: translateY(.2em); } 66% { transform: translateY(.05em); } 72% { transform: translateY(.24em); } 82% { transform: translateY(-.04em); } }` },
  { id: 'stairs', name: 'Up the stairs', t: 2, use: 'Progress in steps you can count.', html: s(5) + '<b></b>', css: `
.stairs i { position: absolute; bottom: 0; left: calc(var(--i) * .2em); width: .2em; height: calc(.1em + var(--i) * .13em); background: var(--c); }
.stairs b { position: absolute; left: .02em; bottom: .1em; width: .16em; height: .16em; border-radius: 50%; background: var(--d); animation: stairs-x var(--t) linear infinite, stairs-y var(--t) infinite; }
@keyframes stairs-x { 0%, 4% { translate: 0; } 22% { translate: .2em 0; } 42% { translate: .4em 0; } 62% { translate: .6em 0; } 82%, 92% { translate: .8em 0; } 100% { translate: 1.1em 0; } }
@keyframes stairs-y { 0%, 4% { transform: none; } 13% { transform: translateY(-.26em); } 22% { transform: translateY(-.13em); } 32% { transform: translateY(-.39em); } 42% { transform: translateY(-.26em); } 52% { transform: translateY(-.52em); } 62% { transform: translateY(-.39em); } 72% { transform: translateY(-.65em); } 82%, 92% { transform: translateY(-.52em); } 100% { transform: translateY(.2em); } }` },
  { id: 'roundabout', name: 'Roundabout', t: 2.4, use: 'Several things at once, at their own speed.', html: s(3), css: `
.roundabout { border-radius: 50%; box-shadow: inset 0 0 0 .22em var(--c); }
.roundabout::before { content: ''; position: absolute; inset: .36em; border-radius: 50%; background: var(--c); }
.roundabout i { position: absolute; inset: 0; animation: roundabout-drive calc(var(--t) * (1 + var(--i) * .5)) linear infinite; }
.roundabout i::after { content: ''; position: absolute; left: calc(50% - .09em); top: .055em; width: .18em; height: .11em; border-radius: .04em; background: var(--d); }
@keyframes roundabout-drive { to { transform: rotate(360deg); } }` },
  { id: 'pencil', name: 'Pencil', t: 2.6, use: 'Saving a draft, writing a file.', html: '<b></b><i></i>', css: `
.pencil b { position: absolute; left: .04em; bottom: .14em; width: .84em; height: .06em; background: var(--c); border-radius: .03em; transform-origin: 0 50%; animation: pencil-line var(--t) infinite; }
.pencil i { position: absolute; left: .02em; bottom: .17em; width: .12em; height: .66em; background: linear-gradient(var(--d) 14%, var(--c) 14% 18%, var(--d) 18%); clip-path: polygon(0 0, 100% 0, 100% 78%, 50% 100%, 0 78%); transform-origin: 50% 100%; animation: pencil-write var(--t) infinite; }
@keyframes pencil-line { 0% { transform: scaleX(0); } 62%, 78% { transform: none; } 100% { transform: scaleX(0); } }
@keyframes pencil-write { 0% { transform: rotate(24deg); } 15% { transform: translateX(.19em) rotate(14deg); } 31% { transform: translateX(.4em) rotate(26deg); } 47% { transform: translateX(.6em) rotate(14deg); } 62%, 72% { transform: translateX(.8em) rotate(24deg); } 78% { transform: translateX(.8em) rotate(204deg) translateY(.6em); } 100% { transform: translateX(0) rotate(204deg) translateY(.6em); } }` },
  { id: 'hourglass', name: 'Hourglass', t: 4, use: 'The oldest one there is.', html: '<b></b>', css: `
.hourglass { animation: hourglass-turn var(--t) infinite; }
.hourglass::before, .hourglass::after { content: ''; position: absolute; left: .14em; right: .14em; height: .07em; border-radius: .03em; background: var(--c); top: 0; } .hourglass::after { top: auto; bottom: 0; }
.hourglass b { position: absolute; left: .2em; right: .2em; top: .07em; bottom: .07em; clip-path: polygon(0 0, 100% 0, 100% 16%, 55% 50%, 100% 84%, 100% 100%, 0 100%, 0 84%, 45% 50%, 0 16%); background: color-mix(in srgb, var(--c) 24%, transparent); }
.hourglass b::before, .hourglass b::after { content: ''; position: absolute; left: 0; right: 0; height: 43%; background: var(--d); } .hourglass b::before { bottom: 50%; transform-origin: 50% 100%; animation: hourglass-out var(--t) linear infinite; } .hourglass b::after { bottom: 0; transform-origin: 50% 100%; animation: hourglass-in var(--t) linear infinite; }
@keyframes hourglass-turn { 0%, 84% { transform: none; } 100% { transform: rotate(180deg); } }
@keyframes hourglass-out { 0% { transform: none; } 80%, 100% { transform: scaleY(0); } }
@keyframes hourglass-in { 0% { transform: scaleY(0); } 80%, 100% { transform: none; } }` },
];
export const BASE = (n) => `.${n} {
  position: relative;
  display: inline-block;
  width: 1em;
  height: 1em;
  box-sizing: border-box;
}
.${n} * {
  box-sizing: border-box;
}`;
/** Neat, readable CSS for the copy button. */
const pretty = (css) => { let d = 0, out = ''; for (const part of css.trim().replace(/\s+/g, ' ').split(/(?<=[{};])/)) { const t = part.trim(); if (!t) continue; if (t.startsWith('}')) { d--; } out += '  '.repeat(Math.max(0, d)) + t + '\n'; if (t.endsWith('{')) d++; } return out.trim(); };
export const code = (l, v) => ({ html: `<span class="${l.id}" role="status" aria-label="Loading">${l.html}</span>`, css: `/* ${l.name}, by Nearly There. MIT licence. */
.${l.id} {
  --c: ${v.c};
  --d: ${v.d};
  --t: ${v.t}s;
  font-size: ${v.s}px;
}
${BASE(l.id)}
${pretty(l.css)}
@media (prefers-reduced-motion: reduce) {
  .${l.id}, .${l.id} *, .${l.id}::before, .${l.id}::after, .${l.id} *::before, .${l.id} *::after {
    animation-duration: calc(var(--t) * 4) !important;
  }
}` });
export const tag = (l, t = l.t, extra = '') => `<span class="ld ${l.id}" style="--t:${t}s${extra}" aria-hidden="true">${l.html}</span>`;
