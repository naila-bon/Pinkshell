import { useEffect, useRef, type KeyboardEvent } from "react";
import { Box } from "@chakra-ui/react";
import { OutputLine } from "./OutputLine";
import { useTerminal } from "@/hook/useTerminal";
import { WELCOME_LINES } from "@/data/welcome";
import { CommandLine } from "./CommandLine";
import { InputTerminal } from "./InputTerminal";

export const TerminalBody = () => {
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const {
    history,
    input,
    setInput,
    runCommand,
    cmdHistory,
    historyIndex,
    setHistoryIndex,
  } = useTerminal();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [history]);

  const handleOnKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(next);
      setInput(cmdHistory[next] ?? "");
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(historyIndex - 1, -1);
      setHistoryIndex(next);
      setInput(next === -1 ? "" : cmdHistory[next]);
    }
  };

  return (
    <Box
      h="100%"
      flex={1}
      display="flex"
      flexDirection="column"
      px="5"
      py="3"
      minH={0}
      onClick={() => inputRef.current?.focus()}
    >
      <Box
        flex={1}
        minH={0}
        overflow="auto"
        css={{
          "&::-webkit-scrollbar": { display: "none" },
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {WELCOME_LINES.map((line, index) => (
          <OutputLine key={index} line={line} />
        ))}
        {history.map((entry) => (
          <div key={entry.id}>
            {entry.command && <CommandLine line={entry.command} />}
            {entry.lines.map((line, index) => (
              <OutputLine key={index} line={line} />
            ))}
          </div>
        ))}
        <InputTerminal
          input={input}
          setInput={setInput}
          inputRef={inputRef}
          handleOnKeyDown={(e: KeyboardEvent<HTMLInputElement>) =>
            handleOnKeyDown(e)
          }
        />
        <div ref={bottomRef} />
      </Box>
    </Box>
  );
};
