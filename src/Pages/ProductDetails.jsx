import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../Context/ProductContext";
import axios from "axios";

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products } = useProducts(); // ✅ Get local products from context

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadProduct = async () => {
            setLoading(true);

            // ✅ Check local context state FIRST
            const localProduct = products.find(
                (p) => String(p.id) === String(id)
            );

            if (localProduct) {
                setProduct(localProduct);
                setLoading(false);
                return; // ✅ Stop — found it locally
            }

            // Only call API if not found locally
            try {
                const res = await axios.get(`https://dummyjson.com/products/${id}`);
                setProduct(res.data);
            } catch (err) {
                setError("Product not found!");
            } finally {
                setLoading(false);
            }
        };

        if (products.length > 0) loadProduct(); // ✅ Wait until products are loaded
    }, [id, products]);

    if (loading) {
        return (
            <div style={styles.centered}>
                <div style={styles.spinner}></div>
                <p style={styles.loadingText}>Loading product details...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div style={styles.centered}>
                <p style={styles.errorText}>⚠️ {error}</p>
                <button style={styles.backBtn} onClick={() => navigate("/")}>
                    ← Go Back Home
                </button>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <button style={styles.backBtn} onClick={() => navigate(-1)}>
                ← Back
            </button>

            <div style={styles.card}>
                {/* Left Side - Image */}
                <div style={styles.imageSection}>
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        style={styles.mainImage}
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = `https://picsum.photos/seed/${product.id}/400/300`;
                        }}
                    />
                    <div style={styles.thumbnails}>
                        {product.images?.slice(0, 4).map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt={`img-${index}`}
                                style={styles.thumbImg}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = `https://picsum.photos/seed/${product.id}${index}/70/70`;
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Right Side - Details */}
                <div style={styles.details}>
                    <span style={styles.badge}>📦 {product.category}</span>
                    <h1 style={styles.title}>{product.title}</h1>
                    <p style={styles.brand}>🏷️ Brand: <strong>{product.brand}</strong></p>

                    <div style={styles.priceRow}>
                        <span style={styles.price}>${product.price}</span>
                        <span style={styles.discount}>
                            🔥 {product.discountPercentage}% OFF
                        </span>
                    </div>

                    <div style={styles.ratingRow}>
                        <span style={styles.stars}>
                            {"⭐".repeat(Math.round(product.rating))}
                        </span>
                        <span style={styles.ratingText}>{product.rating} / 5</span>
                    </div>

                    <p style={styles.stock}>
                        {product.stock > 0 ? (
                            <span style={styles.inStock}>✅ In Stock ({product.stock} left)</span>
                        ) : (
                            <span style={styles.outOfStock}>❌ Out of Stock</span>
                        )}
                    </p>

                    <div style={styles.descriptionBox}>
                        <h3 style={styles.descTitle}>📝 Description</h3>
                        <p style={styles.description}>{product.description}</p>
                    </div>

                    <div style={styles.actionButtons}>
                        <button
                            style={styles.editBtn}
                            onClick={() => navigate(`/edit/${product.id}`)}
                        >
                            ✏️ Edit Product
                        </button>
                        <button
                            style={styles.homeBtn}
                            onClick={() => navigate("/")}
                        >
                            🏠 Back to Home
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: { maxWidth: "1100px", margin: "0 auto", padding: "30px 20px" },
    centered: { textAlign: "center", padding: "80px 20px" },
    spinner: {
        width: "50px", height: "50px",
        border: "5px solid #f0f0f0", borderTop: "5px solid #e94560",
        borderRadius: "50%", animation: "spin 0.8s linear infinite",
        margin: "0 auto 16px auto",
    },
    loadingText: { color: "#888", fontSize: "16px" },
    errorText: { color: "#cc0000", fontSize: "18px", marginBottom: "20px" },
    backBtn: {
        backgroundColor: "#1a1a2e", color: "white", border: "none",
        padding: "10px 20px", borderRadius: "8px", cursor: "pointer",
        fontSize: "15px", marginBottom: "24px", display: "inline-block",
    },
    card: {
        display: "flex", gap: "40px", backgroundColor: "white",
        borderRadius: "16px", padding: "30px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)", flexWrap: "wrap",
    },
    imageSection: { flex: "1", minWidth: "280px" },
    mainImage: {
        width: "100%", height: "320px", objectFit: "cover",
        borderRadius: "12px", marginBottom: "12px",
    },
    thumbnails: { display: "flex", gap: "8px", flexWrap: "wrap" },
    thumbImg: {
        width: "70px", height: "70px", objectFit: "cover",
        borderRadius: "8px", border: "2px solid #eee", cursor: "pointer",
    },
    details: {
        flex: "1.5", minWidth: "280px",
        display: "flex", flexDirection: "column", gap: "14px",
    },
    badge: {
        backgroundColor: "#f0f0f0", color: "#555", padding: "4px 12px",
        borderRadius: "20px", fontSize: "13px", display: "inline-block", width: "fit-content",
    },
    title: { fontSize: "26px", color: "#1a1a2e", fontWeight: "bold" },
    brand: { fontSize: "15px", color: "#555" },
    priceRow: { display: "flex", alignItems: "center", gap: "16px" },
    price: { fontSize: "28px", fontWeight: "bold", color: "#e94560" },
    discount: {
        backgroundColor: "#fff0f3", color: "#e94560",
        padding: "4px 10px", borderRadius: "8px", fontSize: "14px", fontWeight: "bold",
    },
    ratingRow: { display: "flex", alignItems: "center", gap: "10px" },
    stars: { fontSize: "18px" },
    ratingText: { color: "#888", fontSize: "15px" },
    stock: { fontSize: "15px" },
    inStock: { color: "green", fontWeight: "bold" },
    outOfStock: { color: "red", fontWeight: "bold" },
    descriptionBox: { backgroundColor: "#f9f9f9", padding: "16px", borderRadius: "10px" },
    descTitle: { fontSize: "16px", marginBottom: "8px", color: "#1a1a2e" },
    description: { color: "#555", fontSize: "15px", lineHeight: "1.7" },
    actionButtons: { display: "flex", gap: "12px", marginTop: "10px", flexWrap: "wrap" },
    editBtn: {
        backgroundColor: "#1a1a2e", color: "white", border: "none",
        padding: "12px 24px", borderRadius: "8px", cursor: "pointer",
        fontSize: "15px", fontWeight: "bold",
    },
    homeBtn: {
        backgroundColor: "#e94560", color: "white", border: "none",
        padding: "12px 24px", borderRadius: "8px", cursor: "pointer",
        fontSize: "15px", fontWeight: "bold",
    },
};

export default ProductDetails;