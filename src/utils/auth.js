// src/utils/auth.js

export const signupUser = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
};

export const loginUser = (email, password) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return false;

  return user.email === email && user.password === password;
};

export const logoutUser = () => {
  localStorage.removeItem("isLoggedIn");
};

export const isAuthenticated = () => {
  return localStorage.getItem("isLoggedIn") === "true";
};