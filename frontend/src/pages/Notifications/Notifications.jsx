import { useEffect, useState } from "react";
import { Bell, CheckCheck, RefreshCw, Package, AlertTriangle } from "lucide-react";
import api from "../../services/api";
import { useAppSettings } from "../../context/AppSettingsContext";
import "./Notifications.css";

function Notifications() {
  const { t, settings } = useAppSettings();
  const isMarathi = settings.language === "Marathi";
  const locale = isMarathi ? "mr-IN" : "en-IN";

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadNotifications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/notifications/");

      const data = Array.isArray(response.data)
        ? response.data
        : response.data.results || [];

      setNotifications(data);
    } catch {
      setError(t("Unable to load notifications."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const markAsRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/mark_read/`);
      setNotifications((previous) =>
        previous.map((item) =>
          item.id === id ? { ...item, is_read: true } : item
        )
      );
      setSuccess(t("Notification marked as read."));
    } catch {
      setError(t("Unable to update notification."));
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.patch("/notifications/mark_all_read/");
      setNotifications((previous) =>
        previous.map((item) => ({ ...item, is_read: true }))
      );
      setSuccess(t("All notifications marked as read."));
    } catch {
      setError(t("Unable to update notifications."));
    }
  };

  const unreadCount = notifications.filter(
    (item) => !item.is_read
  ).length;

  const getIcon = (type) => {
    if (type === "OUT_OF_STOCK") {
      return <AlertTriangle size={21} />;
    }

    if (type === "LOW_STOCK") {
      return <Package size={21} />;
    }

    return <Bell size={21} />;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="page-content notifications-page">
      <div className="notifications-header">
        <div>
          <h1>{t("Notifications")}</h1>
          <p>{t("Stay updated with your shop activities.")}</p>
        </div>

        <div className="notification-actions">
          <button
            className="refresh-btn"
            onClick={loadNotifications}
            disabled={loading}
          >
            <RefreshCw size={17} />
            {t("Refresh")}
          </button>

          <button
            className="mark-all-btn"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            <CheckCheck size={17} />
            {t("Mark all as read")}
          </button>
        </div>
      </div>

      <div className="notification-summary">
        <div className="notification-summary-icon">
          <Bell size={24} />
        </div>

        <div>
          <h3>
            {isMarathi
              ? `${unreadCount} न वाचलेल्या सूचना`
              : `${unreadCount} Unread Notifications`}
          </h3>
          <p>
            {isMarathi
              ? `तुमच्याकडे एकूण ${notifications.length} सूचना आहेत.`
              : `You have ${notifications.length} total notifications.`}
          </p>
        </div>
      </div>

      {error && <div className="notification-error">{error}</div>}
      {success && <div className="notification-success">{success}</div>}

      <div className="notification-list">
        {loading ? (
          <p className="notification-empty">{t("Loading notifications...")}</p>
        ) : notifications.length === 0 ? (
          <div className="notification-empty">
            <Bell size={35} />
            <h3>{t("No notifications yet")}</h3>
            <p>{t("Your shop alerts will appear here.")}</p>
          </div>
        ) : (
          notifications.map((item) => (
            <div
              className={`notification-item ${
                item.is_read ? "read" : "unread"
              }`}
              key={item.id}
            >
              <div className="notification-item-icon">
                {getIcon(item.notification_type)}
              </div>

              <div className="notification-item-content">
                <div className="notification-item-title">
                  <h3>{item.title}</h3>
                  {!item.is_read && (
                    <span className="unread-dot"></span>
                  )}
                </div>

                <p>{item.message}</p>

                <span className="notification-date">
                  {formatDate(item.created_at)}
                </span>
              </div>

              {!item.is_read && (
                <button
                  className="mark-read-btn"
                  onClick={() => markAsRead(item.id)}
                >
                  {t("Mark as read")}
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Notifications;
