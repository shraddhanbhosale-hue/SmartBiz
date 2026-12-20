
import { useEffect, useState } from "react";
import {
  ShoppingCart,
  Receipt,
  RefreshCw,
  IndianRupee
} from "lucide-react";
import api from "../../services/api";
import { useAppSettings } from "../../context/AppSettingsContext";
import "./Sales.css";

function Sales() {
  const { t } = useAppSettings();

  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);

  const [customer, setCustomer] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("CASH");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadData = async () => {
    try {
      setError("");

      const [productResponse, salesResponse] = await Promise.all([
        api.get("/products/"),
        api.get("/sales/")
      ]);

      setProducts(
        Array.isArray(productResponse.data)
          ? productResponse.data
          : productResponse.data.results || []
      );

      setSales(
        Array.isArray(salesResponse.data)
          ? salesResponse.data
          : salesResponse.data.results || []
      );
    } catch (err) {
      console.error("Sales loading error:", err);
      setError(t("Unable to load sales data. Please refresh."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const selectedProduct = products.find(
    (product) => String(product.id) === productId
  );

  const totalAmount = selectedProduct
    ? Number(selectedProduct.selling_price) * Number(quantity)
    : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!selectedProduct) {
      setError(t("Please select a product."));
      return;
    }

    if (!Number.isInteger(Number(quantity)) || Number(quantity) <= 0) {
      setError(t("Please enter a valid quantity."));
      return;
    }

    if (Number(quantity) > Number(selectedProduct.current_stock)) {
      setError(t("Insufficient stock available."));
      return;
    }

    try {
      setSubmitting(true);

      await api.post("/sales/", {
        invoice_number: `INV-${Date.now()}`,
        customer_name: customer.trim(),
        payment_method: paymentMethod,
        items: [
          {
            product: Number(productId),
            quantity: Number(quantity)
          }
        ]
      });

      setSuccess(t("Sale completed successfully!"));

      setCustomer("");
      setProductId("");
      setQuantity(1);
      setPaymentMethod("CASH");

      await loadData();
    } catch (err) {
      console.error("Sale error:", err);

      const errorData = err.response?.data;

      setError(
        typeof errorData === "string"
          ? errorData
          : errorData
            ? JSON.stringify(errorData)
            : t("Unable to complete sale. Please try again.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;

  if (loading) {
    return (
      <div className="page-content sales-page">
        {t("Loading sales data...")}
      </div>
    );
  }

  return (
    <div className="page-content sales-page">

      <div className="sales-header">
        <div>
          <h1>{t("Sales & Billing")}</h1>
          <p>{t("Create customer bills and manage sales transactions.")}</p>
        </div>

        <button className="refresh-btn" onClick={loadData}>
          <RefreshCw size={16} />
          {t("Refresh")}
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="sales-overview">
        <Receipt size={25} />
        <p>{t("Total Sales Records")}</p>
        <h2>{sales.length}</h2>
      </div>

      <div className="product-form">
        <h3>
          <ShoppingCart size={20} />
          {t("Create New Sale")}
        </h3>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder={t("Customer Name (Optional)")}
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
          />

          <select
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            required
          >
            <option value="">{t("Select Product")}</option>

            {products
              .filter((product) => product.is_active !== false)
              .map((product) => (
                <option
                  key={product.id}
                  value={product.id}
                  disabled={Number(product.current_stock) <= 0}
                >
                  {product.name} — {t("Stock")}: {product.current_stock}
                </option>
              ))}
          </select>

          <input
            type="number"
            min="1"
            max={selectedProduct?.current_stock || undefined}
            placeholder={t("Quantity")}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />

          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="CASH">{t("Cash")}</option>
            <option value="UPI">UPI</option>
            <option value="CARD">{t("Card")}</option>
            <option value="OTHER">{t("Other")}</option>
          </select>

          <div className="bill-summary">
            <h3>
              <IndianRupee size={18} />
              {t("Bill Summary")}
            </h3>

            <div className="bill-detail">
              <span>{t("Product")}</span>
              <strong>{selectedProduct?.name || "-"}</strong>
            </div>

            <div className="bill-detail">
              <span>{t("Unit Price")}</span>
              <strong>
                {selectedProduct
                  ? formatCurrency(selectedProduct.selling_price)
                  : "₹0.00"}
              </strong>
            </div>

            <div className="bill-detail">
              <span>{t("Quantity")}</span>
              <strong>{quantity || 0}</strong>
            </div>

            <div className="bill-total">
              <span>{t("Total Amount")}</span>
              <strong>{formatCurrency(totalAmount)}</strong>
            </div>
          </div>

          <button type="submit" disabled={submitting}>
            {submitting ? t("Processing...") : t("Complete Sale")}
          </button>
        </form>

        {success && <p className="success-message">{success}</p>}
      </div>

      <div className="sales-history">
        <h3>{t("Recent Sales")}</h3>

        <table>
          <thead>
            <tr>
              <th>{t("Invoice")}</th>
              <th>{t("Customer")}</th>
              <th>{t("Payment")}</th>
              <th>{t("Date")}</th>
              <th>{t("Total Amount")}</th>
            </tr>
          </thead>

          <tbody>
            {sales.length === 0 ? (
              <tr>
                <td colSpan="5">{t("No sales recorded yet.")}</td>
              </tr>
            ) : (
              sales.map((sale) => (
                <tr key={sale.id}>
                  <td>{sale.invoice_number}</td>
                  <td>{sale.customer_name || t("Walk-in Customer")}</td>
                  <td>{t(sale.payment_method)}</td>
                  <td>
                    {sale.sale_date
                      ? new Date(sale.sale_date).toLocaleDateString("en-IN")
                      : "-"}
                  </td>
                  <td>{formatCurrency(sale.total_amount)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Sales;
