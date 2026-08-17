import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [
      {
        id: 'b1',
        name: 'The Classic Stack',
        price: 549,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
        options: 'Double Patty, Aged Cheddar'
      },
      {
        id: 'side2',
        name: 'Truffle Parmesan Fries',
        price: 279,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=80',
        options: 'White Truffle Oil'
      }
    ],
    isCartOpen: false,
    isCheckoutModalOpen: false,
    orderSuccess: false
  },
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existingItem = state.items.find((i) => i.id === item.id);
      if (existingItem) {
        existingItem.quantity += item.quantity || 1;
      } else {
        state.items.push({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity || 1,
          image: item.image,
          options: item.tag || 'Handcrafted'
        });
      }
      state.isCartOpen = true;
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((i) => i.id !== id);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const existingItem = state.items.find((i) => i.id === id);
      if (existingItem) {
        if (quantity <= 0) {
          state.items = state.items.filter((i) => i.id !== id);
        } else {
          existingItem.quantity = quantity;
        }
      }
    },
    toggleCart: (state) => {
      state.isCartOpen = !state.isCartOpen;
    },
    setCartOpen: (state, action) => {
      state.isCartOpen = action.payload;
    },
    setCheckoutModalOpen: (state, action) => {
      state.isCheckoutModalOpen = action.payload;
    },
    completeOrder: (state) => {
      state.items = [];
      state.isCheckoutModalOpen = false;
      state.orderSuccess = true;
    },
    resetOrderSuccess: (state) => {
      state.orderSuccess = false;
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  toggleCart,
  setCartOpen,
  setCheckoutModalOpen,
  completeOrder,
  resetOrderSuccess
} = cartSlice.actions;

export default cartSlice.reducer;
