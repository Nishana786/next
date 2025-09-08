import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartState {
  items: Product[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
  const existingItem = state.items.find(item => item.id === action.payload.id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.items.push({ ...action.payload, quantity: 1 });
  }
},
incrementQuantity: (state, action: PayloadAction<number>) => {
  const item = state.items.find(i => i.id === action.payload);
  if (item) item.quantity += 1;
},
decrementQuantity: (state, action: PayloadAction<number>) => {
  const item = state.items.find(i => i.id === action.payload);
  if (item && item.quantity > 1) {
    item.quantity -= 1;
  }
},
removeFromCart: (state, action: PayloadAction<number>) => {
  state.items = state.items.filter(item => item.id !== action.payload);
},

  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
} = cartSlice.actions;
export default cartSlice.reducer;
