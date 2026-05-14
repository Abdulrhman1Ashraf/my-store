function About() {
  return (
    <div className="container">
      <h2>About Us</h2>

      <p style={{ maxWidth: "700px", margin: "20px auto", color: "#555" }}>
        Welcome to Abdulrhman's Store. Your destination for stylish
        and affordable products. Our goal is to provide high quality items
        with a smooth and enjoyable shopping experience. 
      </p>

      <p style={{ maxWidth: "700px", margin: "20px auto", color: "#555" }}>
        This project demonstrates a modern e-commerce website built using
        React, featuring product browsing, cart functionality, and user
        authentication pages.
        Done by Abulrhman Seddik 20210001056
      </p>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          background: "rgba(255,255,255,0.8)",
          borderRadius: "12px",
          maxWidth: "600px",
          marginLeft: "auto",
          marginRight: "auto",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
        }}
      >
        <h3>Our Mission</h3>
        <p style={{ color: "#444" }}>
          To make online shopping simple, fast, and enjoyable for everyone.

          um.. gaining good marks as well :)
        </p>
      </div>
    </div>
  );
}

export default About;