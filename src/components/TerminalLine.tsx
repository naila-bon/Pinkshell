import { Flex, Text } from "@chakra-ui/react";

interface TerminalLineProps {
  children: React.ReactNode;
  [key: string]: any;
}

export const TerminalLine = ({ children, ...props }: TerminalLineProps) => (
  <Flex align="center" fontFamily="mono" {...props}>
    <Text color="terminal.prompt" fontWeight="semibold">
      ✿ ~
    </Text>
    <Text color="terminal.accent"> ❯ </Text>
    {children}
  </Flex>
);