export interface Commands {
  short: string;
  original: string;
}

export const browsers = ["chrome", "edge", "opera", "brave"] as const;

export type Browser = (typeof browsers)[number];
