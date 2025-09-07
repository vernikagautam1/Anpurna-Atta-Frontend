import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    showCart: false,
    showCheckout: false,
  },
  reducers: {
    toggleCart: (state) => { state.showCart = !state.showCart; },
    toggleCheckout: (state) => { state.showCheckout = !state.showCheckout; },
    closeAll: (state) => { state.showCart = false; state.showCheckout = false; },
  },
});

export const { toggleCart, toggleCheckout, closeAll } = uiSlice.actions;
export default uiSlice.reducer;
