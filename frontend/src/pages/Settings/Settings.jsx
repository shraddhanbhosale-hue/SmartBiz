
import { useState } from "react";
import {
  Settings as SettingsIcon,
  Store,
  User,
  Bell,
  Palette,
  Languages,
  Save,
  Phone,
  MapPin,
  CheckCircle
} from "lucide-react";

import { useAppSettings } from "../../context/AppSettingsContext";
import "./Settings.css";

function Settings() {
  const { settings, updateSetting, t } = useAppSettings();
  const [message, setMessage] = useState("");

  const handleChange = (field, value) => {
    updateSetting(field, value);
    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();
    setMessage(t("Settings saved successfully!"));
  };

  return (
    <div className={`settings-page ${settings.theme === "Dark" ? "theme-dark" : ""}`}>
      <div className="settings-header">
        <div>
          <h2>
            <SettingsIcon size={25} />
            {t("Settings")}
          </h2>
          <p>{t("Manage your business information and application preferences.")}</p>
        </div>
      </div>

      <form className="settings-form" onSubmit={handleSave}>

        <section className="settings-section">
          <div className="settings-section-heading">
            <Store size={21} />
            <div>
              <h3>{t("Business Information")}</h3>
              <p>{t("Manage your shop details.")}</p>
            </div>
          </div>

          <div className="settings-fields">
            <div className="settings-field">
              <label>{t("Business Name")}</label>
              <input
                type="text"
                value={settings.businessName || ""}
                onChange={(e) => handleChange("businessName", e.target.value)}
                placeholder={t("Enter business name")}
                required
              />
            </div>

            <div className="settings-field">
              <label>{t("Business Phone")}</label>
              <div className="settings-input-icon">
                <Phone size={17} />
                <input
                  type="tel"
                  value={settings.phone || ""}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  placeholder={t("Enter phone number")}
                />
              </div>
            </div>

            <div className="settings-field full-width">
              <label>{t("Business Address")}</label>
              <div className="settings-input-icon">
                <MapPin size={17} />
                <input
                  type="text"
                  value={settings.address || ""}
                  onChange={(e) => handleChange("address", e.target.value)}
                  placeholder={t("Enter business address")}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="settings-section">
          <div className="settings-section-heading">
            <User size={21} />
            <div>
              <h3>{t("User Profile")}</h3>
              <p>{t("Your account information.")}</p>
            </div>
          </div>

          <div className="settings-fields">
            <div className="settings-field">
              <label>{t("Owner Name")}</label>
              <input
                type="text"
                value={settings.ownerName || ""}
                onChange={(e) => handleChange("ownerName", e.target.value)}
                placeholder={t("Enter owner name")}
              />
            </div>

            <div className="settings-field">
              <label>{t("Google Account Email")}</label>
              <input
                type="email"
                value={settings.email || ""}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder={t("Enter email address")}
              />
            </div>
          </div>
        </section>

        <section className="settings-section">
          <div className="settings-section-heading">
            <Languages size={21} />
            <div>
              <h3>{t("Language")}</h3>
              <p>{t("Choose your preferred language.")}</p>
            </div>
          </div>

          <div className="settings-field">
            <label>{t("Application Language")}</label>
            <select
              value={settings.language}
              onChange={(e) => handleChange("language", e.target.value)}
            >
              <option value="English">English</option>
              <option value="Marathi">मराठी</option>
            </select>
          </div>
        </section>

        <section className="settings-section">
          <div className="settings-section-heading">
            <Palette size={21} />
            <div>
              <h3>{t("Appearance")}</h3>
              <p>{t("Customize how SmartBiz looks.")}</p>
            </div>
          </div>

          <div className="settings-field">
            <label>{t("Theme")}</label>
            <select
              value={settings.theme}
              onChange={(e) => handleChange("theme", e.target.value)}
            >
              <option value="Light">{t("Light")}</option>
              <option value="Dark">{t("Dark")}</option>
            </select>
          </div>
        </section>

        <section className="settings-section">
          <div className="settings-section-heading">
            <Bell size={21} />
            <div>
              <h3>{t("Notifications")}</h3>
              <p>{t("Choose which alerts you want to receive.")}</p>
            </div>
          </div>

          <div className="settings-options">
            <label className="settings-toggle">
              <span>
                <strong>{t("Enable Notifications")}</strong>
                <small>{t("Turn application notifications on or off.")}</small>
              </span>
              <input
                type="checkbox"
                checked={settings.notifications ?? true}
                onChange={(e) => handleChange("notifications", e.target.checked)}
              />
            </label>

            <label className="settings-toggle">
              <span>
                <strong>{t("Low Stock Alerts")}</strong>
                <small>{t("Get notified when product stock is low.")}</small>
              </span>
              <input
                type="checkbox"
                checked={settings.lowStockAlerts ?? true}
                disabled={!settings.notifications}
                onChange={(e) => handleChange("lowStockAlerts", e.target.checked)}
              />
            </label>

            <label className="settings-toggle">
              <span>
                <strong>{t("Sales Alerts")}</strong>
                <small>{t("Get notified when a sale is recorded.")}</small>
              </span>
              <input
                type="checkbox"
                checked={settings.salesAlerts ?? true}
                disabled={!settings.notifications}
                onChange={(e) => handleChange("salesAlerts", e.target.checked)}
              />
            </label>
          </div>
        </section>

        <div className="settings-actions">
          <button type="submit" className="settings-save-btn">
            <Save size={18} />
            {t("Save Settings")}
          </button>

          {message && (
            <p className="settings-success">
              <CheckCircle size={18} />
              {message}
            </p>
          )}
        </div>

      </form>
    </div>
  );
}

export default Settings;
