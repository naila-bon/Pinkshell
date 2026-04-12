import { Text } from "@chakra-ui/react";
import { TerminalLine } from "./TerminalLine";

type CommandLineProps = {
  line: string;
};

export const CommandLine = ({ line }: CommandLineProps) => {
  return (
    <TerminalLine lineHeight="taller" gap="2">
      <Text color="terminal.text">{line}</Text>
    </TerminalLine>
  );
};
