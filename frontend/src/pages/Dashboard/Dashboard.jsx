
import {
  Package,
  Warehouse,
  ShoppingCart,
  AlertTriangle,
} from "lucide-react";
import { useAppSettings } from "../../context/AppSettingsContext";

function Dashboard({ products }) {
  const { t } = useAppSettings();

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + Number(product.current_stock || 0),
    0
  );

  const lowStockProducts = products.filter(
    (product) =>
      Number(product.current_stock) <= Number(product.minimum_stock)
  ).length;

  const stats = [
    {
      title: "Total Products",
      value: totalProducts,
      icon: Package,
      color: "#2563eb",
    },
    {
      title: "Total Stock",
      value: totalStock,
      icon: Warehouse,
      color: "#16a34a",
    },
    {
      title: "Today's Sales",
      value: 0,
      icon: ShoppingCart,
      color: "#9333ea",
    },
    {
      title: "Low Stock",
      value: lowStockProducts,
      icon: AlertTriangle,
      color: "#ea580c",
    },
  ];

  return (
    <div className="dashboard-content">
      <h2>{t("Business Overview")}</h2>
      <p>{t("Welcome to your SmartBiz dashboard.")}</p>

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div
                className="stat-icon"
                style={{ color: stat.color }}
              >
                <Icon size={24} />
              </div>

              <p>{t(stat.title)}</p>
              <h2>{stat.value}</h2>
            </div>
          );
        })}
      </div>

      <h2 style={{ marginTop: "35px" }}>{t("Your Products")}</h2>

      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <h3>{product.name}</h3>
          <p>{t("SKU")}: {product.sku}</p>
          <p>{t("Selling Price")}: ₹{product.selling_price}</p>
          <p>{t("Available Stock")}: {product.current_stock}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
