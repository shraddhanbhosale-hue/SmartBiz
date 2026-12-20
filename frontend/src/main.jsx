
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

import App from "./App";
import { AppSettingsProvider } from "./context/AppSettingsContext";

import "./index.css";
import "./responsive.css";

// Google OAuth debugging
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

console.log("Google Client ID exists:", Boolean(GOOGLE_CLIENT_ID));
console.log("Google Client ID value:", GOOGLE_CLIENT_ID || "MISSING");

if (!GOOGLE_CLIENT_ID) {
  console.error(
    "Google OAuth Error: VITE_GOOGLE_CLIENT_ID is missing. Check Vercel Environment Variables."
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID || ""}>
      <BrowserRouter>
        <AppSettingsProvider>
          <App />
        </AppSettingsProvider>
      </BrowserRouter>
    </GoogleOAuthProvider>
  </React.StrictMode>
);
