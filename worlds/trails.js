// Tours that go from world to world and play the film of each. #trail-body starts one, #trail-body-3 starts it at the third world.
// min: minutes, from the films of the worlds (films.js) (test-trails.cjs checks it). pic: the world whose picture stands for the tour.
const TRAILS = [
  { id: 'grand', title: 'The grand tour', line: 'Ten worlds, from the inside of a sponge to the place where stars begin.', min: 7, pic: 'menger-sponge', w: ['menger-sponge', 'coral', 'cave', 'vessels', 'romanesco', 'murmuration', 'lightning', 'mandelbox', 'baubles', 'nebula'] },
  { id: 'body', title: 'Inside your body', line: 'Breathe in, then follow the blood to nerves, bone and brain.', min: 4, pic: 'neurons', w: ['lung', 'vessels', 'neurons', 'bone', 'gut', 'brain'] },
  { id: 'stars', title: 'From the sea to the stars', line: 'Start between corals and end among the galaxies.', min: 4, pic: 'nebula', w: ['coral', 'fractal-island', 'cloud', 'lightning', 'nebula', 'cosmic-web'] },
  { id: 'buildings', title: 'Impossible buildings', line: 'Towers, halls and a house that needs a fourth dimension.', min: 4, pic: 'mandelbox', w: ['temple', 'gaudi', 'hypersponge', 'tetrabrot', 'mandelbox', 'mirror-room'] },
  { id: 'garden', title: 'As small as an ant', line: 'Go under the soil, below a fern and up into the trees.', min: 4, pic: 'fern', w: ['roots', 'mycelium', 'fern', 'sunflower', 'trees', 'canopy'] },
  { id: 'myths', title: 'Looks fractal. Is it?', line: 'Five famous shapes that are not fractals, and one that partly is.', min: 4, pic: 'nautilus', w: ['nautilus', 'sunflower', 'snowflake', 'basalt', 'mirror-room', 'cauliflower'] }
];
if (typeof module !== 'undefined') module.exports = TRAILS;
