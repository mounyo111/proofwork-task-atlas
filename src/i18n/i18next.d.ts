import "i18next";
import type en from "./locales/en";
import type operational from "./locales/operational/en";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: { translation: typeof en & { operational: typeof operational } };
  }
}
