import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import React from "react";
import ResumeModule from "./ResumeModule";

describe("ResumeModule", () => {
  it("shows contact email and no phone number", () => {
    render(<ResumeModule />);
    expect(screen.getByText(/bermudd95@icloud\.com/i)).toBeInTheDocument();
    expect(screen.queryByText(/\(\d{3}\)\s*\d{3}-\d{4}/)).not.toBeInTheDocument();
    expect(screen.queryByText(/747/)).not.toBeInTheDocument();
  });

  it("names Amazon via SIS and key projects", () => {
    render(<ResumeModule />);
    expect(screen.getByText(/Amazon \(via SIS\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Blackridge SIEM Lab/i)).toBeInTheDocument();
    expect(screen.getByText(/Phishing Human Risk Analytics/i)).toBeInTheDocument();
    expect(screen.getByText(/AN\/SQQ-89A\(V\)15/i)).toBeInTheDocument();
  });
});
