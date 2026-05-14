import { useState, useEffect } from "react";
import toast from "react-hot-toast";

function Products({ cart, setCart }) {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // ✅ FETCH PRODUCTS FROM BACKEND
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");

      const data = await res.json();

      setProducts(data);

    } catch (error) {
      console.log(error);
      toast.error("Failed to load products");
    }
  };

  // ✅ ADD TO CART
  const addToCart = (product) => {
    const exists = cart.find((item) => item._id === product._id);

    if (exists) {
      toast.error("Already in cart");
      return;
    }

    setCart([...cart, product]);

    toast.success(product.name + " added to cart");
  };

  // ✅ FILTER PRODUCTS
  const filteredProducts = products.filter(
    (p) => p.category === selectedCategory
  );

  return (
    <div className="container">
      <h2>Our Products</h2>

      {/* CATEGORY SELECTION */}
      {!selectedCategory && (
        <div style={categoryGrid}>

          <div
            style={categoryCard}
            onClick={() => setSelectedCategory("Men")}
          >
            <h2>Men</h2>
          </div>

          <div
            style={categoryCard}
            onClick={() => setSelectedCategory("Women")}
          >
            <h2>Women</h2>
          </div>

          <div
            style={categoryCard}
            onClick={() => setSelectedCategory("Kids")}
          >
            <h2>Kids</h2>
          </div>

        </div>
      )}

      {/* PRODUCTS */}
      {selectedCategory && (
        <>
          <button
            onClick={() => setSelectedCategory(null)}
            style={backBtn}
          >
            ← Back
          </button>

          <h3 style={{ textAlign: "center", marginTop: "10px" }}>
            {selectedCategory} Products
          </h3>

          <div style={grid}>

            {filteredProducts.map((product) => (
              <div key={product._id} style={card}>

                <img
                  src={product.image}
                  alt={product.name}
                  style={img}
                />

                <h3>{product.name}</h3>

                <p style={{ fontWeight: "bold" }}>
                  ${product.price}
                </p>

                <button
                  onClick={() => addToCart(product)}
                  style={btn}
                >
                  Add to Cart
                </button>

              </div>
            ))}

          </div>
        </>
      )}
    </div>
  );
}


/* 🎨 STYLES */

const categoryGrid = {
  display: "flex",
  justifyContent: "center",
  gap: "30px",
  marginTop: "40px",
  flexWrap: "wrap"
};

const categoryCard = {
  width: "200px",
  height: "150px",
  background: "linear-gradient(135deg, #ff6a00, #ff007a)",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "15px",
  fontSize: "22px",
  fontWeight: "bold",
  cursor: "pointer",
  boxShadow: "0 8px 20px rgba(0,0,0,0.3)"
};

const backBtn = {
  marginTop: "20px",
  padding: "8px 15px",
  border: "none",
  borderRadius: "8px",
  background: "#333",
  color: "white",
  cursor: "pointer"
};

const grid = {
  display: "flex",
  flexWrap: "wrap",
  gap: "20px",
  justifyContent: "center",
  marginTop: "20px"
};

const card = {
  width: "230px",
  padding: "15px",
  background: "white",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  textAlign: "center"
};

const img = {
  width: "100%",
  height: "150px",
  objectFit: "cover",
  borderRadius: "8px"
};

const btn = {
  marginTop: "10px",
  padding: "10px",
  border: "none",
  borderRadius: "8px",
  background: "linear-gradient(90deg, #ff6a00, #ff007a)",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold"
};

export default Products;