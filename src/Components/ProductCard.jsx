import { useNavigate } from "react-router-dom";
import { useProducts } from "../Context/ProductContext";
import { useState } from "react";

function ProductCard({ product }) {
  const { deleteProduct } = useProducts();
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  // Handle delete confirmation
  const handleDelete = () => {
    deleteProduct(product.id);
    setShowConfirm(false);
  };

  return (
    <div style={styles.card}>

      {/* Product Image */}
      <img
  src={product.thumbnail}
  alt={product.title}
  style={styles.image}
  onClick={() => navigate(`/product/${product.id}`)}
  onError={(e) => {
    e.target.onerror = null;
    e.target.src = `https://picsum.photos/seed/${product.id}/300/200`;
  }}

/>

      {/* Product Info */}
      <div style={styles.info}>
        <h3
          style={styles.title}
          onClick={() => navigate(`/product/${product.id}`)}
        >
          {product.title}
        </h3>
        <p style={styles.price}>${product.price}</p>
        <p style={styles.category}>📦 {product.category}</p>
      </div>

      {/* Action Buttons */}
      <div style={styles.buttons}>
        <button
          style={styles.editBtn}
          onClick={() => navigate(`/edit/${product.id}`)}
        >
          ✏️ Edit
        </button>
        <button
          style={styles.deleteBtn}
          onClick={() => setShowConfirm(true)}
        >
          🗑️ Delete
        </button>
      </div>

      {/* Confirmation Popup */}
      {showConfirm && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <p style={styles.modalText}>
              Are you sure you want to delete <br />
              <strong>{product.title}</strong>?
            </p>
            <div style={styles.modalButtons}>
              <button style={styles.confirmBtn} onClick={handleDelete}>
                Yes, Delete
              </button>
              <button
                style={styles.cancelBtn}
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    transition: "transform 0.2s",
    cursor: "pointer",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  info: {
    padding: "12px",
    flexGrow: 1,
  },
  title: {
    fontSize: "16px",
    fontWeight: "bold",
    marginBottom: "6px",
    color: "#1a1a2e",
    cursor: "pointer",
  },
  price: {
    fontSize: "18px",
    color: "#e94560",
    fontWeight: "bold",
    marginBottom: "4px",
  },
  category: {
    fontSize: "13px",
    color: "#888",
  },
  buttons: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 12px",
    borderTop: "1px solid #f0f0f0",
  },
  editBtn: {
    backgroundColor: "#1a1a2e",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  },
  deleteBtn: {
    backgroundColor: "#e94560",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  },
  // Confirmation Modal styles
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  modal: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    textAlign: "center",
    width: "320px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
  modalText: {
    fontSize: "16px",
    marginBottom: "20px",
    lineHeight: "1.6",
    color: "#333",
  },
  modalButtons: {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
  },
  confirmBtn: {
    backgroundColor: "#e94560",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  cancelBtn: {
    backgroundColor: "#1a1a2e",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default ProductCard;