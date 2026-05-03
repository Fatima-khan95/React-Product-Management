import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/NavBar";
import ProductList from "./Pages/ProductList";
import ProductDetails from "./Pages/ProductDetails";
import AddProduct from "./Pages/AddProduct";
import EditProduct from "./Pages/EditProduct";

function App() {
  return (
    <div>
      {/* Navbar shows on every page */}
      <Navbar />

      {/* Define all routes here */}
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/add" element={<AddProduct />} />
        <Route path="/edit/:id" element={<EditProduct />} />
      </Routes>
    </div>
  );
}

export default App;