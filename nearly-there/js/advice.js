// What to show for a wait of a given length.
export const ADVICE = [
  { to: 0.4, head: 'Show nothing.', text: 'A loader that flashes up and goes away feels slower than no loader.' },
  { to: 1, head: 'Change the button, leave the page.', text: 'Dim it so people know the press was heard.', id: 'cradle', link: 'Try Five balls in the button' },
  { to: 3, head: 'One small thing that moves.', text: 'Put it where the answer will appear, so eyes are already in the right place.', id: 'pancake', link: 'Try Pancake' },
  { to: 10, head: 'Tell a short story.', text: 'Show something with a beginning and an end, and say what is happening.', id: 'kettle', link: 'Try Kettle' },
  { to: 30, head: 'Show how far along it is.', text: 'Steps people can count. Never let them go back, and never stop at 99%.', id: 'stairs', link: 'Try Up the stairs' },
  { to: 90, head: 'Say how long, then finish early.', text: 'Give a time that is a little too long. Nobody minds being early.', id: 'hourglass', link: 'Try Hourglass' },
  { to: Infinity, head: 'Let them leave.', text: 'Give them a number, and call them when it is done. This is a queue now.', id: 'ticket', link: 'Try Take a ticket' },
];
export const adviceFor = (s) => ADVICE.find((a) => s < a.to);
/** 0 to 100 on the slider becomes 0.2 seconds to 5 minutes. */
export const secondsAt = (v) => 0.2 * 1500 ** (v / 100);
export const label = (s) => { if (s < 9.95) return `${s.toFixed(1)} s`; if (s < 59.5) return `${Math.round(s)} s`; const r = Math.round(s / 10) * 10, m = Math.floor(r / 60); return `${m} min${r % 60 ? ` ${r % 60} s` : ''}`; };
