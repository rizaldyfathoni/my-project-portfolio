import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppContext } from "../context/AppContext.js";
import translations from "../data/translations.js";
import Carousel from "../components/Carousel.jsx";
import Contact from "../components/sections/Contact.jsx";
import NavBar from "../components/NavBar.jsx";
import App from "../App.jsx";

const tEn = (key) => translations.en[key] ?? key;

function withContext(ui, value = {}) {
  return render(
    <AppContext.Provider
      value={{ t: tEn, lang: "en", switchTheme: vi.fn(), switchLang: vi.fn(), ...value }}
    >
      {ui}
    </AppContext.Provider>
  );
}

const carouselItems = [
  { title: "Slide One", tech: "React", img: "one.webp", description: "First item" },
  { title: "Slide Two", tech: "Go", img: "two.webp", description: "Second item" },
  { title: "Slide Three", tech: "Kotlin", img: "three.webp", description: "Third item" },
];

describe("Carousel", () => {
  it("navigates with buttons, dots, and arrow keys", async () => {
    const user = userEvent.setup();
    withContext(<Carousel items={carouselItems} label="Test carousel" />);

    expect(screen.getByText("1/3")).toBeInTheDocument();

    // Next / previous buttons cycle through slides and wrap around.
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("2/3")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Previous" }));
    expect(screen.getByText("1/3")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Previous" }));
    expect(screen.getByText("3/3")).toBeInTheDocument();

    // Dot navigation jumps to a specific slide.
    await user.click(screen.getByRole("button", { name: "Go to slide 2" }));
    expect(screen.getByText("2/3")).toBeInTheDocument();

    // Keyboard arrows work when the carousel region has focus.
    const region = screen.getByRole("region", { name: "Test carousel" });
    region.focus();
    fireEvent.keyDown(region, { key: "ArrowRight" });
    expect(screen.getByText("3/3")).toBeInTheDocument();
    fireEvent.keyDown(region, { key: "ArrowLeft" });
    expect(screen.getByText("2/3")).toBeInTheDocument();
  });

  it("renders nothing when there are no items", () => {
    const { container } = withContext(<Carousel items={[]} label="Empty" />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("Contact", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("copies the email address to the clipboard and shows feedback", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    withContext(<Contact />);

    await user.click(screen.getByRole("button", { name: "Copy email address" }));

    expect(writeText).toHaveBeenCalledWith("rizaldyfathooni@gmail.com");
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Copy email address" })).toHaveTextContent(
        "Copied"
      )
    );
  });
});

describe("NavBar", () => {
  it("renders section links, language/theme toggles, and progress bar", () => {
    withContext(<NavBar />);

    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "#projects");
    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute(
      "href",
      "#education-and-experience"
    );
    expect(screen.getByRole("link", { name: "Skills" })).toHaveAttribute("href", "#skills");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "#contact");

    expect(screen.getByRole("button", { name: "Toggle theme" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Switch to Indonesian" })).toBeInTheDocument();

    const progress = screen.getByRole("progressbar", { name: "Page scroll progress" });
    expect(progress).toHaveAttribute("aria-valuemin", "0");
    expect(progress).toHaveAttribute("aria-valuemax", "100");
  });
});

describe("Theme toggle", () => {
  it("toggles the dark class on <html> and persists the choice", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Toggle theme" }));
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(localStorage.getItem("theme")).toBe("light");

    await user.click(screen.getByRole("button", { name: "Toggle theme" }));
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(localStorage.getItem("theme")).toBe("dark");
  });
});
