import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import CustomProvider from "./CustomProvider";
import "./main.css";
import Router from "./Router/RouteProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CustomProvider>
      <Router />
    </CustomProvider>
  </StrictMode>
);
