export type OutputKindType = "output" | "success" | "error" | "info" | "ascii"

export type OutputLineType = {
    text: string
    kind: OutputKindType
}

export const kindColor: Record<OutputKindType, string> = {
    output: "terminal.text",
    success: "terminal.success",
    error: "terminal.error",
    info: "terminal.accent",
    ascii: "terminal.prompt",
}

export type HistoryEntry = {
    id: number,
    command: string,
    lines: OutputLineType[],
}