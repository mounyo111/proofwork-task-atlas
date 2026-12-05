import { describe, expect, it } from "vitest";
import en from "@/i18n/locales/en";
import sw from "@/i18n/locales/sw";
import { earlyAccessHref } from "./contact";

describe("translated email enquiries", () => {
  for (const [language, messages] of [["en", en], ["sw", sw]] as const) {
    for (const page of ["common", "businesses", "pioneers"] as const) {
      it(`${language} ${page} preserves the recipient, subject and prefilled message`, () => {
        const enquiry = messages.pages[page];
        const link = new URL(earlyAccessHref(enquiry.emailSubject, enquiry.emailBody));
        expect(link.protocol).toBe("mailto:");
        expect(link.pathname).toBe("proofwork300@gmail.com");
        expect(link.searchParams.get("subject")).toBe(enquiry.emailSubject);
        expect(link.searchParams.get("body")).toBe(enquiry.emailBody);
        expect([...link.searchParams.keys()]).toEqual(["subject", "body"]);
      });
    }
  }
});