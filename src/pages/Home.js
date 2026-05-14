import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <h1 className="hero-title">Welcome to your favourite store!</h1>

      <p className="hero-sub">
        Shop smarter Shop faster Shop better...
        with Abdulrhman ;)

      </p>

      <div style={{ marginTop: "30px" }}>
        <Link to="/products">
          <button style={{ width: "220px" }}>
            Explore Products
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;