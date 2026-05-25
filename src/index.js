import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    {/* ThemeProvider wraps the whole app so any component can access the theme */}
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
