
import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Trash2,
  Edit,
  X,
  Package,
} from "lucide-react";

import api from "../../services/api";
import { useAppSettings } from "../../context/AppSettingsContext";
import "./Products.css";

function Products() {
  const { t } = useAppSettings();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const emptyForm = {
    name: "",
    sku: "",
    purchase_price: "",
    selling_price: "",
    current_stock: 0,
    minimum_stock: 5,
  };

  const [form, setForm] = useState(emptyForm);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get("/products/");

      const data = response.data;
      setProducts(
        Array.isArray(data) ? data : data.results || []
      );
      setError("");
    } catch (err) {
      setError(t("Unable to load products. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const openAddForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (editingId) {
        await api.patch(`/products/${editingId}/`, form);
      } else {
        await api.post("/products/", form);
      }

      closeForm();
      await loadProducts();
    } catch (err) {
      setError(
        JSON.stringify(
          err.response?.data || t("Unable to save product.")
        )
      );
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      sku: product.sku,
      purchase_price: product.purchase_price,
      selling_price: product.selling_price,
      current_stock: product.current_stock,
      minimum_stock: product.minimum_stock,
    });

    setEditingId(product.id);
    setError("");
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm(t("Are you sure you want to delete this product?"))) {
      return;
    }

    try {
      await api.delete(`/products/${id}/`);
      await loadProducts();
    } catch (err) {
      setError(
        t("Unable to delete product. It may have existing transactions.")
      );
    }
  };

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.sku} ${product.category_name || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalStock = products.reduce(
    (total, product) => total + Number(product.current_stock || 0),
    0
  );

  const lowStock = products.filter(
    (product) =>
      Number(product.current_stock) <= Number(product.minimum_stock)
  ).length;

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <h2>{t("Product Management")}</h2>
          <p>{t("Manage your products, prices and stock levels.")}</p>
        </div>

        <button className="add-product-btn" onClick={openAddForm}>
          <Plus size={18} />
          {t("Add Product")}
        </button>
      </div>

      <div className="product-stats">

        <div className="product-stat-card">
          <div className="stat-icon">
            <Package size={22} />
          </div>
          <div>
            <p>{t("Total Products")}</p>
            <h3>{products.length}</h3>
          </div>
        </div>

        <div className="product-stat-card">
          <div className="stat-icon">
            <Package size={22} />
          </div>
          <div>
            <p>{t("Total Stock")}</p>
            <h3>{totalStock}</h3>
          </div>
        </div>

        <div className="product-stat-card">
          <div className="stat-icon">
            <Package size={22} />
          </div>
          <div>
            <p>{t("Low Stock Items")}</p>
            <h3>{lowStock}</h3>
          </div>
        </div>

      </div>

      <div className="products-toolbar">
        <div className="products-search">
          <Search size={19} />
          <input
            type="text"
            placeholder={t("Search products by name, SKU or category...")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span>
          {filteredProducts.length} {t("products")}
        </span>
      </div>

      {error && (
        <div className="products-error">
          {error}
        </div>
      )}

      {showForm && (
        <div className="product-modal-overlay">
          <form className="product-modal" onSubmit={handleSubmit}>

            <div className="product-modal-header">
              <div>
                <h3>
                  {editingId ? t("Edit Product") : t("Add New Product")}
                </h3>
                <p>{t("Enter your product details below.")}</p>
              </div>

              <button
                type="button"
                className="close-modal-btn"
                onClick={closeForm}
              >
                <X size={21} />
              </button>
            </div>

            <div className="product-form-grid">

              <div className="product-field">
                <label>{t("Product Name")}</label>
                <input
                  name="name"
                  placeholder={t("Enter product name")}
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-field">
                <label>SKU</label>
                <input
                  name="sku"
                  placeholder={t("Enter SKU")}
                  value={form.sku}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-field">
                <label>{t("Purchase Price")} (₹)</label>
                <input
                  name="purchase_price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={form.purchase_price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-field">
                <label>{t("Selling Price")} (₹)</label>
                <input
                  name="selling_price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={form.selling_price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-field">
                <label>{t("Current Stock")}</label>
                <input
                  name="current_stock"
                  type="number"
                  min="0"
                  value={form.current_stock}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="product-field">
                <label>{t("Minimum Stock")}</label>
                <input
                  name="minimum_stock"
                  type="number"
                  min="0"
                  value={form.minimum_stock}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="product-form-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={closeForm}
              >
                {t("Cancel")}
              </button>

              <button type="submit" className="save-product-btn">
                {editingId ? t("Update Product") : t("Save Product")}
              </button>
            </div>

          </form>
        </div>
      )}

      <div className="products-table-card">
        <div className="products-table-heading">
          <h3>{t("All Products")}</h3>
          <p>{t("Your complete product list.")}</p>
        </div>

        <div className="products-table-wrapper">
          <table className="products-table">
            <thead>
              <tr>
                <th>{t("Product")}</th>
                <th>SKU</th>
                <th>{t("Purchase Price")}</th>
                <th>{t("Selling Price")}</th>
                <th>{t("Stock")}</th>
                <th>{t("Status")}</th>
                <th>{t("Actions")}</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="empty-products">
                    {t("Loading products...")}
                  </td>
                </tr>
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product) => {
                  const isLow =
                    Number(product.current_stock) <=
                    Number(product.minimum_stock);

                  return (
                    <tr key={product.id}>
                      <td>
                        <strong>{product.name}</strong>
                        <small>
                          {product.category_name || t("Uncategorized")}
                        </small>
                      </td>

                      <td>{product.sku}</td>
                      <td>₹{Number(product.purchase_price).toFixed(2)}</td>
                      <td>₹{Number(product.selling_price).toFixed(2)}</td>
                      <td>{product.current_stock}</td>

                      <td>
                        <span className={isLow ? "stock-low" : "stock-good"}>
                          {isLow ? t("Low Stock") : t("In Stock")}
                        </span>
                      </td>

                      <td>
                        <div className="product-actions">
                          <button
                            type="button"
                            className="edit-product-btn"
                            title={t("Edit")}
                            onClick={() => handleEdit(product)}
                          >
                            <Edit size={17} />
                          </button>

                          <button
                            type="button"
                            className="delete-product-btn"
                            title={t("Delete")}
                            onClick={() => handleDelete(product.id)}
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="empty-products">
                    {t("No products found.")}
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

export default Products;
