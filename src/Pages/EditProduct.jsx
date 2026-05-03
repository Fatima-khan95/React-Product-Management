import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProducts } from "../Context/ProductContext";
import axios from "axios";

function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { updateProduct, products } = useProducts(); 

    // Form state
    const [formData, setFormData] = useState({
        title: "",
        price: "",
        description: "",
        category: "",
        brand: "",
        stock: "",
        discountPercentage: "",
        thumbnail: "",
    });

    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);
    const [successMsg, setSuccessMsg] = useState("");
    const [fetchError, setFetchError] = useState(null);

    // Fetch existing product data and pre-fill the form
    // Get products from context too
    useEffect(() => {
    const loadProduct = async () => {
        setLoading(true);

        // ✅ Check local context state FIRST
        const localProduct = products.find(
            (p) => String(p.id) === String(id)
        );

        if (localProduct) {
            setFormData({
                title: localProduct.title || "",
                price: localProduct.price || "",
                description: localProduct.description || "",
                category: localProduct.category || "",
                brand: localProduct.brand || "",
                stock: localProduct.stock || "",
                discountPercentage: localProduct.discountPercentage || "",
                thumbnail: localProduct.thumbnail || "",
            });
            setLoading(false);
            return; // ✅ Stop — no need to call API
        }

        // Only call API if not found locally
        try {
            const res = await axios.get(`https://dummyjson.com/products/${id}`);
            const p = res.data;
            setFormData({
                title: p.title || "",
                price: p.price || "",
                description: p.description || "",
                category: p.category || "",
                brand: p.brand || "",
                stock: p.stock || "",
                discountPercentage: p.discountPercentage || "",
                thumbnail: p.thumbnail || "",
            });
        } catch (err) {
            setFetchError("Failed to load product data.");
        } finally {
            setLoading(false);
        }
    };

    if (products.length > 0) loadProduct(); // ✅ Wait until products are loaded
}, [id, products]);
    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    // Validate form
    const validate = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = "Title is required";
        if (!formData.price || isNaN(formData.price)) newErrors.price = "Valid price is required";
        if (!formData.description.trim()) newErrors.description = "Description is required";
        if (!formData.category.trim()) newErrors.category = "Category is required";
        if (!formData.brand.trim()) newErrors.brand = "Brand is required";
        if (!formData.stock || isNaN(formData.stock)) newErrors.stock = "Valid stock is required";
        return newErrors;
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setSubmitting(true);
        try {
            await updateProduct(Number(id), {
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock),
                discountPercentage: Number(formData.discountPercentage) || 0,
            });

            setSuccessMsg("✅ Product updated successfully!");

            // Redirect to product details after 1.5 seconds
            setTimeout(() => navigate(`/product/${id}`), 1500);
        } catch (err) {
            setErrors({ submit: "Failed to update product. Try again." });
        } finally {
            setSubmitting(false);
        }
    };

    // Loading State
    if (loading) {
        return (
            <div style={styles.centered}>
                <div style={styles.spinner}></div>
                <p style={styles.loadingText}>Loading product data...</p>
            </div>
        );
    }

    // Fetch Error State
    if (fetchError) {
        return (
            <div style={styles.centered}>
                <p style={styles.errorMsg}>⚠️ {fetchError}</p>
                <button style={styles.backBtn} onClick={() => navigate("/")}>
                    ← Go Back Home
                </button>
            </div>
        );
    }

    return (
        <div style={styles.container}>

            {/* Header */}
            <div style={styles.header}>
                <button style={styles.backBtn} onClick={() => navigate(-1)}>
                    ← Back
                </button>
                <h1 style={styles.heading}>✏️ Edit Product</h1>
            </div>

            {/* Success Message */}
            {successMsg && (
                <div style={styles.successBox}>
                    {successMsg}
                </div>
            )}

            {/* Submit Error */}
            {errors.submit && (
                <div style={styles.errorBox}>
                    ⚠️ {errors.submit}
                </div>
            )}

            {/* Form */}
            <div style={styles.card}>
                <form onSubmit={handleSubmit} style={styles.form}>

                    {/* Title */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Product Title *</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g. iPhone 15 Pro"
                            style={{
                                ...styles.input,
                                borderColor: errors.title ? "#e94560" : "#e0e0e0",
                            }}
                        />
                        {errors.title && <p style={styles.errorText}>{errors.title}</p>}
                    </div>

                    {/* Price & Discount */}
                    <div style={styles.row}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Price ($) *</label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="e.g. 999"
                                style={{
                                    ...styles.input,
                                    borderColor: errors.price ? "#e94560" : "#e0e0e0",
                                }}
                            />
                            {errors.price && <p style={styles.errorText}>{errors.price}</p>}
                        </div>

                        <div style={styles.formGroup}>
                            <label style={styles.label}>Discount (%)</label>
                            <input
                                type="number"
                                name="discountPercentage"
                                value={formData.discountPercentage}
                                onChange={handleChange}
                                placeholder="e.g. 10"
                                style={styles.input}
                            />
                        </div>
                    </div>

                    {/* Category & Brand */}
                    <div style={styles.row}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Category *</label>
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                placeholder="e.g. smartphones"
                                style={{
                                    ...styles.input,
                                    borderColor: errors.category ? "#e94560" : "#e0e0e0",
                                }}
                            />
                            {errors.category && (
                                <p style={styles.errorText}>{errors.category}</p>
                            )}
                        </div>

                        <div style={styles.formGroup}>
                            <label style={styles.label}>Brand *</label>
                            <input
                                type="text"
                                name="brand"
                                value={formData.brand}
                                onChange={handleChange}
                                placeholder="e.g. Apple"
                                style={{
                                    ...styles.input,
                                    borderColor: errors.brand ? "#e94560" : "#e0e0e0",
                                }}
                            />
                            {errors.brand && <p style={styles.errorText}>{errors.brand}</p>}
                        </div>
                    </div>

                    {/* Stock */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Stock *</label>
                        <input
                            type="number"
                            name="stock"
                            value={formData.stock}
                            onChange={handleChange}
                            placeholder="e.g. 50"
                            style={{
                                ...styles.input,
                                borderColor: errors.stock ? "#e94560" : "#e0e0e0",
                            }}
                        />
                        {errors.stock && <p style={styles.errorText}>{errors.stock}</p>}
                    </div>

                    {/* Image URL */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Image URL</label>
                        <input
                            type="text"
                            name="thumbnail"
                            value={formData.thumbnail}
                            onChange={handleChange}
                            placeholder="Paste an image URL or leave empty"
                            style={styles.input}
                        />
                        {formData.thumbnail && (
                            <img
                                src={formData.thumbnail}
                                alt="Preview"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = `https://picsum.photos/seed/edit/300/200`;
                                }}
                                style={{
                                    width: "100%",
                                    height: "180px",
                                    objectFit: "cover",
                                    borderRadius: "8px",
                                    marginTop: "8px",
                                    border: "2px solid #e0e0e0",
                                }}
                            />
                        )}
                    </div>

                    {/* Description */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Description *</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Write a detailed product description..."
                            rows={4}
                            style={{
                                ...styles.input,
                                ...styles.textarea,
                                borderColor: errors.description ? "#e94560" : "#e0e0e0",
                            }}
                        />
                        {errors.description && (
                            <p style={styles.errorText}>{errors.description}</p>
                        )}
                    </div>

                    {/* Buttons Row */}
                    <div style={styles.buttonsRow}>
                        <button
                            type="submit"
                            style={{
                                ...styles.submitBtn,
                                opacity: submitting ? 0.7 : 1,
                                cursor: submitting ? "not-allowed" : "pointer",
                            }}
                            disabled={submitting}
                        >
                            {submitting ? "Saving Changes..." : "💾 Save Changes"}
                        </button>

                        <button
                            type="button"
                            style={styles.cancelBtn}
                            onClick={() => navigate(-1)}
                        >
                            Cancel
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

const styles = {
    container: {
        maxWidth: "750px",
        margin: "0 auto",
        padding: "30px 20px",
    },
    centered: {
        textAlign: "center",
        padding: "80px 20px",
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
    errorMsg: {
        color: "#cc0000",
        fontSize: "18px",
        marginBottom: "20px",
    },
    header: {
        display: "flex",
        alignItems: "center",
        gap: "16px",
        marginBottom: "24px",
    },
    backBtn: {
        backgroundColor: "#1a1a2e",
        color: "white",
        border: "none",
        padding: "10px 18px",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "14px",
    },
    heading: {
        fontSize: "26px",
        color: "#1a1a2e",
    },
    successBox: {
        backgroundColor: "#e0f7e9",
        color: "#2e7d32",
        padding: "14px",
        borderRadius: "10px",
        marginBottom: "20px",
        textAlign: "center",
        fontWeight: "bold",
        fontSize: "15px",
    },
    errorBox: {
        backgroundColor: "#ffe0e0",
        color: "#cc0000",
        padding: "14px",
        borderRadius: "10px",
        marginBottom: "20px",
        textAlign: "center",
        fontSize: "15px",
    },
    card: {
        backgroundColor: "white",
        borderRadius: "16px",
        padding: "32px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "20px",
    },
    row: {
        display: "flex",
        gap: "16px",
        flexWrap: "wrap",
    },
    formGroup: {
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        flex: 1,
        minWidth: "200px",
    },
    label: {
        fontSize: "14px",
        fontWeight: "bold",
        color: "#1a1a2e",
    },
    input: {
        padding: "12px 14px",
        borderRadius: "8px",
        border: "2px solid #e0e0e0",
        fontSize: "15px",
        outline: "none",
        width: "100%",
        boxSizing: "border-box",
        transition: "border 0.2s",
    },
    textarea: {
        resize: "vertical",
        fontFamily: "inherit",
    },
    errorText: {
        color: "#e94560",
        fontSize: "13px",
        marginTop: "2px",
    },
    buttonsRow: {
        display: "flex",
        gap: "12px",
        marginTop: "8px",
    },
    submitBtn: {
        backgroundColor: "#e94560",
        color: "white",
        border: "none",
        padding: "14px 28px",
        borderRadius: "10px",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer",
        flex: 1,
        transition: "opacity 0.2s",
    },
    cancelBtn: {
        backgroundColor: "#f0f0f0",
        color: "#333",
        border: "none",
        padding: "14px 28px",
        borderRadius: "10px",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer",
    },
};

export default EditProduct;