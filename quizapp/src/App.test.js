import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Quiz App heading", () => {
  render(<App />);
  const element = screen.getByText(/quiz app/i);
  expect(element).toBeInTheDocument();
});