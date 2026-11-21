import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

import { readLanguageCookie } from "./languages";

/** Preferred language from the cookie — same answer on the server render and in the browser. */
export const getInitialLanguage = createIsomorphicFn()
  .server(() => readLanguageCookie(getRequestHeader("cookie")))
  .client(() => readLanguageCookie(document.cookie));
