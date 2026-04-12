import type { OutputLineType } from "@/types/terminal"

const FORTUNES = [
  "Today is a good day to create something soft and bright.",
  "A little kindness will open a new door.",
  "Your next idea will feel like warm light.",
  "Small surprises are waiting around the corner.",
  "Take a quiet moment to celebrate a tiny win.",
]

export const COMMANDS: Record<string, () => OutputLineType[]> = {
  "pet cat": () => [
    { text: " ( ^ω^ )", kind: "ascii" },
    { text: "ronron +10", kind: "success" },
  ],

  "make tea": () => [{ text: "☕ earl grey...", kind: "success" }],

  help: () => [
    { text: "Available commands:", kind: "info" },
    { text: "help - show available commands", kind: "output" },
    { text: "clear - clear the terminal", kind: "output" },
    { text: "pet cat - pet the cat and get a purr", kind: "output" },
    { text: "make tea - brew a cozy cup of tea", kind: "output" },
    { text: "about - show a description of Pinkshell", kind: "output" },
    { text: "fortune - read a short fortune", kind: "output" },
  ],

  about: () => [
    { text: "Pinkshell is a cute shell built for cozy command-line fun.", kind: "info" },
  ],

  fortune: () => [
    {
      text: FORTUNES[Math.floor(Math.random() * FORTUNES.length)],
      kind: "success",
    },
  ],
}