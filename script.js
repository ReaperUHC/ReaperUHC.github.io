// The Markov chain of the first screen: a token goes from project to project.
// The next state only depends on the current one, with these probabilities.
const CHAIN = {
  'web-clue': { kairos: 0.6, codenames: 0.4 },
  kairos: { 'web-clue': 0.5, chainlab: 0.5 },
  chainlab: { kairos: 0.3, 'last-breath': 0.7 },
  'last-breath': { chainlab: 0.4, codenames: 0.6 },
  codenames: { 'last-breath': 0.3, 'web-clue': 0.7 },
};
const PAUSE = 1300; // ms on a state
const MOVE = 900; // ms along an arrow

const token = document.getElementById('token');
const chain = document.querySelector('.chain svg');

function next(state) {
  let draw = Math.random();
  for (const [target, probability] of Object.entries(CHAIN[state])) {
    draw -= probability;
    if (draw < 0) return target;
  }
  return Object.keys(CHAIN[state])[0]; // rounding errors
}

// Where the token rests: above the name of the project
function rest(state) {
  const circle = chain.querySelector(`.${state} circle`);
  return { x: circle.cx.baseVal.value, y: circle.cy.baseVal.value - 28 };
}

function place({ x, y }) {
  token.setAttribute('cx', x);
  token.setAttribute('cy', y);
}

function mark(state) {
  for (const element of chain.querySelectorAll('.state')) element.classList.toggle('current', element.classList.contains(state));
}

const between = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

function travel(from, to, done) {
  const arrow = document.getElementById(`${from}-${to}`);
  const length = arrow.getTotalLength();
  const start = rest(from);
  const end = rest(to);
  let began;
  arrow.classList.add('used');
  mark(null);

  requestAnimationFrame(function frame(now) {
    began ??= now;
    const t = Math.min((now - began) / MOVE, 1);
    const eased = t * t * (3 - 2 * t);
    // Leave the disc, follow the arrow, enter the other disc
    if (eased < 0.2) place(between(start, arrow.getPointAtLength(0), eased / 0.2));
    else if (eased < 0.8) place(arrow.getPointAtLength(((eased - 0.2) / 0.6) * length));
    else place(between(arrow.getPointAtLength(length), end, (eased - 0.8) / 0.2));
    if (t < 1) return requestAnimationFrame(frame);
    arrow.classList.remove('used');
    done();
  });
}

function visit(state) {
  mark(state);
  setTimeout(() => {
    const target = next(state);
    travel(state, target, () => visit(target));
  }, PAUSE);
}

place(rest('web-clue'));
if (matchMedia('(prefers-reduced-motion: reduce)').matches) mark('web-clue');
else visit('web-clue');
