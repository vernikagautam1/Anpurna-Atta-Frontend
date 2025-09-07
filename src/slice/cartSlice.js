import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addProduct: (state, action) => {
      const existing = state.find(
        (item) => String(item._id) === String(action.payload)
      );
      if (existing) {
        existing.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },

    removeProduct: (state, action) => {
      const existing = state.find(
        (item) => String(item._id) === String(action.payload)
      );
      if (existing) {
        if (existing.quantity > 1) {
          existing.quantity -= 1;
        } else {
          return state.filter(
            (item) => String(item._id) !== String(action.payload)
          );
        }
      }
    },
    removeProductFromCart: (state, action) => {
      return state.filter(
        (item) => String(item._id) !== String(action.payload)
      );
    },
    clearCart: () => [],
  },
});

export const { addProduct, removeProduct, clearCart, removeProductFromCart } =
  cartSlice.actions;
export default cartSlice.reducer;
