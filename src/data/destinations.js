// Weight vector (17 values per destination):
// idx: [Adv, Relax, Food, Photos, Nature, City, Beach, Heritage,
//        Solo, Partner, Friends, Family, Budget, Balanced, Splurge,
//        Planned, Spontaneous]

export const destinations = [
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    flag: '🇮🇩',
    catchphrase: 'Where jungle meets the sea — and your soul finds peace.',
    description:
      'Bali blends lush rice terraces, ancient temples, and world-class surf into one magical island. Whether you\'re watching sunrise over Mount Batur or unwinding at a clifftop villa in Uluwatu, Bali has a version of paradise built just for you. The local culture — rich in ceremony, art, and genuine warmth — makes every moment feel sacred. Great food, golden sunsets, and good energy: Bali delivers all three.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80',
    fallback: 'linear-gradient(135deg, #34d399, #0d9488)',
    tags: ['Beach', 'Adventure', 'Cultural', 'Romantic'],
    weights: [2, 2, 1, 2, 2, 0, 2, 1, 1, 2, 2, 1, 1, 2, 1, 0, 2],
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    flag: '🇬🇷',
    catchphrase: 'Sunsets, sea views, and stories worth telling forever.',
    description:
      'Perched on a volcanic caldera, Santorini\'s iconic white-washed buildings and cobalt-blue domes make every frame a masterpiece. It\'s the go-to destination for couples seeking romance and dreamers hunting the perfect golden-hour shot. Sip local Assyrtiko wine, explore the ancient ruins of Akrotiri, and let the Aegean Sea do the rest. There\'s nowhere quite like it on Earth.',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1600&q=80',
    fallback: 'linear-gradient(135deg, #60a5fa, #4338ca)',
    tags: ['Romantic', 'Scenic', 'Beach', 'Luxury'],
    weights: [0, 2, 1, 3, 1, 1, 2, 1, 1, 3, 1, 0, 0, 1, 2, 2, 0],
  },
  {
    id: 'danang',
    name: 'Da Nang',
    country: 'Vietnam',
    flag: '🇻🇳',
    catchphrase: 'Fresh pho, golden beaches, and a city buzzing with energy.',
    description:
      'Da Nang has rapidly become one of Southeast Asia\'s hottest coastal cities. The beach promenade is lined with fresh seafood shacks, lively night markets, and the famous Dragon Bridge that breathes real fire on weekends. Just 30 minutes away, the ancient town of Hội An glows with lantern light every evening. It\'s affordable, beautiful, and endlessly photogenic.',
    image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1600&q=80',
    fallback: 'linear-gradient(135deg, #fbbf24, #f97316)',
    tags: ['Beach', 'Food', 'Budget-friendly', 'Cultural'],
    weights: [1, 1, 2, 2, 1, 1, 2, 1, 2, 1, 2, 1, 2, 2, 0, 1, 2],
  },
  {
    id: 'okinawa',
    name: 'Okinawa',
    country: 'Japan',
    flag: '🇯🇵',
    catchphrase: 'Emerald waters, island time, and the art of living well.',
    description:
      'Okinawa is Japan\'s subtropical paradise — a chain of islands with some of the clearest, warmest water in Asia. Snorkel among vibrant coral reefs, explore ancient Ryūkyū Kingdom castles, and taste champuru cuisine that reflects centuries of island culture. Life moves slower here, and that\'s precisely the point. It\'s a place that quietly teaches you how to breathe again.',
    image: 'https://images.unsplash.com/photo-1580137189272-c9379f8864fd?auto=format&fit=crop&w=1600&q=80',
    fallback: 'linear-gradient(135deg, #22d3ee, #2563eb)',
    tags: ['Beach', 'Relaxation', 'Family', 'Cultural'],
    weights: [1, 2, 2, 2, 2, 0, 3, 1, 1, 2, 1, 2, 1, 2, 0, 2, 0],
  },
  {
    id: 'bangkok',
    name: 'Bangkok',
    country: 'Thailand',
    flag: '🇹🇭',
    catchphrase: 'Street food at midnight, temples at sunrise — Bangkok never sleeps.',
    description:
      'Bangkok is sensory overload in the best possible way. Futuristic skyscrapers shadow ancient gilded temples; rooftop bars float above jam-packed night markets. The street food here — from pad thai to mango sticky rice — is reason enough to book the flight. Whether you\'re bar-hopping with friends or temple-hopping solo, Bangkok matches your energy and keeps the good times rolling.',
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1600&q=80',
    fallback: 'linear-gradient(135deg, #fb923c, #dc2626)',
    tags: ['Food', 'City', 'Nightlife', 'Budget-friendly'],
    weights: [1, 0, 3, 2, 0, 3, 0, 2, 2, 1, 3, 1, 2, 2, 1, 0, 3],
  },
  {
    id: 'porto',
    name: 'Porto',
    country: 'Portugal',
    flag: '🇵🇹',
    catchphrase: 'Cobblestone charm, vintage wine, and warm Atlantic light.',
    description:
      'Porto is Europe\'s most underrated gem — a city where pastel-tiled buildings spill down to the Douro River and every corner looks like a painting. Sip port wine directly at the wine caves of Vila Nova de Gaia, ride the iconic Tram 22, and watch the sunset from Foz do Douro. It rewards slow walkers and curious minds equally. Culture, history, and pastéis de nata — Porto has everything.',
    image: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1600&q=80',
    fallback: 'linear-gradient(135deg, #f59e0b, #b45309)',
    tags: ['Heritage', 'City', 'Food', 'Romantic'],
    weights: [0, 1, 2, 2, 1, 2, 0, 3, 2, 2, 1, 0, 1, 2, 1, 2, 0],
  },
  {
    id: 'chiangmai',
    name: 'Chiang Mai',
    country: 'Thailand',
    flag: '🇹🇭',
    catchphrase: 'Ancient temples, misty mountains, and the world\'s best noodle soup.',
    description:
      'Nestled in the mountains of northern Thailand, Chiang Mai is a sanctuary for solo travelers, digital nomads, and anyone craving a genuine escape. Explore over 300 Buddhist temples, trek through hill-tribe villages, and fill up on khao soi — arguably the best noodle soup in Southeast Asia. Everything here is affordable, unhurried, and deeply authentic. You come for a week and leave planning your return.',
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1600&q=80',
    fallback: 'linear-gradient(135deg, #4ade80, #16a34a)',
    tags: ['Adventure', 'Solo', 'Budget-friendly', 'Cultural'],
    weights: [2, 2, 2, 2, 3, 0, 0, 2, 3, 1, 1, 0, 3, 1, 0, 1, 2],
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    flag: '🇦🇪',
    catchphrase: 'Where the future is already here — and the skyline never stops growing.',
    description:
      'Dubai defies expectation at every turn — ski slopes inside a mall, the world\'s tallest tower, a pristine beach beside a desert. This is a city built on bold ideas, and it delivers. Perfect for those who want luxury, drama, and photo opportunities that will leave everyone speechless. Beyond the glamour, Old Dubai\'s spice souks and gold markets reveal a rich Emirati heritage. Ambitious, extravagant, and utterly unforgettable.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80',
    fallback: 'linear-gradient(135deg, #38bdf8, #0369a1)',
    tags: ['Luxury', 'City', 'Photos', 'Splurge'],
    weights: [1, 1, 1, 3, 0, 3, 1, 1, 1, 1, 2, 2, 0, 0, 3, 2, 0],
  },
]

export function calculateResult(answers) {
  const scored = destinations.map(dest => ({
    ...dest,
    score: answers.reduce((sum, wi) => sum + (dest.weights[wi] ?? 0), 0),
  }))
  return scored.sort((a, b) => b.score - a.score)[0]
}
