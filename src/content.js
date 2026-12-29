// Stops of the guided tour. Text comes from content/story.js (history text only). cam = [x, z, look x, look z] in plan inches; at = where the object is; art = artwork files for the detail view
export const VERS = {
  A: { name: 'Framed', idea: 'Four rooms, each in one deep colour. Every picture has a frame, gilt for the main one on each wall and dark wood for the rest, and they all hang on one line. Text plates sit just below in a darker tone of the wall.', build: 'Painted drywall with a panelled dado, oak veneer floor and track spotlights. All of it can be made by a local workshop.' },
  L: { name: 'Layered and backlit', idea: 'Deep, dark walls with nothing framed. Pictures sit on boxes at different depths and one in each part is lit from behind. Black plates speak English, coloured plates speak Gujarati, and thin lines divide the themes.', build: 'Printed boxes and plates on spacers, LED panels behind the lit pictures, track spotlights above.' },
  B: { name: 'The hundred-foot line', idea: 'A second concept on the same plan. The rooms stay light, and one brass line runs along the left-hand walls from the entrance to the exit. The drawings rise from a single unbroken line.', build: 'Thin printed boards, paintings in lit niches, an oak bench in place of the glass case, and a frame where visitors hang a card with a wish.' },
};
export const TITLE = { A: 'A-1-The-Movement', L: 'L-2-Along-the-panel', B: 'B-3-Expansion' };
const Z = [, ['Zone 1, The Movement, 1891–1931', '#b5392b'], ['Zone 2, Early History, 1931–1971', '#5a2476'], ['Zone 3, Expansion, 1971–2010', '#1d278f'], ['Zone 4, Outreach, 2010–present', '#155a50']];
const s = (z, h, t, cam, at, art, v) => ({ z: Z[z][0], c: Z[z][1], h, t, cam, at, art, v });
export const STOPS = [
  s(1, 'The title wall', 'The doorway to the next room sits under the title. The concept note is on its left and the thanks on its right.', [20, 84, 140, 87, .13], [140, 86], ['concept', 'thanks']),
  s(1, 'The wandering monk', 'Swami Vivekananda comes to Gujarat in 1891 and visits sixteen places. The map shows where, and the portraits show who received him.', [82, 70, 82, 176], [82, 176], ['4']),
  s(1, 'A rest house becomes an Ashrama', 'Rajkot is the most central town, so Rajkot it is. The Maharaja of Morbi lends his old rest house, and the Ashrama opens in 1927.', [100, 112, 10, 112], [10, 112], ['5']),
  s(1, 'Painting 1', 'A soft spotlight on the painting, with a short description and a QR code beside it. The picture is a stand-in for now.', [90, 96, 92, 9], [92, 9]),
  s(2, 'One single panel', 'Early History sits on one long panel on the left wall: land, a home, healing, learning, worship, guidance and books.', [214, 112, 214, 20], [214, 20], ['6'], { L: { t: 'One long panel in layers. Black plates speak English, purple plates speak Gujarati, and the backlit picture leads each part.' }, B: { t: 'One long panel. Below it runs the brass line that leads visitors through all four rooms.' } }),
  s(2, 'The centre of the room', 'A glass case with the twelve Gujarati volumes of Swami Vivekananda’s works and the Ashrama’s first book, Ramnam Sankirtan. The objects shown are stand-ins.', [318, 122, 262, 90, -.2], [258, 88], null, { B: { t: 'An oak bench in the middle of the room, facing the long panel and the two paintings.' } }),
  s(2, 'Paintings 2 and 3', 'Two large paintings face the long panel, each with its own spotlight, short description and QR code.', [262, 46, 262, 165], [262, 165]),
  s(3, 'A larger temple', 'The old temple has grown too small. The first stone of a new one is laid in August 1971.', [410, 62, 497, 60], [497, 40], ['11a', '11b']),
  s(3, 'After the storm', 'After floods, an earthquake and a cyclone, whole new settlements are built.', [414, 198, 497, 202], [497, 202], ['11c']),
  s(3, 'New centres', 'The house in Limbdi and the house in Porbandar, where Swami Vivekananda had stayed, become centres of the Ramakrishna Mission.', [436, 353, 497, 331], [497, 322], ['13']),
  s(3, 'The temple model', 'A model of the temple in a glass case. The path runs clockwise around it.', [452, 222, 440, 306, -.1], [440, 306]),
  s(3, 'The temple opens', 'More than 150 monks and 3,000 devotees walk through Rajkot in procession in April 1979.', [402, 288, 417, 386], [416, 384], ['14']),
  s(3, 'When the water rose', 'In the floods of 2005, relief reaches 121 villages with 95,401 food packets and 7,462 family kits.', [450, 258, 383, 326], [383, 330], ['15']),
  s(4, 'Outreach', 'Young people, schools, relief in the pandemic, harmony of religions, a quiet room and books on wheels.', [596, 262, 536, 352], [504, 340], ['18', '19']),
  s(4, 'The touchscreen', 'An 86-inch touchscreen, left blank for now. What it shows is still to be decided.', [674, 268, 674, 184], [674, 184]),
  s(4, 'Two vertical screens', 'Two tall screens, left blank for now. What they show is still to be decided.', [664, 290, 736, 292], [736, 292]),
  s(4, 'Support the Ashrama', 'The last stop before the exit. The QR code is a sample until the Ashrama gives its own link.', [672, 350, 736, 355], [736, 355], ['fund'], { B: { t: 'The last stop before the exit. On the frame, visitors hang a card with a wish for the next hundred years. The QR code is a sample.' } }),
];
export const PICS = [['1-The-Movement', 'The Movement'], ['1-Title-wall', 'Title wall'], ['2-Along-the-panel', 'Along the panel'], ['2-Early-History', 'Early History'], ['2-Paintings', 'Paintings'], ['3-Expansion', 'Expansion'], ['3-Temple-model', 'Temple model'], ['4-Outreach', 'Outreach'], ['4-Screens', 'Screens']];

// Every version gets the next number, in the order it was made. base = folder with its light, walls and pictures
const NEW = { A: 'Four rooms, each in one deep colour. One large picture in a gilt frame leads on each wall. The others step up and down around it in smaller dark wood frames, and the text grows and shrinks with them.', L: 'Deep, dark walls with nothing framed. One large picture, lit from behind, leads on each wall, and its text stands in front of it. Smaller boxes at different depths gather around it. Black plates speak English, coloured plates speak Gujarati.', B: 'A second concept on the same plan. The rooms stay light, and one brass line runs along the left-hand walls from the entrance to the exit. The drawings rise from a single unbroken line, and the pictures above it grow where the story matters most.' };
export const SETS = [
  [1, 'A', '', 'Framed', 'The first one. Every picture framed, in calm, even sizes.'],
  [2, 'L', '', 'Layered', 'Dark walls with light panels at different depths.'],
  [3, 'B', '', 'Hundred-foot line', 'Light rooms and one brass line from entrance to exit.'],
  [4, 'A', 'iteration-2/', 'Framed, big and small', 'One large picture leads each wall. The rest step around it.'],
  [5, 'L', 'iteration-2/', 'Layered, big and small', 'Large light panels lead, with their text in front.'],
  [6, 'B', 'iteration-2/', 'Hundred-foot line, big and small', 'Pictures grow where the story matters most.'],
].map(([n, v, base, name, line]) => ({ n, v, base, name, line, idea: base ? NEW[v] : VERS[v].idea, build: VERS[v].build }));
// Names in the plan and orbit views. [number, name, name in the hundred-foot line]
export const WHAT = [[1, 'Painting 1'], [2, 'Concept note'], [3, 'Thanks'], [4, 'The wandering monk'], [5, 'The Ashrama opens'], [6, 'One single panel'], [7, 'Glass case, first books', 'Oak bench'], [8, 'Painting 2'], [9, 'Painting 3'], [10, 'Painting 4'], [11, 'Expansion'], [12, 'Painting 5'], [13, 'New centres'], [14, 'The temple opens'], [15, 'When the water rose'], [16, 'Temple model'], [17, 'Painting 6'], [18, 'Outreach'], [19, 'The road ahead'], [20, '86-inch touchscreen'], [21, 'Two vertical screens'], [22, 'Fundraising, QR code']];
