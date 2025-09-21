import { combineReducers } from "redux";
import { productReducer } from "./items.reducer";
import { cartReducer } from "./cart.reducer";
import type { Product } from "../interfaces/product.interface";

export interface RootState {
  products: Product[];
  cart: {
    cart: Product[];
    showAlert: boolean;
  };
}

export const rootReducer = combineReducers({
  products: productReducer,
  cart: cartReducer,
});