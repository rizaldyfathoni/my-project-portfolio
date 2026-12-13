import { createContext } from "react";

// Kept in its own module so components can consume the context without
// importing App.jsx (which imports the pages that import those components).
// That would create a circular import and leave the context undefined.
export const AppContext = createContext();
