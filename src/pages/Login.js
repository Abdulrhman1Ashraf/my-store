import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      console.log(data);

      if (res.ok) {

        // ✅ Save token
        localStorage.setItem("token", data.token);

        // ✅ Save user
        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );

        alert("Login successful!");

        navigate("/dashboard");

      } else {
        alert(data.message);
      }

    } catch (error) {
      console.log(error);
      alert("Server error");
    }
  };

  return (
    <div style={container}>
      <h2>Login</h2>

      <form onSubmit={handleLogin} style={form}>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={input}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
          required
        />

        <button type="submit" style={button}>
          Login
        </button>

      </form>
    </div>
  );
};

const container = {
  padding: "40px",
  textAlign: "center",
};

const form = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
  width: "300px",
  margin: "auto",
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

export default Login;