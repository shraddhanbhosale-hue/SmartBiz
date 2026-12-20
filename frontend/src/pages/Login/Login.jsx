import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

import api from "../../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleSuccess = async (response) => {
    setError("");
    setLoading(true);

    try {
      const result = await api.post("/auth/google/", {
        credential: response.credential,
      });

      localStorage.setItem("access", result.data.access);
      localStorage.setItem("refresh", result.data.refresh);
      localStorage.setItem(
        "smartbiz_user",
        JSON.stringify(result.data.user)
      );

      window.dispatchEvent(new Event("smartbiz-auth-success"));
      navigate("/", { replace: true });
    } catch (err) {
      console.error("Google login error:", err);
      setError(
        err.response?.data?.detail ||
          "Google login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-orb login-orb--one" aria-hidden="true" />
      <div className="login-orb login-orb--two" aria-hidden="true" />
      <div className="login-orb login-orb--three" aria-hidden="true" />

      <div className="login-card">
        <div className="login-logo">SB</div>

        <h1>Welcome to SmartBiz</h1>

        <p className="login-subtitle">Business Management System</p>

        <div className="login-description">
          Sign in to manage your business, inventory and sales.
        </div>

        <div className="google-login-container">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() =>
              setError("Google authentication was unsuccessful.")
            }
            theme="outline"
            size="large"
            shape="rectangular"
            text="continue_with"
            width="320"
          />
        </div>

        {loading && (
          <div className="login-loading" role="status" aria-live="polite">
            <span className="login-spinner" aria-hidden="true" />
            <span>Signing in to SmartBiz...</span>
          </div>
        )}

        {error && (
          <div className="login-error" role="alert">
            {error}
          </div>
        )}

        <p className="login-footer">Secure login powered by Google</p>
      </div>
    </div>
  );
}

export default Login;
