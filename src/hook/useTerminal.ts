import type { HistoryEntry, OutputLineType } from "@/types/terminal";
import { useState } from "react";
import { COMMANDS } from "@/data/commands";

export const useTerminal = () => {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [input, setInput] = useState<string>("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  function runCommand(raw: string) {
    const cmd = raw.trim().toLowerCase();

    if (!cmd) return;

    setCmdHistory((prev) => [cmd, ...prev]);
    setHistoryIndex(-1);

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    const fn = COMMANDS[cmd];
    const lines: OutputLineType[] = fn
      ? fn()
      : [{ text: `Command not found: '${cmd}'`, kind: "error" }];

    setHistory((prev) => [...prev, { id: Date.now(), command: raw, lines }]);
  }

  return {
    history,
    input,
    setInput,
    runCommand,
    cmdHistory,
    historyIndex,
    setHistoryIndex,
  };
};
