import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./index.css";
import App from "./App.jsx";
import { readCache } from "./lib/cache.js";
import { chartReady } from "./lib/chartFile.js";

function showPage() {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

if (readCache()) {
  chartReady.then(showPage);
} else {
  showPage();
}
