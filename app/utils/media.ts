import { breakpoints } from "./breakpoints";

type RecordOfMedia<T extends Record<string, string>> = {
  [K in keyof T]: `(max-width: ${T[K]})`;
};
export const media: RecordOfMedia<typeof breakpoints> = Object.fromEntries(
  Object.entries(breakpoints).map(([key, value]) => [
    key,
    `(max-width: ${value})`,
  ])
) as RecordOfMedia<typeof breakpoints>;
