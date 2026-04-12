import type { OutputLineType } from "@/types/terminal";

const FORTUNES = [
  "Today is a good day to create something soft and bright.",
  "A little kindness will open a new door.",
  "Your next idea will feel like warm light.",
  "Small surprises are waiting around the corner.",
  "Take a quiet moment to celebrate a tiny win.",
  "The best code is the code that makes someone smile.",
  "You are doing better than you think. ✿",
];

export const COMMANDS: Record<string, () => OutputLineType[]> = {
  help: () => [
    { text: "✿ available commands :", kind: "info" },
    { text: "  help          - show available commands", kind: "output" },
    { text: "  about         - what is pinkshell ?", kind: "output" },
    { text: "  pet cat       - interact with the cat 🐱", kind: "output" },
    { text: "  make tea      - brew something warm 🍵", kind: "output" },
    { text: "  make coffee   - for the desperate ones ☕", kind: "output" },
    { text: "  compile love  - build something important", kind: "output" },
    { text: "  fortune       - read a short fortune ✨", kind: "output" },
    { text: "  fix bugs      - squash them all 🐛", kind: "output" },
    { text: "  whoami        - who are you really", kind: "output" },
    { text: "  date          - current date and time", kind: "output" },
    { text: "  ls            - list cozy things", kind: "output" },
    { text: "  clear         - clear the terminal", kind: "output" },
    { text: "", kind: "output" },
    { text: "  psst : there are hidden commands ˙✧˖°", kind: "info" },
  ],

  "pet cat": () => [
    { text: "  /\\_/\\  ", kind: "ascii" },
    { text: " ( ^ω^ ) ₊˚⊹", kind: "ascii" },
    { text: "  > づ♡", kind: "ascii" },
    { text: "🐱 purring intensifies. +10 happiness.", kind: "success" },
  ],

  "make tea": () => [
    { text: "     ((", kind: "ascii" },
    { text: "      ))", kind: "ascii" },
    { text: "    .--.", kind: "ascii" },
    { text: "   | ^_^|]", kind: "ascii" },
    { text: "    \\__/", kind: "ascii" },
    { text: "🍵 earl grey, extra cozy. you deserve this.", kind: "success" },
  ],

  "make coffee": () => [
    { text: "  (((", kind: "ascii" },
    { text: "   )))", kind: "ascii" },
    { text: "  .----.", kind: "ascii" },
    { text: "  | >_<|]", kind: "ascii" },
    { text: "  `----'", kind: "ascii" },
    { text: "☕ strong and dark. you must be debugging.", kind: "success" },
  ],

  "compile love": () => [
    { text: "💜 initializing…", kind: "info" },
    { text: "▓▓▓░░░░░░░  30% — gathering feelings", kind: "output" },
    { text: "▓▓▓▓▓▓░░░░  60% — linking memories", kind: "output" },
    { text: "▓▓▓▓▓▓▓▓▓▓ 100% — build successful ✓", kind: "success" },
    { text: "", kind: "output" },
    { text: "love.exe is running. no errors detected ♡", kind: "success" },
  ],

  "fix bugs": () => [
    { text: "🔍 scanning…", kind: "info" },
    { text: "  bug found : undefined feelings at line 42", kind: "error" },
    { text: "  patch applied : ✿ hug.patch", kind: "success" },
    { text: "  bug found : missing semicolon in heart.ts", kind: "error" },
    { text: "  patch applied : semicolon added with care", kind: "success" },
    { text: "", kind: "output" },
    { text: "🐛 2 bugs squashed. your code is cuter now.", kind: "success" },
  ],

  ls: () => [
    { text: "drwxr-xr-x  dreams/", kind: "output" },
    { text: "drwxr-xr-x  unfinished-projects/", kind: "output" },
    { text: "-rw-r--r--  feelings.log", kind: "output" },
    { text: "-rw-r--r--  todo.md", kind: "output" },
    { text: "-rw-r--r--  playlist.m3u", kind: "output" },
    { text: "-rwxr-xr-x  do-it-later.sh", kind: "output" },
    { text: "", kind: "output" },
    { text: "6 items. some of them need attention.", kind: "info" },
  ],

  whoami: () => [
    { text: "✦ a dev who builds cozy things", kind: "info" },
    { text: "  stack   : React · TypeScript · Python", kind: "output" },
    {
      text: "  hobbies  : 2D art · cozy tools · milk tea hunting 🧋",
      kind: "output",
    },
    { text: "", kind: "output" },
    { text: "  mood     : building something cute at 2pm", kind: "info" },
    {
      text: "  status  : milk tea → 94%  ·  inspiration → overflow",
      kind: "info",
    },

    { text: "", kind: "output" },
    { text: "  github   : github.com/naila-bon", kind: "success" },
    { text: "", kind: "output" },
    { text: "currently building things on the internet ✿", kind: "success" },
  ],

  date: () => [
    {
      text: `  ${new Date().toLocaleDateString("en-GB", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })}`,
      kind: "info",
    },
    {
      text: `  ${new Date().toLocaleTimeString("en-GB")} ✿`,
      kind: "output",
    },
  ],

  about: () => [
    { text: "✿ pinkshell", kind: "info" },
    {
      text: "  a soft terminal for cozy command-line adventures.",
      kind: "output",
    },
    {
      text: "  built with React, TypeScript and too much tea.",
      kind: "output",
    },
  ],

  fortune: () => [
    {
      text: `  ✨ ${FORTUNES[Math.floor(Math.random() * FORTUNES.length)]}`,
      kind: "success",
    },
  ],

  "rm -rf /": () => [
    { text: "calculating consequences…", kind: "info" },
    { text: "  deleting bad vibes…  ✓", kind: "success" },
    { text: "  deleting mondays…    ✓", kind: "success" },
    { text: "  deleting that email… ✓", kind: "success" },
    { text: "", kind: "output" },
    { text: "done. everything is soft now.", kind: "success" },
  ],

  "git blame": () => [
    { text: "analyzing commit history…", kind: "info" },
    { text: "", kind: "output" },
    {
      text: "  a3f9c1  you  3 days ago   'it works, don't touch'",
      kind: "output",
    },
    {
      text: "  b12e44  you  2 weeks ago  'final fix (for real)'",
      kind: "output",
    },
    {
      text: "  c99d02  you  1 month ago  'FINAL final version'",
      kind: "output",
    },
    { text: "", kind: "output" },
    { text: "the culprit is you. but you already knew that ♡", kind: "error" },
  ],

  "git log": () => [
    { text: "commit a3f9c1 (HEAD -> main)", kind: "info" },
    { text: "Author: you <you@pinkshell.dev>", kind: "output" },
    { text: "Date:   just now", kind: "output" },
    { text: "", kind: "output" },
    { text: "    fix: fix: project", kind: "error" },
    { text: "", kind: "output" },
    { text: "commit b12e44", kind: "info" },
    { text: "Author: you <you@pinkshell.dev>", kind: "output" },
    { text: "Date:   10 minutes ago", kind: "output" },
    { text: "", kind: "output" },
    { text: "    fix: project", kind: "output" },
    { text: "", kind: "output" },
    { text: "    project", kind: "output" },
    { text: "", kind: "output" },
    { text: "we've all been there. it's okay ♡", kind: "success" },
  ],

  "git push": () => [
    { text: "pushing feelings to origin/main…", kind: "info" },
    { text: "  remote: everything received ✓", kind: "success" },
    { text: "  branch is 3 hugs ahead of origin", kind: "output" },
  ],

  "npm install": () => [
    { text: "installing node_modules…", kind: "info" },
    { text: "  added 847 packages (mostly vibes)", kind: "output" },
    { text: "  0 vulnerabilities, infinite possibilities", kind: "success" },
  ],

  "cd ..": () => [{ text: "you can't go back, only forward ✿", kind: "info" }],

  vim: () => [
    { text: "opening vim...", kind: "info" },
    { text: "  ...", kind: "info" },
    { text: "  just kidding. use vscode like a normal person.", kind: "error" },
  ],

  "cat feelings.log": () => [
    { text: "reading feelings.log…", kind: "info" },
    { text: "", kind: "output" },
    { text: "  [info]  a little tired but mostly okay", kind: "output" },
    { text: "  [info]  proud of what i built today", kind: "output" },
    { text: "  [warn]  need more tea", kind: "error" },
    { text: "  [info]  excited about what comes next", kind: "success" },
  ],

  "sudo make me a sandwich": () => [
    { text: "  (\\_/)", kind: "ascii" },
    { text: "  ( •_•)", kind: "ascii" },
    { text: "  / > [==]", kind: "ascii" },
    { text: "", kind: "output" },
    { text: "okay.", kind: "success" },
  ],
};
