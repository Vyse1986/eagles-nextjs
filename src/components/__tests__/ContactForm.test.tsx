import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ContactForm, validateContact } from "../ContactForm";

describe("validateContact", () => {
  it("requires every field and a valid email", () => {
    const errors = validateContact({ firstName: " ", lastName: "", email: "nope", comments: "short" });
    expect(Object.keys(errors).sort()).toEqual(["comments", "email", "firstName", "lastName"]);
  });

  it("accepts a complete message", () => {
    expect(
      validateContact({
        firstName: "Jeffrey",
        lastName: "Lurie",
        email: "swoop@example.com",
        comments: "Fly Eagles Fly!",
      }),
    ).toEqual({});
  });
});

describe("<ContactForm />", () => {
  it("shows accessible errors when submitted empty", async () => {
    render(<ContactForm />);
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(screen.getByLabelText("Email address")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Please enter a valid email address.")).toBeInTheDocument();
  });

  it("thanks the user after a valid submission", async () => {
    render(<ContactForm />);
    await userEvent.type(screen.getByLabelText("First name"), "Jeffrey");
    await userEvent.type(screen.getByLabelText("Last name"), "Lurie");
    await userEvent.type(screen.getByLabelText("Email address"), "swoop@example.com");
    await userEvent.type(screen.getByLabelText("Comments"), "Go Birds! Loving the new site.");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(screen.getByRole("status")).toHaveTextContent("Thanks, Jeffrey!");
  });
});
