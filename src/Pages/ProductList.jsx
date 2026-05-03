import { useProducts } from "../Context/ProductContext";
import ProductCard from "../Components/ProductCard";

function ProductList() {
  const { products, loading, error, searchTerm, setSearchTerm } = useProducts();

  return (
    <div style={styles.container}>

      {/* Page Header */}
      <div style={styles.header}>
        <h1 style={styles.heading}>🛍️ All Products</h1>
        <p style={styles.subheading}>
          {products.length} products found
        </p>
      </div>

      {/* Search Bar */}
      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="🔍 Search products by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        {/* Clear search button — only shows when user has typed something */}
        {searchTerm && (
          <button
            style={styles.clearBtn}
            onClick={() => setSearchTerm("")}
          >
            ✕
          </button>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <div style={styles.centered}>
          <div style={styles.spinner}></div>
          <p style={styles.loadingText}>Loading products...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div style={styles.errorBox}>
          ⚠️ {error}
        </div>
      )}

      {/* No Results Found */}
      {!loading && !error && products.length === 0 && (
        <div style={styles.centered}>
          <p style={styles.noResults}>
            😕 No products found for "<strong>{searchTerm}</strong>"
          </p>
        </div>
      )}

      {/* Products Grid */}
      {!loading && !error && products.length > 0 && (
        <div style={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

    </div>
  );
}

const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "30px 20px",
  },
  header: {
    marginBottom: "20px",
    textAlign: "center",
  },
  heading: {
    fontSize: "32px",
    color: "#1a1a2e",
    marginBottom: "6px",
  },
  subheading: {
    color: "#888",
    fontSize: "15px",
  },
  // Search Bar
  searchContainer: {
    position: "relative",
    maxWidth: "500px",
    margin: "0 auto 30px auto",
  },
  searchInput: {
    width: "100%",
    padding: "14px 45px 14px 16px",
    borderRadius: "10px",
    border: "2px solid #e0e0e0",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border 0.2s",
  },
  clearBtn: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    fontSize: "18px",
    cursor: "pointer",
    color: "#888",
  },
  // Products Grid
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "24px",
  },
  // Loading
  centered: {
    textAlign: "center",
    padding: "60px 0",
  },
  spinner: {
    width: "50px",
    height: "50px",
    border: "5px solid #f0f0f0",
    borderTop: "5px solid #e94560",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
    margin: "0 auto 16px auto",
  },
  loadingText: {
    color: "#888",
    fontSize: "16px",
  },
  // Error
  errorBox: {
    backgroundColor: "#ffe0e0",
    color: "#cc0000",
    padding: "16px",
    borderRadius: "10px",
    textAlign: "center",
    fontSize: "15px",
    maxWidth: "500px",
    margin: "0 auto",
  },
  // No Results
  noResults: {
    color: "#888",
    fontSize: "18px",
  },
};

export default ProductList;