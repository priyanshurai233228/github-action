import { render, screen, cleanup } from "@testing-library/react";
import { describe, test, expect, afterEach } from "vitest";
import App from "./App";

afterEach(() => {
  cleanup();
});

describe("Main Screen", () => {
  test("renders initial App Page", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Get started",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Feature -1 commited",
      })
    ).toBeInTheDocument();
  });
});