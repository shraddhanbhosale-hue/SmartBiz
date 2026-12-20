
import "./Inventory.css";
import { useEffect, useState } from "react";
import {
  Search,
  AlertTriangle,
  Package,
  TrendingUp,
  TrendingDown,
  RefreshCw
} from "lucide-react";

import api from "../../services/api";
import { useAppSettings } from "../../context/AppSettingsContext";

function Inventory() {
  const { t } = useAppSettings();

  const [products, setProducts] = useState([]);
  const [movements, setMovements] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    product: "",
    movement_type: "IN",
    quantity: "",
    notes: ""
  });

  const getList = (data) => {
    return Array.isArray(data) ? data : data.results || [];
  };

  const loadInventory = async () => {
    try {
      setError("");

      const [productResponse, movementResponse] = await Promise.all([
        api.get("/products/"),
        api.get("/stock-movements/")
      ]);

      setProducts(getList(productResponse.data));
      setMovements(getList(movementResponse.data));
    } catch (err) {
      setError(t("Unable to load inventory. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const totalStock = products.reduce(
    (total, product) => total + Number(product.current_stock || 0),
    0
  );

  const lowStock = products.filter(
    (product) =>
      Number(product.current_stock) > 0 &&
      Number(product.current_stock) <= Number(product.minimum_stock)
  ).length;

  const outOfStock = products.filter(
    (product) => Number(product.current_stock) === 0
  ).length;

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.sku}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const getStatus = (product) => {
    const stock = Number(product.current_stock);
    const minimum = Number(product.minimum_stock);

    if (stock === 0) return "Out of Stock";
    if (stock <= minimum) return "Low Stock";
    return "In Stock";
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleMovement = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!form.product || !form.quantity || Number(form.quantity) <= 0) {
      setError(t("Please select a product and enter a valid quantity."));
      return;
    }

    try {
      setSaving(true);

      await api.post("/stock-movements/", {
        product: Number(form.product),
        movement_type: form.movement_type,
        quantity: Number(form.quantity),
        notes: form.notes
      });

      setSuccess(
        form.movement_type === "IN"
          ? t("Stock added successfully.")
          : t("Stock removed successfully.")
      );

      setForm({
        product: "",
        movement_type: "IN",
        quantity: "",
        notes: ""
      });

      await loadInventory();
    } catch (err) {
      const responseData = err.response?.data;

      const message =
        responseData?.quantity?.[0] ||
        responseData?.product?.[0] ||
        responseData?.detail ||
        t("Unable to update stock. Please check the entered details.");

      setError(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="inventory-page">

      <div className="inventory-header">
        <div>
          <h2>{t("Inventory Management")}</h2>
          <p>{t("Monitor and manage your available stock.")}</p>
        </div>

        <button
          className="inventory-action-button"
          onClick={loadInventory}
        >
          <RefreshCw size={15} /> {t("Refresh")}
        </button>
      </div>

      {error && <p className="inventory-message error">{t(error)}</p>}
      {success && <p className="inventory-message success">{success}</p>}

      <div className="inventory-stats">

        <div className="inventory-stat-card">
          <Package size={22} />
          <p>{t("Total Products")}</p>
          <h3>{products.length}</h3>
        </div>

        <div className="inventory-stat-card">
          <Package size={22} />
          <p>{t("Total Stock Units")}</p>
          <h3>{totalStock}</h3>
        </div>

        <div className="inventory-stat-card">
          <AlertTriangle size={22} />
          <p>{t("Low Stock Products")}</p>
          <h3>{lowStock}</h3>
        </div>

        <div className="inventory-stat-card">
          <AlertTriangle size={22} />
          <p>{t("Out of Stock")}</p>
          <h3>{outOfStock}</h3>
        </div>

      </div>

      <div className="inventory-section">
        <h3>{t("Update Stock")}</h3>
        <p className="inventory-subtitle">
          {t("Record incoming or outgoing stock.")}
        </p>

        <form className="inventory-form" onSubmit={handleMovement}>

          <div className="inventory-field">
            <label>{t("Select Product")}</label>
            <select
              name="product"
              value={form.product}
              onChange={handleChange}
              required
            >
              <option value="">{t("Choose product")}</option>

              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} ({product.sku})
                </option>
              ))}
            </select>
          </div>

          <div className="inventory-field">
            <label>{t("Movement Type")}</label>
            <select
              name="movement_type"
              value={form.movement_type}
              onChange={handleChange}
            >
              <option value="IN">{t("Stock IN")}</option>
              <option value="OUT">{t("Stock OUT")}</option>
            </select>
          </div>

          <div className="inventory-field">
            <label>{t("Quantity")}</label>
            <input
              type="number"
              name="quantity"
              min="1"
              value={form.quantity}
              onChange={handleChange}
              placeholder={t("Enter quantity")}
              required
            />
          </div>

          <div className="inventory-field">
            <label>{t("Notes")}</label>
            <input
              type="text"
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder={t("Optional notes")}
            />
          </div>

          <button
            type="submit"
            className="inventory-submit"
            disabled={saving}
          >
            {saving ? t("Updating...") : t("Update Stock")}
          </button>

        </form>
      </div>

      <div className="inventory-section">

        <div className="inventory-toolbar">
          <div>
            <h3>{t("Current Inventory")}</h3>
            <p className="inventory-subtitle">
              {t("View available stock for every product.")}
            </p>
          </div>

          <div className="inventory-search-wrapper">
            <Search size={17} />
            <input
              className="inventory-search"
              placeholder={t("Search products...")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <p>{t("Loading inventory...")}</p>
        ) : (
          <div className="inventory-table-container">
            <table className="inventory-table">
              <thead>
                <tr>
                  <th>{t("Product")}</th>
                  <th>SKU</th>
                  <th>{t("Available Stock")}</th>
                  <th>{t("Minimum Stock")}</th>
                  <th>{t("Status")}</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => {
                  const status = getStatus(product);

                  return (
                    <tr key={product.id}>
                      <td>{product.name}</td>
                      <td>{product.sku}</td>
                      <td>{product.current_stock}</td>
                      <td>{product.minimum_stock}</td>
                      <td>
                        <span
                          className={`inventory-status ${
                            status === "In Stock"
                              ? "in-stock"
                              : status === "Low Stock"
                              ? "low-stock"
                              : "out-of-stock"
                          }`}
                        >
                          {t(status)}
                        </span>
                      </td>
                    </tr>
                  );
                })}

                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan="5" className="inventory-empty">
                      {t("No products found.")}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="inventory-section">
        <h3>{t("Stock Movement History")}</h3>
        <p className="inventory-subtitle">
          {t("Track incoming and outgoing stock records.")}
        </p>

        <div className="inventory-table-container">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>{t("Product")}</th>
                <th>{t("Type")}</th>
                <th>{t("Quantity")}</th>
                <th>{t("Notes")}</th>
                <th>{t("Date")}</th>
              </tr>
            </thead>

            <tbody>
              {movements.map((movement) => (
                <tr key={movement.id}>
                  <td>
                    {movement.product_name || `Product #${movement.product}`}
                  </td>

                  <td>
                    <span
                      className={
                        movement.movement_type === "IN"
                          ? "movement-in"
                          : "movement-out"
                      }
                    >
                      {movement.movement_type === "IN" ? (
                        <><TrendingUp size={14} /> {t("Stock IN")}</>
                      ) : (
                        <><TrendingDown size={14} /> {t("Stock OUT")}</>
                      )}
                    </span>
                  </td>

                  <td>{movement.quantity}</td>
                  <td>{movement.notes || "-"}</td>
                  <td>
                    {new Date(movement.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}

              {movements.length === 0 && (
                <tr>
                  <td colSpan="5" className="inventory-empty">
                    {t("No stock movements recorded yet.")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Inventory;
