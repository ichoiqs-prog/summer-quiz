// Weight vector positions (17 total):
// [0] Adventure  [1] Relaxation  [2] Food  [3] Photos
// [4] Nature     [5] City        [6] Beach [7] Heritage
// [8] Solo       [9] Partner    [10] Friends [11] Family
// [12] Budget   [13] Balanced   [14] Splurge
// [15] Planned  [16] Spontaneous

export const questions = [
  {
    id: 1,
    question: "What do you want most on vacation?",
    subtitle: "Pick what speaks to your heart right now.",
    accent: { color: '#f97316', light: '#fff7ed', dark: '#ea580c' },
    options: [
      { text: 'Adventure',        emoji: '🧗', wi: 0 },
      { text: 'Relaxation',       emoji: '🧘', wi: 1 },
      { text: 'Food & Cuisine',   emoji: '🍜', wi: 2 },
      { text: 'Gorgeous Photos',  emoji: '📸', wi: 3 },
    ],
  },
  {
    id: 2,
    question: "What atmosphere pulls you in?",
    subtitle: "Close your eyes — where do you see yourself?",
    accent: { color: '#10b981', light: '#ecfdf5', dark: '#059669' },
    options: [
      { text: 'Nature & Jungle',   emoji: '🌿', wi: 4 },
      { text: 'Vibrant City',      emoji: '🏙️', wi: 5 },
      { text: 'Sun & Beach',       emoji: '🏖️', wi: 6 },
      { text: 'Heritage & Culture',emoji: '🏛️', wi: 7 },
    ],
  },
  {
    id: 3,
    question: "Who are you traveling with?",
    subtitle: "Your crew changes everything.",
    accent: { color: '#8b5cf6', light: '#f5f3ff', dark: '#7c3aed' },
    options: [
      { text: 'Just Me',    emoji: '🧍', wi: 8 },
      { text: 'My Partner', emoji: '💑', wi: 9 },
      { text: 'My Friends', emoji: '🎉', wi: 10 },
      { text: 'My Family',  emoji: '👨‍👩‍👧', wi: 11 },
    ],
  },
  {
    id: 4,
    question: "What's your budget style?",
    subtitle: "No judgment — only vibes.",
    accent: { color: '#eab308', light: '#fefce8', dark: '#ca8a04' },
    options: [
      { text: 'Budget-friendly', emoji: '💰', wi: 12, desc: 'More trip for less money' },
      { text: 'Balanced',        emoji: '⚖️', wi: 13, desc: 'Comfort without going overboard' },
      { text: 'Splurge',         emoji: '💎', wi: 14, desc: 'You deserve the best' },
    ],
  },
  {
    id: 5,
    question: "What's your travel style?",
    subtitle: "How do you roll when you're out there?",
    accent: { color: '#ec4899', light: '#fdf2f8', dark: '#db2777' },
    options: [
      { text: 'Carefully Planned', emoji: '📋', wi: 15, desc: 'Itinerary ready, flights booked weeks ahead' },
      { text: 'Spontaneous',       emoji: '🎲', wi: 16, desc: 'Go with the flow, figure it out on the way' },
    ],
  },
]
