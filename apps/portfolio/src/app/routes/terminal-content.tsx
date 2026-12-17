import { Terminal } from "../../features/terminal/components/terminal";
import { TERMINAL_DOCUMENTS } from "../constants/terminal-content";

export function TerminalContent() {
	return <Terminal documents={TERMINAL_DOCUMENTS} />;
}
