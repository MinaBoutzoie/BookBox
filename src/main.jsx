
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";

import App from "./App.jsx";
import { BookProvider } from "./features/Store.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BookProvider>
      <App />
    </BookProvider>
  </StrictMode>
);

