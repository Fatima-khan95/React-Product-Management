import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../Context/ProductContext";

function AddProduct() {
    const { addProduct } = useProducts();
    const navigate = useNavigate();

    // Form state — all fields in one object
    const [formData, setFormData] = useState({
        title: "",
        price: "",
        description: "",
        category: "",
        brand: "",
        stock: "",
        discountPercentage: "",
        thumbnail:"",
    });

    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [successMsg, setSuccessMsg] = useState("");

    // Handle input change — updates only the field that changed
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        // Clear error for this field as user types
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    // Validate form before submitting
    const validate = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = "Title is required";
        if (!formData.price || isNaN(formData.price)) newErrors.price = "Valid price is required";
        if (!formData.description.trim()) newErrors.description = "Description is required";
        if (!formData.category.trim()) newErrors.category = "Category is required";
        if (!formData.brand.trim()) newErrors.brand = "Brand is required";
        if (!formData.stock || isNaN(formData.stock)) newErrors.stock = "Valid stock number is required";
        return newErrors;
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent page reload

        // Run validation
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return; // Stop if there are errors
        }

        setSubmitting(true);
        try {
            await addProduct({
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock),
                discountPercentage: Number(formData.discountPercentage) || 0,
                thumbnail: formData.thumbnail || `https://picsum.photos/seed/${Date.now()}/300/200`, // ✅ new line

            });

            setSuccessMsg("✅ Product added successfully!");

            // Redirect to home after 1.5 seconds
            setTimeout(() => navigate("/"), 1500);
        } catch (err) {
            setErrors({ submit: "Failed to add product. Try again." });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div style={styles.container}>

            {/* Page Header */}
            <div style={styles.header}>
                <button style={styles.backBtn} onClick={() => navigate("/")}>
                    ← Back
                </button>
                <h1 style={styles.heading}>➕ Add New Product</h1>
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
                        <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. iPhone 15 Pro" style={styles.input} />
                    </div>

                    {/* Price & Discount */}
                    <div style={styles.row}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Price ($) *</label>
                            <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="e.g. 999" style={styles.input} />
                        </div>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Discount (%)</label>
                            <input type="number" name="discountPercentage" value={formData.discountPercentage} onChange={handleChange} placeholder="e.g. 10" style={styles.input} />
                        </div>
                    </div>

                    {/* Category & Brand */}
                    <div style={styles.row}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Category *</label>
                            <input type="text" name="category" value={formData.category} onChange={handleChange} placeholder="e.g. smartphones" style={styles.input} />
                        </div>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Brand *</label>
                            <input type="text" name="brand" value={formData.brand} onChange={handleChange} placeholder="e.g. Apple" style={styles.input} />
                        </div>
                    </div>

                    {/* Stock */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Stock *</label>
                        <input type="number" name="stock" value={formData.stock} onChange={handleChange} placeholder="e.g. 50" style={styles.input} />
                    </div>

                    {/* ✅ Image URL — just like any other field */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Image URL</label>
                        <input
                            type="text"
                            name="thumbnail"
                            value={formData.thumbnail}
                            onChange={handleChange}
                            placeholder="e.g. https://picsum.photos/300/200"
                            style={styles.input}
                        />
                    </div>

                    {/* Description */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Description *</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Write a detailed product description..." rows={4} style={{ ...styles.input, ...styles.textarea }} />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        style={{
                            ...styles.submitBtn,
                            opacity: submitting ? 0.7 : 1,
                            cursor: submitting ? "not-allowed" : "pointer",
                        }}
                        disabled={submitting}
                    >
                        {submitting ? "Adding Product..." : "➕ Add Product"}
                    </button>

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
    // Success & Error boxes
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
    // Form Card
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
    // Side by side row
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
        transition: "border 0.2s",
        width: "100%",
        boxSizing: "border-box",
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
    submitBtn: {
        backgroundColor: "#e94560",
        color: "white",
        border: "none",
        padding: "14px",
        borderRadius: "10px",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer",
        marginTop: "8px",
        transition: "opacity 0.2s",
    },
};

export default AddProduct;