
import { useEffect, useState } from "react";
import {
  IndianRupee,
  ShoppingCart,
  TrendingUp,
  Package,
  Boxes,
  AlertTriangle,
  RefreshCw
} from "lucide-react";
import api from "../../services/api";
import { useAppSettings } from "../../context/AppSettingsContext";
import "./Reports.css";

function Reports() {
  const { t } = useAppSettings();

  const [summary, setSummary] = useState({});
  const [dailySales, setDailySales] = useState([]);
  const [monthlySales, setMonthlySales] = useState([]);
  const [stockReport, setStockReport] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const formatCurrency = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2
    })}`;

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/reports/");

      setSummary(response.data.summary || {});
      setDailySales(response.data.daily_sales || []);
      setMonthlySales(response.data.monthly_sales || []);
      setStockReport(response.data.stock_report || []);
    } catch (err) {
      console.error("Reports error:", err);
      setError(t("Unable to load reports. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  if (loading) {
    return (
      <div className="page-content">
        {t("Loading reports...")}
      </div>
    );
  }

  const maxDailySales = Math.max(
    ...dailySales.map((item) => Number(item.total || 0)),
    1
  );

  const maxMonthlySales = Math.max(
    ...monthlySales.map((item) => Number(item.total || 0)),
    1
  );

  return (
    <div className="page-content reports-page">
      <div className="reports-header">
        <div>
          <h1>{t("Business Reports")}</h1>
          <p>
            {t("Track your sales, purchases, profit and inventory.")}
          </p>
        </div>

        <button className="refresh-btn" onClick={fetchReports}>
          <RefreshCw size={16} />
          {t("Refresh")}
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {/* Main Business Statistics */}
      <div className="stats-grid reports-stats">
        <div className="stat-card">
          <IndianRupee size={24} />
          <h3>{t("Total Sales")}</h3>
          <h2>{formatCurrency(summary.total_sales)}</h2>
        </div>

        <div className="stat-card">
          <ShoppingCart size={24} />
          <h3>{t("Total Purchases")}</h3>
          <h2>{formatCurrency(summary.total_purchases)}</h2>
        </div>

        <div className="stat-card">
          <TrendingUp size={24} />
          <h3>{t("Estimated Profit")}</h3>
          <h2>{formatCurrency(summary.estimated_profit)}</h2>
        </div>

        <div className="stat-card">
          <IndianRupee size={24} />
          <h3>{t("Today's Sales")}</h3>
          <h2>{formatCurrency(summary.today_sales)}</h2>
        </div>
      </div>

      {/* Inventory Statistics */}
      <h2 className="reports-section-title">
        {t("Inventory Overview")}
      </h2>

      <div className="stats-grid reports-stats">
        <div className="stat-card">
          <Package size={24} />
          <h3>{t("Total Products")}</h3>
          <h2>{summary.total_products || 0}</h2>
        </div>

        <div className="stat-card">
          <Boxes size={24} />
          <h3>{t("Total Stock Units")}</h3>
          <h2>{summary.total_stock || 0}</h2>
        </div>

        <div className="stat-card">
          <AlertTriangle size={24} />
          <h3>{t("Low Stock")}</h3>
          <h2>{summary.low_stock || 0}</h2>
        </div>

        <div className="stat-card">
          <IndianRupee size={24} />
          <h3>{t("Inventory Value")}</h3>
          <h2>{formatCurrency(summary.inventory_value)}</h2>
        </div>
      </div>

      <div className="reports-extra-stats">
        <div>
          <span>{t("Monthly Sales")}</span>
          <strong>{formatCurrency(summary.monthly_sales)}</strong>
        </div>

        <div>
          <span>{t("Out of Stock Products")}</span>
          <strong>{summary.out_of_stock || 0}</strong>
        </div>
      </div>

      {/* Daily Sales */}
      <div className="report-panel">
        <h2>{t("Daily Sales – Last 7 Days")}</h2>

        {dailySales.length === 0 ? (
          <p className="empty-report">
            {t("No sales recorded yet.")}
          </p>
        ) : (
          <div className="sales-chart">
            {dailySales.map((item) => (
              <div className="sales-bar-item" key={item.date}>
                <strong>{formatCurrency(item.total)}</strong>

                <div className="sales-bar-track">
                  <div
                    className="sales-bar"
                    style={{
                      height: `${Math.max(
                        (Number(item.total || 0) / maxDailySales) * 100,
                        3
                      )}%`
                    }}
                  />
                </div>

                <span>
                  {new Date(
                    item.date + "T00:00:00"
                  ).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short"
                  })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Monthly Sales */}
      <div className="report-panel">
        <h2>{t("Monthly Sales")}</h2>

        {monthlySales.length === 0 ? (
          <p className="empty-report">
            {t("No monthly sales available.")}
          </p>
        ) : (
          <div className="monthly-sales-list">
            {monthlySales.map((item) => (
              <div className="monthly-sales-item" key={item.month}>
                <span>{item.month}</span>

                <div className="monthly-bar-track">
                  <div
                    className="monthly-bar"
                    style={{
                      width: `${(Number(item.total || 0) / maxMonthlySales) * 100}%`
                    }}
                  />
                </div>

                <strong>{formatCurrency(item.total)}</strong>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Stock Report */}
      <div className="report-panel">
        <h2>{t("Product Stock Report")}</h2>

        <div className="table-container">
          <table className="products-table">
            <thead>
              <tr>
                <th>{t("Product")}</th>
                <th>{t("SKU")}</th>
                <th>{t("Current Stock")}</th>
                <th>{t("Minimum Stock")}</th>
                <th>{t("Stock Value")}</th>
                <th>{t("Status")}</th>
              </tr>
            </thead>

            <tbody>
              {stockReport.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    {t("No products available.")}
                  </td>
                </tr>
              ) : (
                stockReport.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.sku}</td>
                    <td>{product.current_stock}</td>
                    <td>{product.minimum_stock}</td>
                    <td>{formatCurrency(product.stock_value)}</td>

                    <td>
                      <span
                        className={`report-status ${
                          product.status === "In Stock"
                            ? "status-in-stock"
                            : product.status === "Low Stock"
                            ? "status-low-stock"
                            : "status-out-stock"
                        }`}
                      >
                        {t(product.status)}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reports;
