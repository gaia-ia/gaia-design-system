import "@gaia-dev/theme/index.css";
import "./styles/global.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { TweaksProvider } from "./providers/TweaksProvider";
import { router } from "./router";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TweaksProvider>
      <RouterProvider router={router} />
    </TweaksProvider>
  </StrictMode>,
);
