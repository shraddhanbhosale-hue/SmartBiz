
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

import App from "./App";
import { AppSettingsProvider } from "./context/AppSettingsContext";

import "./index.css";
import "./responsive.css";

// Temporary Google Client ID check
console.log(
  "Google Client ID loaded:",
  Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID)
);

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <GoogleOAuthProvider
      clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || ""}
    >
      <BrowserRouter>
        <AppSettingsProvider>
          <App />
        </AppSettingsProvider>
      </BrowserRouter>
    </GoogleOAuthProvider>
  </React.StrictMode>
);
