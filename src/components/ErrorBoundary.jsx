import { Component, useContext } from "react";
import { AppContext } from "../context/AppContext.js";

const FALLBACK = {
  title: "Something went wrong",
  description:
    "An unexpected error occurred while rendering this page. Please reload to try again.",
  reload: "Reload page",
};

// Catches rendering errors anywhere below it so a single broken component
// cannot leave the whole portfolio as a blank screen.
class ErrorBoundaryInner extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Keep the error visible in the console / monitoring for debugging.
    console.error("Portfolio render error:", error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    const tr = this.props.translations;
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 dark:bg-zinc-900">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            {tr("error.title", FALLBACK.title)}
          </h1>
          <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-400">
            {tr("error.description", FALLBACK.description)}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-lg bg-red-800 px-6 py-3 font-medium text-white transition-colors hover:bg-red-900"
          >
            {tr("error.reload", FALLBACK.reload)}
          </button>
        </div>
      </div>
    );
  }
}

function ErrorBoundary({ children }) {
  const ctx = useContext(AppContext);
  const translate = (key, fallback = key) => ctx?.t(key) ?? fallback;

  return <ErrorBoundaryInner translations={translate}>{children}</ErrorBoundaryInner>;
}

export default ErrorBoundary;
