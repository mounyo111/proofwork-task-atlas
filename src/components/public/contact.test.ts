import { describe, expect, it } from "vitest";
import { earlyAccessHref } from "./contact";

describe("early-access contact destination", () => {
  it("addresses enquiries to the owner's supplied email", () => {
    expect(earlyAccessHref("Business enquiry")).toBe("mailto:proofwork300@gmail.com?subject=Business%20enquiry");
  });
  it("encodes a subject without allowing additional email parameters", () => {
    const href = earlyAccessHref("Pioneer & cc=other@example.com");
    expect(new URL(href).searchParams.get("cc")).toBeNull();
    expect(new URL(href).searchParams.get("subject")).toBe("Pioneer & cc=other@example.com");
  });
});
