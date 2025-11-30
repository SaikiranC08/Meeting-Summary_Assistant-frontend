import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Global Styles
import "./Styles/layout.css";
import "./Styles/color.css";
import "./Styles/components.css";
import "./Styles/input.css";
import "./Styles/output.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
