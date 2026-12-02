// Vowel Heist — word list. Each entry: [WORD, CATEGORY].
// Words are 5+ letters; the consonant skeleton (vowels removed) plus the category
// should pin the word down. A build-time check (scripts/check-words.mjs) rejects
// any two words sharing a skeleton.
export const WORDS = [
  // Animals
  ['ELEPHANT', 'Animal'], ['GIRAFFE', 'Animal'], ['PENGUIN', 'Animal'],
  ['DOLPHIN', 'Animal'], ['CROCODILE', 'Animal'], ['BUTTERFLY', 'Animal'],
  ['OCTOPUS', 'Animal'], ['LEOPARD', 'Animal'], ['BUFFALO', 'Animal'],
  ['RACCOON', 'Animal'], ['HAMSTER', 'Animal'], ['JAGUAR', 'Animal'],
  ['PELICAN', 'Animal'], ['SPARROW', 'Animal'], ['TURTLE', 'Animal'],
  ['OSTRICH', 'Animal'], ['COYOTE', 'Animal'], ['BADGER', 'Animal'],
  ['FALCON', 'Animal'], ['PANTHER', 'Animal'], ['BEAVER', 'Animal'],
  ['GORILLA', 'Animal'], ['HYENA', 'Animal'], ['IGUANA', 'Animal'],
  ['KOALA', 'Animal'], ['MONKEY', 'Animal'], ['PYTHON', 'Animal'],
  ['RABBIT', 'Animal'], ['SALMON', 'Animal'], ['PANDA', 'Animal'],
  // Food
  ['CHOCOLATE', 'Food'], ['SPAGHETTI', 'Food'], ['PINEAPPLE', 'Food'],
  ['SANDWICH', 'Food'], ['BROCCOLI', 'Food'], ['AVOCADO', 'Food'],
  ['PANCAKE', 'Food'], ['POPCORN', 'Food'], ['CUCUMBER', 'Food'],
  ['BLUEBERRY', 'Food'], ['STRAWBERRY', 'Food'], ['CINNAMON', 'Food'],
  ['HAMBURGER', 'Food'], ['LASAGNA', 'Food'], ['MUSHROOM', 'Food'],
  ['CROISSANT', 'Food'], ['GUACAMOLE', 'Food'], ['CUPCAKE', 'Food'],
  ['WAFFLE', 'Food'], ['PRETZEL', 'Food'], ['PICKLE', 'Food'],
  ['CARROT', 'Food'], ['POTATO', 'Food'], ['TOMATO', 'Food'],
  ['BANANA', 'Food'], ['ORANGE', 'Food'], ['BISCUIT', 'Food'],
  ['NOODLE', 'Food'], ['PIZZA', 'Food'], ['PASTA', 'Food'],
  ['SALAD', 'Food'], ['STEAK', 'Food'], ['BACON', 'Food'],
  ['COFFEE', 'Food'], ['HONEY', 'Food'], ['BUTTER', 'Food'],
  // Science
  ['COMPUTER', 'Science'], ['MAGNET', 'Science'], ['VOLCANO', 'Science'],
  ['GRAVITY', 'Science'], ['OXYGEN', 'Science'], ['PLANET', 'Science'],
  ['ROCKET', 'Science'], ['MOLECULE', 'Science'], ['NEUTRON', 'Science'],
  ['ELECTRON', 'Science'], ['TELESCOPE', 'Science'], ['MICROSCOPE', 'Science'],
  ['SATELLITE', 'Science'], ['UNIVERSE', 'Science'], ['CHEMISTRY', 'Science'],
  ['BIOLOGY', 'Science'], ['PHYSICS', 'Science'], ['GEOLOGY', 'Science'],
  ['ASTRONAUT', 'Science'], ['LABORATORY', 'Science'], ['ENERGY', 'Science'],
  ['MATTER', 'Science'], ['PLASMA', 'Science'], ['PHOTON', 'Science'],
  ['PROTON', 'Science'], ['GALAXY', 'Science'], ['NEBULA', 'Science'],
  ['COSMOS', 'Science'], ['BATTERY', 'Science'], ['CIRCUIT', 'Science'],
  // Places
  ['MOUNTAIN', 'Place'], ['DESERT', 'Place'], ['ISLAND', 'Place'],
  ['CASTLE', 'Place'], ['BRIDGE', 'Place'], ['VILLAGE', 'Place'],
  ['HARBOR', 'Place'], ['FOREST', 'Place'], ['JUNGLE', 'Place'],
  ['PYRAMID', 'Place'], ['STADIUM', 'Place'], ['MUSEUM', 'Place'],
  ['LIBRARY', 'Place'], ['THEATER', 'Place'], ['AIRPORT', 'Place'],
  ['HOSPITAL', 'Place'], ['SCHOOL', 'Place'], ['MARKET', 'Place'],
  ['GARDEN', 'Place'], ['BEACH', 'Place'], ['RIVER', 'Place'],
  ['OCEAN', 'Place'], ['VALLEY', 'Place'], ['CANYON', 'Place'],
  ['GLACIER', 'Place'], ['TEMPLE', 'Place'], ['PALACE', 'Place'],
  ['CINEMA', 'Place'], ['CIRCUS', 'Place'], ['HOTEL', 'Place'],
  // Things
  ['UMBRELLA', 'Thing'], ['KEYBOARD', 'Thing'], ['TELEPHONE', 'Thing'],
  ['BICYCLE', 'Thing'], ['LANTERN', 'Thing'], ['MIRROR', 'Thing'],
  ['WINDOW', 'Thing'], ['GUITAR', 'Thing'], ['CAMERA', 'Thing'],
  ['BALLOON', 'Thing'], ['CANDLE', 'Thing'], ['PILLOW', 'Thing'],
  ['BLANKET', 'Thing'], ['WALLET', 'Thing'], ['TICKET', 'Thing'],
  ['LADDER', 'Thing'], ['HAMMER', 'Thing'], ['SCISSORS', 'Thing'],
  ['BOTTLE', 'Thing'], ['BUCKET', 'Thing'], ['CLOCK', 'Thing'],
  ['COMPASS', 'Thing'], ['DIAMOND', 'Thing'], ['FEATHER', 'Thing'],
  ['FLOWER', 'Thing'], ['JACKET', 'Thing'], ['KETTLE', 'Thing'],
  ['PENCIL', 'Thing'], ['PUZZLE', 'Thing'], ['TOWEL', 'Thing'],
  // Sport
  ['FOOTBALL', 'Sport'], ['BASKETBALL', 'Sport'], ['BASEBALL', 'Sport'],
  ['TENNIS', 'Sport'], ['HOCKEY', 'Sport'], ['MARATHON', 'Sport'],
  ['CHAMPION', 'Sport'], ['SOCCER', 'Sport'], ['BOXING', 'Sport'],
  ['SKIING', 'Sport'], ['SURFING', 'Sport'], ['CYCLING', 'Sport'],
  ['RUNNING', 'Sport'], ['SWIMMING', 'Sport'], ['WRESTLING', 'Sport'],
  ['ARCHERY', 'Sport'], ['FENCING', 'Sport'], ['BOWLING', 'Sport'],
  ['CRICKET', 'Sport'], ['TROPHY', 'Sport'], ['PODIUM', 'Sport'],
  ['REFEREE', 'Sport'],
];

export const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

/** The consonant skeleton of a word: vowels replaced by '_'. */
export function skeleton(word) {
  return [...word].map((ch) => (VOWELS.has(ch) ? '_' : ch)).join('');
}

/** Positions (indexes) of the vowels in a word, in order. */
export function vowelSlots(word) {
  const slots = [];
  [...word].forEach((ch, i) => { if (VOWELS.has(ch)) slots.push(i); });
  return slots;
}
