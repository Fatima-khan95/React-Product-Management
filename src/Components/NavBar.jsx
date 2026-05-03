import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      {/* Logo / App Name */}
      <Link to="/" style={styles.logo}>
        🛍️ Product Manager
      </Link>

      {/* Navigation Links */}
      <div style={styles.links}>
        <Link to="/" style={styles.link}>
          Home
        </Link>
        <Link to="/add" style={styles.addBtn}>
          + Add Product
        </Link>
      </div>
    </nav>
  );
}

// Simple inline styles
const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 30px",
    backgroundColor: "#1a1a2e",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "white",
    textDecoration: "none",
  },
  links: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
  },
  addBtn: {
    backgroundColor: "#e94560",
    color: "white",
    padding: "8px 16px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "15px",
  },
};

export default Navbar;