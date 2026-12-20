
import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import api from "./services/api";

import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";

import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Products from "./pages/Products/Products";
import Inventory from "./pages/Inventory/Inventory";
import Purchases from "./pages/Purchases/Purchases";
import Sales from "./pages/Sales/Sales";
import Reports from "./pages/Reports/Reports";
import Notifications from "./pages/Notifications/Notifications";
import Settings from "./pages/Settings/Settings";
import AIAssistant from "./pages/AIAssistant/AIAssistant";


function ProtectedApp() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    api.get("/products/")
      .then((response) => {
        const data = response.data;

        setProducts(
          Array.isArray(data) ? data : data.results || []
        );
      })
      .catch((error) => {
        console.error("Product loading error:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Mobile drawer: Esc closes it, and it closes if the window grows to desktop size
  useEffect(() => {
    const closeOnEsc = (e) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    const closeOnResize = () => {
      if (window.innerWidth > 800) setSidebarOpen(false);
    };

    window.addEventListener("keydown", closeOnEsc);
    window.addEventListener("resize", closeOnResize);

    return () => {
      window.removeEventListener("keydown", closeOnEsc);
      window.removeEventListener("resize", closeOnResize);
    };
  }, []);

  // Stop the page behind the drawer from scrolling while it is open
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  if (loading) {
    return (
      <div style={{ padding: "30px" }}>
        Loading SmartBiz...
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <main className="main-content">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        <Routes>
          <Route
            path="/"
            element={<Dashboard products={products} />}
          />

          <Route path="/products" element={<Products />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/purchases" element={<Purchases />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </main>
    </div>
  );
}


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Always start with the Google Login page.
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("smartbiz_user");

    const handleLogin = () => {
      setIsAuthenticated(true);
    };

    window.addEventListener(
      "smartbiz-auth-success",
      handleLogin
    );

    return () => {
      window.removeEventListener(
        "smartbiz-auth-success",
        handleLogin
      );
    };
  }, []);

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    );
  }

  return <ProtectedApp />;
}

export default App;
