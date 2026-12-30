import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppContext } from "../context/AppContext.js";
import translations from "../data/translations.js";
import Projects from "../components/sections/Projects.jsx";
import ProjectModal from "../components/ProjectModal.jsx";
import ErrorBoundary from "../components/ErrorBoundary.jsx";
import App from "../App.jsx";

const tEn = (key) => translations.en[key] ?? key;

function withContext(ui) {
  return render(
    <AppContext.Provider value={{ t: tEn, lang: "en" }}>
      {ui}
    </AppContext.Provider>
  );
}

describe("Projects section", () => {
  it("separates personal and company projects, then filters by search and technology", async () => {
    const user = userEvent.setup();
    withContext(<Projects />);

    // Personal projects are always visible; company projects collapse after four.
    expect(screen.getByText("Personal Projects")).toBeInTheDocument();
    expect(screen.getByText("Company Projects")).toBeInTheDocument();
    expect(screen.getByText("DevToolBox")).toBeInTheDocument();
    expect(screen.getByText("Jobfinder")).toBeInTheDocument();
    expect(screen.getByText("Gerobagital")).toBeInTheDocument();
    expect(screen.getByText("Design System")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Design System/ })
    ).toHaveAttribute("href", "https://ui.rizaldyfathoni.my.id/");
    expect(screen.getByText("Netmonk")).toBeInTheDocument();
    expect(screen.getByText("Netmonk Android App")).toBeInTheDocument();
    expect(screen.getByText("2 screenshots")).toBeInTheDocument();
    expect(screen.getByText("Split View")).toBeInTheDocument();
    expect(screen.queryByText("One Time Password")).not.toBeInTheDocument();

    // Search narrows results to the matching project.
    const search = screen.getByLabelText("Search projects");
    await user.type(search, "DevToolBox");
    expect(screen.getByText("DevToolBox")).toBeInTheDocument();
    expect(screen.queryByText("Help Center Netmonk")).not.toBeInTheDocument();

    // Clear search, then filter by technology chip.
    await user.clear(search);
    await user.click(screen.getByRole("button", { name: "Go" }));
    expect(screen.getByText("DevToolBox")).toBeInTheDocument();
    expect(screen.queryByText("Netmonk")).not.toBeInTheDocument();
  });
});

describe("ProjectModal accessibility", () => {
  it("focuses the close button, closes on Escape, and traps Tab focus", () => {
    const onClose = vi.fn();
    const project = {
      title: "DevToolBox",
      description: "A developer workspace.",
      technologies: "React, Go",
      link: "https://example.com",
    };

    withContext(<ProjectModal project={project} onClose={onClose} />);

    const closeButton = screen.getByRole("button", { name: "Close detail" });
    expect(closeButton).toHaveFocus();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);

    // Tab from the last focusable element wraps back to the first.
    const link = screen.getByRole("link");
    link.focus();
    expect(link).toHaveFocus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(closeButton).toHaveFocus();
  });

  it("renders the screenshot gallery and opens a zoom lightbox that Escape closes first", () => {
    const onClose = vi.fn();
    const project = {
      title: "Netmonk Android App",
      description: "Native Android app.",
      technologies: "Kotlin, Jetpack Compose",
      images: [
        { src: "dashboard.webp", captionKey: "modal.screenshotDashboard" },
        { src: "login.webp", captionKey: "modal.screenshotLogin" },
      ],
    };

    withContext(<ProjectModal project={project} onClose={onClose} />);

    expect(
      screen.getByRole("img", { name: "Netmonk Android App — Dashboard" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Netmonk Android App — Login Page" })
    ).toBeInTheDocument();

    const trigger = screen.getByRole("button", {
      name: "Zoom image: Dashboard",
    });
    fireEvent.click(trigger);

    const zoomClose = screen.getByRole("button", {
      name: "Close image preview",
    });
    expect(zoomClose).toHaveFocus();

    // Escape closes the lightbox first, leaving the project modal open.
    fireEvent.keyDown(document, { key: "Escape" });
    expect(
      screen.queryByRole("button", { name: "Close image preview" })
    ).not.toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
    expect(trigger).toHaveFocus();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("Language toggle", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("switches UI language, html lang, and document title", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole("link", { name: "Projects" })
    ).toBeInTheDocument();
    expect(document.title).toBe(translations.en["meta.title"]);

    await user.click(
      screen.getByRole("button", { name: "Switch to Indonesian" })
    );

    expect(
      screen.getByRole("link", { name: "Proyek" })
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("id");
    expect(document.title).toBe(translations.id["meta.title"]);
  });
});

describe("ErrorBoundary", () => {
  it("renders a fallback instead of a blank page when a child throws", () => {
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const Bomb = () => {
      throw new Error("boom");
    };

    render(
      <ErrorBoundary>
        <Bomb />
      </ErrorBoundary>
    );

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /reload page/i })
    ).toBeInTheDocument();
    consoleError.mockRestore();
  });
});
