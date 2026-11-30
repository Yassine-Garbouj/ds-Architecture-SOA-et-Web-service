// Arrondi à 2 décimales
export const addDecimals = (num) => {
  return (Math.round(num * 100) / 100).toFixed(2);
};

// Recalcule les prix du panier et le sauvegarde dans le localStorage
export const updateCart = (state) => {
  // Prix des articles
  state.itemsPrice = addDecimals(
    state.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
  );

  // Livraison : gratuite au-dessus de 100 $, sinon 10 $
  state.shippingPrice = addDecimals(state.itemsPrice > 100 ? 0 : 10);

  // Taxe : 15 %
  state.taxPrice = addDecimals(Number((0.15 * state.itemsPrice).toFixed(2)));

  // Prix total
  state.totalPrice = (
    Number(state.itemsPrice) +
    Number(state.shippingPrice) +
    Number(state.taxPrice)
  ).toFixed(2);

  localStorage.setItem("cart", JSON.stringify(state));

  return state;
};
