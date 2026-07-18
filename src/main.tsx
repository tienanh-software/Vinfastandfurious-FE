import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx"; // Đảm bảo import đúng file App.tsx
import "./index.css"; // Import file CSS chứa cấu hình Tailwind

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
