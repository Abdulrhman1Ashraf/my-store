import { useNavigate } from "react-router-dom";

function Cart({ cart, setCart }) {
  const navigate = useNavigate();

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container">
      <h2>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <div style={emptyStyle}>
          <h3>Your cart is empty</h3>
          <p>Start adding products</p>
        </div>
      ) : (
        <>
          <div style={gridStyle}>
            {cart.map((item, index) => (
              <div key={index} style={cardStyle}>
                <img src={item.image} alt={item.name} style={imgStyle} />
                <h3>{item.name}</h3>
                <p>${item.price}</p>

                <button
                  onClick={() => removeFromCart(index)}
                  style={removeBtn}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div style={totalBox}>
            <h3>Total: ${total}</h3>

            <button
              style={checkoutBtn}
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/* styles */
const emptyStyle = {
  textAlign: "center",
  marginTop: "40px"
};

const gridStyle = {
  display: "flex",
  gap: "20px",
  flexWrap: "wrap",
  justifyContent: "center"
};

const cardStyle = {
  width: "220px",
  padding: "15px",
  background: "white",
  borderRadius: "10px",
  textAlign: "center"
};

const imgStyle = {
  width: "100%",
  height: "150px",
  objectFit: "cover"
};

const removeBtn = {
  marginTop: "10px",
  background: "red",
  color: "white",
  border: "none",
  padding: "8px"
};

const totalBox = {
  marginTop: "30px",
  textAlign: "center"
};

const checkoutBtn = {
  padding: "12px",
  background: "green",
  color: "white",
  border: "none"
};

export default Cart;