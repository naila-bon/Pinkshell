import { Text } from "@chakra-ui/react"
import { kindColor, type OutputLineType } from "../types/terminal"

type OutputLineProps = {
  line: OutputLineType
}

export const OutputLine = ({ line }: OutputLineProps) => {
  return (
    <Text
      fontFamily="mono"
      lineHeight="taller"
      color={kindColor[line.kind]}
      whiteSpace="pre"
    >
    {line.text || "\u00a0"}
    </Text>
  )
}