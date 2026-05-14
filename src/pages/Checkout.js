import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Checkout({ cart, setCart }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    payment: "card"
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      toast.error("Cart is empty");
      return;
    }

    if (!form.name || !form.email || !form.address || !form.city) {
      toast.error("Please fill all fields");
      return;
    }

    const newOrder = {
      id: Date.now(),
      items: cart,
      total,
      user: form
    };

    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    localStorage.setItem(
      "orders",
      JSON.stringify([...existingOrders, newOrder])
    );

    toast.success("Order placed!");

    setCart([]);
    localStorage.removeItem("cart");

    navigate("/dashboard");
  };

  return (
    <div className="container">
      <h2 style={title}>Checkout</h2>

      <form onSubmit={handleSubmit} style={formStyle}>
        
        {/* Personal Info */}
        <div style={section}>
          <h3>Personal Info</h3>
          <div style={row}>
            <input
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              style={input}
            />
            <input
              name="email"
              placeholder="Email"
              onChange={handleChange}
              style={input}
            />
          </div>
        </div>

        {/* Delivery */}
        <div style={section}>
          <h3>Delivery Details</h3>
          <div style={row}>
            <input
              name="address"
              placeholder="Address"
              onChange={handleChange}
              style={input}
            />
            <input
              name="city"
              placeholder="City"
              onChange={handleChange}
              style={input}
            />
          </div>
        </div>

        {/* Payment */}
        <div style={section}>
          <h3>Payment Method</h3>
          <select
            name="payment"
            onChange={handleChange}
            style={inputFull}
          >
            <option value="card">Credit Card</option>
            <option value="cash">Cash on Delivery</option>
          </select>
        </div>

        {/* Total */}
        <h2 style={totalText}>Total: ${total}</h2>

        {/* Button */}
        <button type="submit" style={btn}>
          Place Order
        </button>
      </form>
    </div>
  );
}

/* 🎨 STYLES */

const title = {
  textAlign: "center",
  marginBottom: "20px"
};

const formStyle = {
  maxWidth: "600px",
  margin: "auto",
  background: "rgba(255,255,255,0.95)",
  padding: "30px",
  borderRadius: "15px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
};

const section = {
  marginBottom: "20px"
};

const row = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap"
};

const input = {
  flex: 1,
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const inputFull = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const totalText = {
  textAlign: "center",
  margin: "20px 0"
};

const btn = {
  width: "100%",
  padding: "14px",
  border: "none",
  borderRadius: "10px",
  background: "linear-gradient(90deg, #ff6a00, #ff007a)",
  color: "white",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer"
};

export default Checkout;