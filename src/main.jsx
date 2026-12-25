import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@/styles/index.css";
import App from "@/app/App.jsx";
import { readCache } from "@/features/rates/utils/cache.js";
import { chartReady } from "@/features/rates/utils/chartLoader.js";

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
