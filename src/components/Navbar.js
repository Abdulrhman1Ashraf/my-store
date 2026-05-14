import { NavLink, useNavigate } from "react-router-dom";
import { isAuthenticated, logoutUser } from "../utils/auth";

function Navbar({ cart }) {
  const navigate = useNavigate();

  const loggedIn = isAuthenticated();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
    window.location.reload();
  };

  return (
    <nav style={navStyle}>

      {/* Logo */}
      <NavLink to="/" style={logo}>
        🛍 Abdulrhman's Store
      </NavLink>

      {/* Links */}
      <div style={links}>

        <NavLink to="/" style={link}>
          Home
        </NavLink>

        <NavLink to="/products" style={link}>
          Products
        </NavLink>

        <NavLink to="/about" style={link}>
          About
        </NavLink>

        <NavLink to="/contact" style={link}>
          Contact
        </NavLink>

        <NavLink to="/dashboard" style={link}>
          Dashboard
        </NavLink>

        {/* Cart */}
        <NavLink to="/cart" style={link}>
          🛒 Cart
          {cart.length > 0 && (
            <span style={badge}>{cart.length}</span>
          )}
        </NavLink>

        {/* Auth */}
        {!loggedIn ? (
          <>
            <NavLink to="/login" style={link}>
              Login
            </NavLink>

            <NavLink to="/signup" style={signupBtn}>
              Signup
            </NavLink>
          </>
        ) : (
          <>
            <span style={userStyle}>
              👤 {user?.email}
            </span>

            <button onClick={handleLogout} style={logoutBtn}>
              Logout
            </button>
          </>
        )}

      </div>
    </nav>
  );
}

/* 🎨 STYLES */

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 30px",
  background: "linear-gradient(90deg, #ff6a00, #ff007a)",
  color: "white",
  position: "sticky",
  top: 0,
  zIndex: 1000,
  boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
};

const logo = {
  textDecoration: "none",
  color: "white",
  fontWeight: "bold",
  fontSize: "20px"
};

const links = {
  display: "flex",
  alignItems: "center",
  gap: "18px"
};

const link = {
  textDecoration: "none",
  color: "white",
  fontWeight: "500",
  position: "relative"
};

const badge = {
  marginLeft: "5px",
  background: "red",
  borderRadius: "50%",
  padding: "2px 6px",
  fontSize: "12px",
  color: "white"
};

const signupBtn = {
  textDecoration: "none",
  padding: "6px 12px",
  borderRadius: "8px",
  background: "white",
  color: "#ff007a",
  fontWeight: "bold"
};

const logoutBtn = {
  padding: "6px 14px",
  borderRadius: "8px",
  border: "none",
  background: "#222",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold"
};

const userStyle = {
  fontSize: "14px",
  fontWeight: "500"
};

export default Navbar;