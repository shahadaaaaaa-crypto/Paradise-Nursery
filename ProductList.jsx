
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";

const products = [
  {
    id: 1,
    name: "Snake Plant",
    price: 25,
    category: "Air Purifying Plants",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400"
  },
  {
    id: 2,
    name: "Peace Lily",
    price: 30,
    category: "Air Purifying Plants",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=401"
  },
  {
    id: 3,
    name: "Spider Plant",
    price: 20,
    category: "Air Purifying Plants",
    image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400"
  },
  {
    id: 4,
    name: "Areca Palm",
    price: 35,
    category: "Air Purifying Plants",
    image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=400"
  },
  {
    id: 5,
    name: "Aloe Vera",
    price: 22,
    category: "Air Purifying Plants",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400"
  },
  {
    id: 6,
    name: "Rubber Plant",
    price: 40,
    category: "Air Purifying Plants",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400"
  },
  {
    id: 7,
    name: "Monstera",
    price: 45,
    category: "Decorative Plants",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400"
  },
  {
    id: 8,
    name: "Fiddle Leaf Fig",
    price: 55,
    category: "Decorative Plants",
    image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=400"
  },
  {
    id: 9,
    name: "Calathea",
    price: 38,
    category: "Decorative Plants",
    image: "https://images.unsplash.com/photo-1597055181300-a8b3be4e9bfc?w=400"
  },
  {
    id: 10,
    name: "Philodendron",
    price: 32,
    category: "Decorative Plants",
    image: "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=400"
  },
  {
    id: 11,
    name: "Chinese Evergreen",
    price: 28,
    category: "Decorative Plants",
    image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b0b?w=400"
  },
  {
    id: 12,
    name: "Bird of Paradise",
    price: 60,
    category: "Decorative Plants",
    image: "https://images.unsplash.com/photo-1597055181300-a8b3be4e9bfc?w=401"
  },
  {
    id: 13,
    name: "Jade Plant",
    price: 18,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=401"
  },
  {
    id: 14,
    name: "Echeveria",
    price: 15,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400"
  },
  {
    id: 15,
    name: "Haworthia",
    price: 17,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400"
  },
  {
    id: 16,
    name: "String of Pearls",
    price: 24,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=402"
  },
  {
    id: 17,
    name: "Zebra Plant",
    price: 21,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400"
  },
  {
    id: 18,
    name: "Burro's Tail",
    price: 26,
    category: "Succulents",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=401"
  }
];

function ProductList() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const categories = [
    "Air Purifying Plants",
    "Decorative Plants",
    "Succulents"
  ];

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
  };

  return (
    <div style={styles.page}>
      <nav style={styles.navbar}>
        <h2>Paradise Nursery</h2>

        <div style={styles.navLinks}>
          <a href="/">Home</a>
          <a href="/plants">Plants</a>
          <a href="/cart">
            🛒 Cart ({cartCount})
          </a>
        </div>
      </nav>

      <header style={styles.header}>
        <h1>Our Houseplants</h1>
        <p>
          Discover beautiful plants and bring nature
          into your home.
        </p>
      </header>

      {categories.map((category) => (
        <section key={category} style={styles.section}>
          <h2 style={styles.categoryTitle}>
            {category}
          </h2>

          <div style={styles.grid}>
            {products
              .filter((product) => product.category === category)
              .map((product) => {
                const isAdded = cartItems.some(
                  (item) => item.id === product.id
                );

                return (
                  <div key={product.id} style={styles.card}>
                    <img
                      src={product.image}
                      alt={product.name}
                      style={styles.image}
                    />

                    <h3>{product.name}</h3>

                    <p style={styles.price}>
                      ${product.price.toFixed(2)}
                    </p>

                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={isAdded}
                      style={{
                        ...styles.button,
                        backgroundColor: isAdded
                          ? "#999"
                          : "#2e7d32"
                      }}
                    >
                      {isAdded ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f5f8f2",
    minHeight: "100vh",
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
  navLinks: {
    display: "flex",
    gap: "22px"
  },
  header: {
    textAlign: "center",
    padding: "35px 15px"
  },
  section: {
    padding: "20px 5%"
  },
  categoryTitle: {
    borderBottom: "2px solid #8aaf83",
    paddingBottom: "10px",
    marginBottom: "20px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "22px"
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "15px",
    textAlign: "center",
    boxShadow: "0 3px 10px rgba(0,0,0,0.08)"
  },
  image: {
    width: "100%",
    height: "170px",
    objectFit: "cover",
    borderRadius: "8px"
  },
  price: {
    fontWeight: "bold",
    color: "#2e7d32",
    margin: "12px"
  },
  button: {
    color: "white",
    border: "none",
    padding: "11px 18px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default ProductList;
