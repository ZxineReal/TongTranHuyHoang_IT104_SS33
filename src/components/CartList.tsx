import React from "react";
import CartItem from "./CartItem";
import { useAppSelector } from "../hooks/useRedux";

export default function CartList() {
  const cart = useAppSelector((state) => state.cart.cart);

  return (
    <>
      {cart.map((p) => (
        <CartItem product={p} key={p.id} />
      ))}
    </>
  );
}