import { Input } from "@chakra-ui/react";
import { TerminalLine } from "./TerminalLine";
import {type KeyboardEvent } from "react";


type InputTerminalProps = {
  input: string;
  setInput: (input: string) => void;
  handleOnKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void;
};

export const InputTerminal = ({
  input,
  setInput,
  handleOnKeyDown,
}: InputTerminalProps) => {
  return (
    <TerminalLine lineHeight="taller" gap="2">
      <Input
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
