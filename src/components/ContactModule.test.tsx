import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import React from "react";
import ContactModule from "./ContactModule";

vi.mock("firebase/firestore", () => ({
  collection: vi.fn(),
  addDoc: vi.fn(),
  serverTimestamp: vi.fn(() => "MOCK_SERVER_TIMESTAMP"),
}));

vi.mock("../firebase", () => ({
  db: {},
}));

import { addDoc } from "firebase/firestore";

describe("ContactModule Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders form fields and submit button correctly", () => {
    render(<ContactModule />);

    expect(screen.getByPlaceholderText(/jane doe/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/jane.doe@company.com/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/optional/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/role \/ collaboration inquiry/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/brief context/i)).toBeInTheDocument();

    expect(screen.getByRole("button", { name: /send message/i })).toBeInTheDocument();
  });

  it("submits form data to Firestore on valid submission", async () => {
    const user = userEvent.setup();

    vi.mocked(addDoc).mockResolvedValueOnce({ id: "DOC_ID_12345" } as any);

    render(<ContactModule />);

    await user.type(screen.getByPlaceholderText(/jane doe/i), "Alex Mercer");
    await user.type(screen.getByPlaceholderText(/jane.doe@company.com/i), "alex@secops.io");
    await user.type(screen.getByPlaceholderText(/optional/i), "CyberCorp");
    await user.type(screen.getByPlaceholderText(/role \/ collaboration inquiry/i), "Security Assessment");
    await user.type(
      screen.getByPlaceholderText(/brief context/i),
      "Requesting quote for SOC monitoring."
    );

    await user.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => {
      expect(addDoc).toHaveBeenCalledTimes(1);
      expect(addDoc).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          name: "Alex Mercer",
          email: "alex@secops.io",
          organization: "CyberCorp",
          subject: "Security Assessment",
          message: "Requesting quote for SOC monitoring.",
        })
      );
    });

    expect(await screen.findByText(/message saved/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/jane doe/i)).toHaveValue("");
  });

  it("displays error message when Firestore write fails", async () => {
    const user = userEvent.setup();

    vi.mocked(addDoc).mockRejectedValueOnce(new Error("Firestore connection error"));

    render(<ContactModule />);

    await user.type(screen.getByPlaceholderText(/jane doe/i), "Alex Mercer");
    await user.type(screen.getByPlaceholderText(/jane.doe@company.com/i), "alex@secops.io");
    await user.type(screen.getByPlaceholderText(/role \/ collaboration inquiry/i), "Test Inquiry");
    await user.type(screen.getByPlaceholderText(/brief context/i), "Testing error handling.");

    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/submission failed/i)).toBeInTheDocument();
    expect(screen.getByText(/firestore connection error/i)).toBeInTheDocument();
  });
});
