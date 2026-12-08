import { describe, expect, it } from "vitest";
import { withTracking } from "../lib/checkout";

describe("withTracking", () => {
  it("keeps UTMs from the page on the checkout link", () => {
    expect(withTracking("https://pay.cakto.com.br/abc", "?utm_source=ig&utm_campaign=natal")).toBe(
      "https://pay.cakto.com.br/abc?utm_source=ig&utm_campaign=natal",
    );
  });
  it("never overwrites params already on the checkout link", () => {
    expect(withTracking("https://pay.cakto.com.br/abc?utm_source=x", "?utm_source=ig")).toBe(
      "https://pay.cakto.com.br/abc?utm_source=x",
    );
  });
});
