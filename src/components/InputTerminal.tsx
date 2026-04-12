import { type KeyboardEvent, type RefObject } from "react";
import { Input } from "@chakra-ui/react";
import { TerminalLine } from "./TerminalLine";


type InputTerminalProps = {
  input: string;
  setInput: (input: string) => void;
  inputRef: RefObject<HTMLInputElement | null>;
  handleOnKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void;
};

export const InputTerminal = ({
  input,
  setInput,
  inputRef,
  handleOnKeyDown,
}: InputTerminalProps) => {
  return (
    <TerminalLine lineHeight="taller" gap="2">
      <Input
        ref={inputRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleOnKeyDown}
        flex={1}
        variant="flushed"
        borderColor="transparent"
        _focus={{ borderColor: "transparent", boxShadow: "none" }}
        color="terminal.text"
        p={0}
        autoFocus
        spellCheck={false}
        autoComplete="off"
        placeholder="Type a command..."
      />
    </TerminalLine>
  );
};
