import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Dashboard = () => {

  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ ADMIN EMAIL
  const isAdmin = user?.email === "aboodhmx@gmail.com";

  const [products, setProducts] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    description: "",
  });

  // =========================
  // FETCH PRODUCTS
  // =========================
  const fetchProducts = async () => {
    try {

      const res = await fetch("http://localhost:5000/api/products");

      const data = await res.json();

      setProducts(data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // =========================
  // HANDLE INPUT
  // =========================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // ADD PRODUCT
  // =========================
  const addProduct = async (e) => {
    e.preventDefault();

    try {

      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {

        toast.success("Product added");

        setFormData({
          name: "",
          category: "",
          price: "",
          image: "",
          description: "",
        });

        fetchProducts();

      }

    } catch (error) {
      console.log(error);
    }
  };

  // =========================
  // UPDATE PRODUCT
  // =========================
  const updateProduct = async (id) => {

    try {

      const res = await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (res.ok) {

        toast.success("Product updated");

        setEditingId(null);

        setFormData({
          name: "",
          category: "",
          price: "",
          image: "",
          description: "",
        });

        fetchProducts();
      }

    } catch (error) {
      console.log(error);
    }
  };

  // =========================
  // DELETE PRODUCT
  // =========================
  const deleteProduct = async (id) => {
    try {

      await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });

      toast.success("Product deleted");

      fetchProducts();

    } catch (error) {
      console.log(error);
    }
  };

  // =========================
  // NOT LOGGED IN
  // =========================
  if (!user) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>Please log in to view dashboard</h2>
      </div>
    );
  }

  return (
    <div style={container}>

      <h1>Dashboard</h1>

      {/* ADMIN ONLY */}
      {isAdmin && (
        <>
          <h2 style={{ marginTop: "30px" }}>
            Admin Product Management
          </h2>

          {/* ADD / UPDATE PRODUCT FORM */}
          <form
            onSubmit={(e) => {
              if (editingId) {
                e.preventDefault();
                updateProduct(editingId);
              } else {
                addProduct(e);
              }
            }}
            style={form}
          >

            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={formData.name}
              onChange={handleChange}
              required
              style={input}
            />

            <input
              type="text"
              name="category"
              placeholder="Category (Men/Women/Kids)"
              value={formData.category}
              onChange={handleChange}
              required
              style={input}
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
              required
              style={input}
            />

            <input
              type="text"
              name="image"
              placeholder="Image URL"
              value={formData.image}
              onChange={handleChange}
              required
              style={input}
            />

            <input
              type="text"
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              style={input}
            />

            <button type="submit" style={button}>
              {editingId ? "Update Product" : "Add Product"}
            </button>

          </form>
        </>
      )}

      {/* PRODUCTS */}
      <div style={grid}>

        {products.map((product) => (
          <div key={product._id} style={card}>

            <img
              src={product.image}
              alt={product.name}
              style={img}
            />

            <h3>{product.name}</h3>

            <p>${product.price}</p>

            <p>{product.category}</p>

            {/* ADMIN ONLY */}
            {isAdmin && (
              <>
                <button
                  onClick={() => {
                    setEditingId(product._id);

                    setFormData({
                      name: product.name,
                      category: product.category,
                      price: product.price,
                      image: product.image,
                      description: product.description,
                    });
                  }}
                  style={editBtn}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteProduct(product._id)}
                  style={deleteBtn}
                >
                  Delete
                </button>
              </>
            )}

          </div>
        ))}

      </div>

      <Link to="/cart" style={cartLink}>
        Go To Cart
      </Link>

    </div>
  );
};


/* STYLES */

const container = {
  padding: "40px",
  textAlign: "center",
};

const form = {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  width: "350px",
  margin: "30px auto",
};

const input = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const button = {
  padding: "10px",
  border: "none",
  borderRadius: "8px",
  background: "#ff007a",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};

const grid = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "20px",
  marginTop: "40px",
};

const card = {
  width: "220px",
  background: "white",
  padding: "15px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
};

const img = {
  width: "100%",
  height: "150px",
  objectFit: "cover",
  borderRadius: "8px",
};

const editBtn = {
  marginTop: "10px",
  padding: "8px",
  width: "100%",
  border: "none",
  borderRadius: "8px",
  background: "#333",
  color: "white",
  cursor: "pointer",
};

const deleteBtn = {
  marginTop: "10px",
  padding: "8px",
  width: "100%",
  border: "none",
  borderRadius: "8px",
  background: "red",
  color: "white",
  cursor: "pointer",
};

const cartLink = {
  display: "inline-block",
  marginTop: "30px",
  textDecoration: "none",
  background: "#333",
  color: "white",
  padding: "10px 20px",
  borderRadius: "8px",
};

export default Dashboard;