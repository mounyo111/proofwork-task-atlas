import type en from "./locales/en";

type DeepStrings<T> = { [K in keyof T]: T[K] extends string ? string : DeepStrings<T[K]> };

/** Shape every locale must satisfy: same keys as English, any string values. */
export type Messages = DeepStrings<typeof en>;
