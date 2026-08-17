import { configureStore } from '@reduxjs/toolkit';
import menuReducer from './slices/menuSlice';
import cartReducer from './slices/cartSlice';
import reservationReducer from './slices/reservationSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    menu: menuReducer,
    cart: cartReducer,
    reservation: reservationReducer,
    ui: uiReducer
  }
});
