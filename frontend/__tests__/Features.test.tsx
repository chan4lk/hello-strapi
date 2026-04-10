import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Features from "../components/Features";

const mockData = [
  { id: 1, title: "Fast", description: "Lightning fast performance", icon: "⚡" },
  { id: 2, title: "Secure", description: "Enterprise-grade security", icon: "🔒" },
  { id: 3, title: "Simple", description: "Easy to get started", icon: "✨" },
];

test("renders all feature cards", () => {
  render(<Features data={mockData} />);
  expect(screen.getByText("Fast")).toBeDefined();
  expect(screen.getByText("Secure")).toBeDefined();
  expect(screen.getByText("Simple")).toBeDefined();
});

test("renders feature descriptions", () => {
  render(<Features data={mockData} />);
  expect(screen.getByText("Lightning fast performance")).toBeDefined();
  expect(screen.getByText("Enterprise-grade security")).toBeDefined();
});

test("renders feature icons", () => {
  render(<Features data={mockData} />);
  expect(screen.getByText("⚡")).toBeDefined();
  expect(screen.getByText("🔒")).toBeDefined();
  expect(screen.getByText("✨")).toBeDefined();
});
