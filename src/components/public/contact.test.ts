import { describe, expect, it } from "vitest";
import { earlyAccessHref } from "./contact";

describe("early-access contact destination", () => {
  it("addresses enquiries to the owner's supplied email", () => {
    expect(earlyAccessHref("Business enquiry", "Hello ProofWork")).toBe("mailto:proofwork300@gmail.com?subject=Business%20enquiry&body=Hello%20ProofWork");
  });
  it("encodes a subject without allowing additional email parameters", () => {
    const href = earlyAccessHref("Pioneer & cc=other@example.com", "Hello\r\n&bcc=other@example.com");
    expect(new URL(href).searchParams.get("cc")).toBeNull();
    expect(new URL(href).searchParams.get("subject")).toBe("Pioneer & cc=other@example.com");
    expect(new URL(href).searchParams.get("bcc")).toBeNull();
    expect(new URL(href).searchParams.get("body")).toBe("Hello\r\n&bcc=other@example.com");
  });
});
