// src/data/quotes.js
// Static data exported for use across components

export const quotes = [
  {
    id: 1,
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain",
    category: "Action",
  },
  {
    id: 2,
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
    category: "Persistence",
  },
  {
    id: 3,
    text: "Everything you've ever wanted is on the other side of fear.",
    author: "George Addair",
    category: "Courage",
  },
  {
    id: 4,
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    category: "Resilience",
  },
  {
    id: 5,
    text: "Hardships often prepare ordinary people for an extraordinary destiny.",
    author: "C.S. Lewis",
    category: "Growth",
  },
  {
    id: 6,
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    category: "Mindset",
  },
  {
    id: 7,
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    category: "Passion",
  },
  {
    id: 8,
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
    category: "Action",
  },
];

export const moods = [
  { id: "great",   label: "Thriving",   emoji: "🔥", color: "#f59e0b" },
  { id: "good",    label: "Focused",    emoji: "⚡", color: "#4ade80" },
  { id: "okay",    label: "Steady",     emoji: "🌊", color: "#60a5fa" },
  { id: "low",     label: "Resting",    emoji: "🌙", color: "#a78bfa" },
  { id: "bad",     label: "Struggling", emoji: "🌧", color: "#f87171" },
];

export const defaultGoals = [
  { id: 1, text: "Read for 30 minutes", done: false },
  { id: 2, text: "Exercise or stretch", done: false },
  { id: 3, text: "Drink 8 glasses of water", done: true },
];

export const habits = [
  { id: 1, name: "Meditate",   icon: "🧘", unit: "mins",  step: 5,  max: 60  },
  { id: 2, name: "Read",       icon: "📖", unit: "pages", step: 10, max: 100 },
  { id: 3, name: "Workout",    icon: "💪", unit: "mins",  step: 10, max: 120 },
  { id: 4, name: "Deep Work",  icon: "🎯", unit: "hrs",   step: 1,  max: 8   },
];
