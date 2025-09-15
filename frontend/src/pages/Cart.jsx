function Cart() {
  return (
    <div style={styles.container}>
      <h1>Your Shopping Cart</h1>
      <p>No items yet!</p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
  },
};

export default Cart;
