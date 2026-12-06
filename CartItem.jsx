
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeItem,
  updateQuantity
} from "./CartSlice";

function CartItem() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const increaseQuantity = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1
      })
    );
  };

  const decreaseQuantity = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity - 1
      })
    );
  };

  const handleDelete = (id) => {
    dispatch(removeItem(id));
  };

  return (
    <div style={styles.page}>
      <nav style={styles.navbar}>
        <h2>Paradise Nursery</h2>

        <div style={styles.links}>
          <a href="/">Home</a>
          <a href="/plants">Plants</a>
          <a href="/cart">Cart ({totalItems})</a>
        </div>
      </nav>

      <div style={styles.container}>
        <h1>Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div style={styles.empty}>
            <h2>Your cart is empty</h2>
            <p>Discover our beautiful houseplants!</p>
            <a href="/plants" style={styles.continueButton}>
              Continue Shopping
            </a>
          </div>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.id} style={styles.item}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={styles.image}
                />

                <div style={styles.details}>
                  <h3>{item.name}</h3>

                  <p>
                    Unit Price: ${item.price.toFixed(2)}
                  </p>

                  <p>
                    Subtotal: $
                    {(item.price * item.quantity).toFixed(2)}
                  </p>

                  <div style={styles.quantity}>
                    <button
                      onClick={() => decreaseQuantity(item)}
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item)}
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => handleDelete(item.id)}
                    style={styles.deleteButton}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            <div style={styles.summary}>
              <h2>
                Total Items: {totalItems}
              </h2>

              <h2>
                Total Amount: ${totalAmount.toFixed(2)}
              </h2>

              <button
                style={styles.checkoutButton}
                onClick={() => alert("Coming Soon!")}
              >
                Checkout
              </button>

              <a
                href="/plants"
                style={styles.continueButton}
              >
                Continue Shopping
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f5f8f2",
    fontFamily: "Arial, sans-serif",
    color: "#263b2b"
  },
  navbar: {
    backgroundColor: "#245c36",
    color: "white",
    padding: "18px 5%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px"
  },
  links: {
    display: "flex",
    gap: "22px"
  },
  container: {
    maxWidth: "950px",
    margin: "30px auto",
    padding: "20px"
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: "25px",
    backgroundColor: "white",
    padding: "20px",
    marginBottom: "18px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
    flexWrap: "wrap"
  },
  image: {
    width: "150px",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px"
  },
  details: {
    flex: 1
  },
  quantity: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    margin: "12px 0"
  },
  deleteButton: {
    backgroundColor: "#c62828",
    color: "white",
    border: "none",
    padding: "9px 18px",
    borderRadius: "5px",
    cursor: "pointer"
  },
  summary: {
    textAlign: "right",
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    marginTop: "25px"
  },
  checkoutButton: {
    backgroundColor: "#2e7d32",
    color: "white",
    border: "none",
    padding: "12px 25px",
    borderRadius: "6px",
    cursor: "pointer",
    margin: "10px"
  },
  continueButton: {
    display: "inline-block",
    backgroundColor: "#e8f0e5",
    color: "#245c36",
    padding: "12px 20px",
    borderRadius: "6px",
    textDecoration: "none",
    margin: "10px"
  },
  empty: {
    textAlign: "center",
    padding: "60px 20px"
  }
};

export default CartItem;
