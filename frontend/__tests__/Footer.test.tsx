import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Footer from "../components/Footer";

const mockData = { text: "© 2026 Hello Strapi. All rights reserved." };

test("renders footer text", () => {
  render(<Footer data={mockData} />);
  expect(
    screen.getByText("© 2026 Hello Strapi. All rights reserved.")
  ).toBeDefined();
});
