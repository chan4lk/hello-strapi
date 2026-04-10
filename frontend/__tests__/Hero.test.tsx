import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Hero from "../components/Hero";

const mockData = {
  heroTitle: "Welcome to Our Site",
  heroSubtitle: "Build something amazing",
  heroButtonText: "Get Started",
  heroButtonLink: "https://example.com",
};

test("renders hero title and subtitle", () => {
  render(<Hero data={mockData} />);
  expect(screen.getByText("Welcome to Our Site")).toBeDefined();
  expect(screen.getByText("Build something amazing")).toBeDefined();
});

test("renders CTA button with correct link", () => {
  render(<Hero data={mockData} />);
  const link = screen.getByRole("link", { name: "Get Started" });
  expect(link).toBeDefined();
  expect(link.getAttribute("href")).toBe("https://example.com");
});
