
import "./Purchases.css";
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import api from "../../services/api";
import { useAppSettings } from "../../context/AppSettingsContext";

function Purchases() {
  const { t } = useAppSettings();

  const [products, setProducts] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [supplier, setSupplier] = useState("");
  const [invoice, setInvoice] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const [productResponse, purchaseResponse] = await Promise.all([
        api.get("/products/"),
        api.get("/purchases/")
      ]);

      setProducts(
        Array.isArray(productResponse.data)
          ? productResponse.data
          : productResponse.data.results || []
      );

      setPurchases(
        Array.isArray(purchaseResponse.data)
          ? purchaseResponse.data
          : purchaseResponse.data.results || []
      );

      setError("");
    } catch (err) {
      console.error(err);
      setError(t("Unable to load purchase data."));
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addPurchase = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/purchases/", {
        supplier_name: supplier,
        invoice_number: invoice,
        purchase_date: new Date().toISOString().slice(0, 10),
        items: [
          {
            product: Number(productId),
            quantity: Number(quantity),
            purchase_price: Number(price)
          }
        ]
      });

      setSupplier("");
      setInvoice("");
      setProductId("");
      setQuantity(1);
      setPrice("");

      await loadData();
    } catch (err) {
      console.error(err);
      setError(t("Purchase could not be saved. Check the backend API."));
    }
  };

  return (
    <div className="page-content">
      <h1>{t("Purchases")}</h1>
      <p>{t("Record products purchased from suppliers.")}</p>

      {error && <p className="error-message">{error}</p>}

      <form className="product-form" onSubmit={addPurchase}>
        <input
          placeholder={t("Supplier Name")}
          value={supplier}
          onChange={(e) => setSupplier(e.target.value)}
          required
        />

        <input
          placeholder={t("Invoice Number")}
          value={invoice}
          onChange={(e) => setInvoice(e.target.value)}
          required
        />

        <select
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          required
        >
          <option value="">{t("Select Product")}</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          placeholder={t("Quantity")}
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />

        <input
          type="number"
          min="0.01"
          step="0.01"
          placeholder={t("Purchase Price")}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <button type="submit">
          <Plus size={16} /> {t("Add Purchase")}
        </button>
      </form>

      <h2>{t("Purchase History")}</h2>

      <div className="table-container">
        <table className="products-table">
          <thead>
            <tr>
              <th>{t("Invoice")}</th>
              <th>{t("Supplier")}</th>
              <th>{t("Date")}</th>
              <th>{t("Total Amount")}</th>
            </tr>
          </thead>

          <tbody>
            {purchases.map((purchase) => (
              <tr key={purchase.id}>
                <td>{purchase.invoice_number}</td>
                <td>{purchase.supplier_name}</td>
                <td>{purchase.purchase_date}</td>
                <td>₹{purchase.total_amount}</td>
              </tr>
            ))}

            {purchases.length === 0 && (
              <tr>
                <td colSpan="4">{t("No purchases found.")}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Purchases;
