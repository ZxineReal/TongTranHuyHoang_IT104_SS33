import type { JSX } from "react/jsx-runtime";
import { Product } from "../interfaces/product.interface";

interface CartState {
  map(arg0: (p: any) => JSX.Element): unknown;
  cart: Product[];
  showAlert: boolean;
}

const initialState: CartState = {
  cart: [],
  showAlert: false,
};

interface AddToCartAction {
  type: "ADD_TO_CART";
  payload: Product;
}

interface DeleteFromCartAction {
  type: "DELETE_FROM_CART";
  payload: number;
}

interface UpdateQuantityAction {
  type: "UPDATE_QUANTITY";
  payload: { id: number; newQuantity: number };
}

interface ShowAlertAction {
  type: "SHOW_ALERT";
}

interface HideAlertAction {
  type: "HIDE_ALERT";
}

type CartAction =
  | AddToCartAction
  | DeleteFromCartAction
  | UpdateQuantityAction
  | ShowAlertAction
  | HideAlertAction;

export const cartReducer = (state = initialState, action: CartAction): CartState => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const productToAdd = action.payload;
      const existingProduct = state.cart.find((p) => p.id === productToAdd.id);

      if (existingProduct) {
        const newQuantity = existingProduct.quantity + 1;
        if (newQuantity > productToAdd.quantity) {
          return { ...state, showAlert: true };
        }
        return {
          ...state,
          cart: state.cart.map((p) =>
            p.id === productToAdd.id ? { ...p, quantity: newQuantity } : p
          ),
          showAlert: true,
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, { ...productToAdd, quantity: 1 }],
          showAlert: true,
        };
      }
    }

    case "DELETE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((p) => p.id !== action.payload),
      };

    case "UPDATE_QUANTITY": {
      const { id, newQuantity } = action.payload;
      return {
        ...state,
        cart: state.cart.map((p) =>
          p.id === id ? { ...p, quantity: newQuantity } : p
        ),
      };
    }

    case "SHOW_ALERT":
      return { ...state, showAlert: true };

    case "HIDE_ALERT":
      return { ...state, showAlert: false };

    default:
      return state;
  }
};