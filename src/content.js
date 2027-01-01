// Stops of the guided tour. Text comes from content/story.js (history text only). cam = [x, z, look x, look z] in plan inches; at = where the object is; art = artwork files for the detail view
export const TITLE = { A: 'A-1-The-Movement', L: 'L-2-Along-the-panel', B: 'B-3-Expansion' };
const Z = [, ['Zone 1, The Movement, 1891–1931', '#b5392b'], ['Zone 2, Early History, 1931–1971', '#5a2476'], ['Zone 3, Expansion, 1971–2010', '#1d278f'], ['Zone 4, Outreach, 2010–present', '#155a50']];
const NEW = o => ({ 3: o, 7: o }); // iterations 3 and 7 have the door walls of 1 January: changes for one iteration go by its number, for one design by its letter
const s = (z, h, t, cam, at, art, v) => ({ z: Z[z][0], c: Z[z][1], h, t, cam, at, art, v });
export const STOPS = [
  s(1, 'The title wall', 'The doorway to the next room sits under the title. The concept note is on its left and the thanks on its right.', [20, 84, 140, 87, .13], [140, 86], ['concept', 'thanks'], NEW({ t: 'The title, the years and a short note stand left of the door, at eye level. The acknowledgements are on the right.' })),
  s(1, 'The wandering monk', 'Swami Vivekananda comes to Gujarat in 1891 and visits sixteen places. The map shows where, and the portraits show who received him.', [82, 70, 82, 176], [82, 176], ['4']),
  s(1, 'A rest house becomes an Ashrama', 'Rajkot is the most central town, so Rajkot it is. The Maharaja of Morbi lends his old rest house, and the Ashrama opens in 1927.', [100, 112, 10, 112], [10, 112], ['5']),
  s(1, 'Painting 1', 'A soft spotlight on the painting, with a short description and a QR code beside it. The picture is a stand-in for now.', [90, 96, 92, 9], [92, 9]),
  s(2, 'One single panel', 'Early History sits on one long panel on the left wall: land, a home, healing, learning, worship, guidance and books.', [214, 112, 214, 20], [214, 20], ['6'], { L: { t: 'One long panel in layers. Black plates speak English, purple plates speak Gujarati, and the backlit picture leads each part.' }, B: { t: 'One long panel. Below it runs the brass line that leads visitors through all four rooms.' } }),
  s(2, 'The centre of the room', 'A glass case with the twelve Gujarati volumes of Swami Vivekananda’s works and the Ashrama’s first book, Ramnam Sankirtan. The objects shown are stand-ins.', [318, 122, 262, 90, -.2], [258, 88], null, { B: { t: 'An oak bench in the middle of the room, facing the long panel and the two paintings.' } }),
  s(2, 'Paintings 2 and 3', 'Two large paintings face the long panel, each with its own spotlight, short description and QR code.', [262, 46, 262, 165], [262, 165]),
  s(3, 'A larger temple', 'The old temple has grown too small. The first stone of a new one is laid in August 1971.', [410, 62, 497, 60], [497, 40], ['11a', '11b']),
  s(3, 'After the storm', 'After floods, an earthquake and a cyclone, whole new settlements are built.', [414, 198, 497, 202], [497, 202], ['11c'], NEW({ cam: [458, 131, 382, 131], at: [382, 131] })),
  s(3, 'New centres', 'The house in Limbdi and the house in Porbandar, where Swami Vivekananda had stayed, become centres of the Ramakrishna Mission.', [436, 353, 497, 331], [497, 322], ['13']),
  s(3, 'The temple model', 'A model of the temple in a glass case. The path runs clockwise around it.', [452, 222, 440, 306, -.1], [440, 306]),
  s(3, 'The temple opens', 'More than 150 monks and 3,000 devotees walk through Rajkot in procession in April 1979.', [402, 288, 417, 386], [416, 384], ['14']),
  s(3, 'When the water rose', 'In the floods of 2005, relief reaches 121 villages with 95,401 food packets and 7,462 family kits.', [450, 258, 383, 326], [383, 330], ['15']),
  s(4, 'Outreach', 'Young people, schools, relief in the pandemic, harmony of religions, a quiet room and books on wheels.', [596, 262, 536, 352], [504, 340], ['18', '19']),
  s(4, 'The touchscreen', 'An 86-inch touchscreen, left blank for now. What it shows is still to be decided.', [674, 268, 674, 184], [674, 184]),
  s(4, 'Two vertical screens', 'Two tall screens, left blank for now. What they show is still to be decided.', [664, 290, 736, 292], [736, 292]),
  s(4, 'Help the cause', 'The last stop before the exit: a graphic panel with a small QR code for giving. The code is a sample until the Ashrama gives its own link.', [630, 338, 736, 355], [736, 355], ['fund'], { 3: {}, B: { cam: [664, 350, 736, 355], t: 'The last stop before the exit. On the frame, visitors hang a card with a wish for the next hundred years. The QR code is a sample.' } }),
];
export const PICS = [['1-The-Movement', 'The Movement'], ['1-Title-wall', 'Title wall'], ['2-Along-the-panel', 'Along the panel'], ['2-Early-History', 'Early History'], ['2-Paintings', 'Paintings'], ['3-Expansion', 'Expansion'], ['3-Temple-model', 'Temple model'], ['4-Outreach', 'Outreach'], ['4-Screens', 'Screens']];

// Every iteration gets the next number, in the order it was made. base = folder with its light, walls and pictures. The write-up shows only while it loads
export const START = 7; // the iteration that opens with the plain link
export const SETS = [
  ['A', '', 'The first one. Four rooms in four deep colours, with every picture in a frame.'],
  ['L', '', 'Dark walls with glowing panels at different depths.'],
  ['B', 'iteration-3/', 'Light rooms with a panelled lower wall. Its brass edge runs as one line from the entrance to the exit, and nothing is framed.', { floor: ['#a64b26', '#69296d', '#24395f', '#7d6a45'], ink: ['#fff6e4', '#fff6e4', '#fff6e4', '#fff6e4'], ui: ['#a64b26', '#69296d', '#24395f', '#7d6a45'], cover: 'B-3-Expansion' }],
  ['A', 'iteration-2/', 'The framed rooms again. Now one large picture leads each wall and the rest step around it.'],
  ['L', 'iteration-2/', 'The glowing panels again. Now one large panel leads each wall, with its text in front.'],
  ['B', 'iteration-2/', 'The light rooms again. Now the pictures grow where the story matters most.'],
  ['A', 'iteration-7/', 'The framed rooms in four colours with a meaning: ochre for the wandering monk, lotus purple for devotion, indigo for the years of growth, khaki for service. Thin brown frames, and the paintings hang without any.', { floor: ['#a64b26', '#69296d', '#24395f', '#a08a62'], ink: ['#fff6e4', '#fff6e4', '#fff6e4', '#2a1f0e'], ui: ['#a64b26', '#69296d', '#24395f', '#7d6a45'], cover: 'A-1-Title-wall' }],
  ['A', 'iteration-8/', 'The same rooms, faded like old limewash, so every room is light. The frames are natural wood.', { floor: ['#edcdbf', '#cabcd6', '#aebacd', '#ddd1b5'], ink: ['#7a2216', '#431a5a', '#1b2c4d', '#4a381a'], ui: ['#b5392b', '#5a2476', '#24395f', '#7d6a45'], cover: 'A-1-Title-wall', day: 1 }],
].map(([v, base, text, tone], i) => ({ n: i + 1, v, base, text, tone })); // tone: colours of the four rooms where they differ from iterations 1 to 6: floor and lettering in orbit and plan, buttons, daylight behind the doors
// What moved on 1 January (iterations 3 and 7): the gallery names beside the doors and the wall of the settlements. Looked up before the plan's own items. [zone, side, from, to, artwork]
export const MOVED = { on: [3, 7], at: [[1, 'S', 97, 132, 'g1'], [2, 'E', 21, 61, 'g2'], [3, 'E', 183, 223, 'g3'], [4, 'S', 701, 736, 'g4'], [3, 'W', 111, 152, '11c']], names: { g1: ['The Movement', '1'], g2: ['Early History', '2'], g3: ['Expansion', '3'], g4: ['Outreach', '4'] } };
// Names in the plan and orbit views: plain and few, neighbours grouped. m = what is different in iterations 3 and 7. [item, name, name in the hundred-foot line, where the name goes in plan]
export const WHAT = [[1, 'Painting 1'], [2, 'Title wall', null, { at: [140.5, 86], plan: [0, -1], far: 78, m: { at: [140.5, 42], far: 34 } }], [4, 'The wandering monk'], [5, 'The Ashrama opens'], [6, 'One single panel'], [7, 'Glass case', 'Oak bench', { plan: [0, -1], far: 4, light: 1 }], [8, 'Painting 2'], [9, 'Painting 3'], [10, 'Painting 4'], [11, 'The first stone', null, { m: { at: [496.7, 35] } }], [12, 'Painting 5'], [13, 'New centres', null, { plan: [-1, .62], far: 2 }], [14, 'The temple opens'], [15, 'When the water rose'], [16, 'Temple model', null, { plan: [0, -1], far: 13, light: 1 }], [17, 'Painting 6'], [18, 'The Ashrama today', null, { plan: [1, 0], light: 1 }], [19, 'The road ahead'], [20, 'Touchscreen'], [21, 'Vertical screens'], [22, 'Help the cause']];
