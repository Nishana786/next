import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './Slice/cartSlice';
import authReducer from './Slice/authSlice';
import searchReducer from './Slice/searchSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth :authReducer,
    search :searchReducer,
  },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
