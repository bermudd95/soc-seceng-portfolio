import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import React from "react";
import ContactModule from "./ContactModule";

describe("ContactModule Component", () => {
  it("renders mailto link to primary email", () => {
    render(<ContactModule />);

    const link = screen.getByRole("link", { name: /bermudd95@icloud\.com/i });
    expect(link).toBeInTheDocument();
    expect(link.getAttribute("href")).toMatch(/^mailto:bermudd95@icloud\.com/);
    expect(link.getAttribute("href")).toContain("subject=");
  });

  it("includes LinkedIn profile link", () => {
    render(<ContactModule />);

    const linkedin = screen.getByRole("link", { name: /danny-bermudez-81b704190/i });
    expect(linkedin).toHaveAttribute(
      "href",
      "https://linkedin.com/in/danny-bermudez-81b704190"
    );
  });
});
