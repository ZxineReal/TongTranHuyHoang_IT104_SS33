import React from "react";
import type { Product } from "../assets/interfaces/product.interface";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";

type CartItemsTypes = {
  product: Product;
};

export default function CartItem({ product }: CartItemsTypes) {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products);
  const stockProduct = products.find((p) => p.id === product.id);
  const maxQuantity = stockProduct ? stockProduct.quantity : Infinity;

  const handleDelete = () => {
    dispatch({ type: "DELETE_FROM_CART", payload: product.id });
  };

  const handleUpdateQuantity = (newQuantity: number) => {
    if (newQuantity <= 0) {
      handleDelete();
      return;
    }
    if (newQuantity > maxQuantity) {
      alert(`Không thể vượt quá số lượng tồn kho: ${maxQuantity}`);
      return;
    }
    dispatch({ type: "UPDATE_QUANTITY", payload: { id: product.id, newQuantity } });
  };

  return (
    <tr className="border-b">
      <td className="p-3">{product.id}</td>
      <td className="p-3">{product.name}</td>
      <td className="p-3">${product.price}</td>
      <td className="p-3">
        <button
          className="bg-gray-300 px-2 py-1 rounded-l hover:bg-gray-400"
          onClick={() => handleUpdateQuantity(product.quantity - 1)}
        >
          -
        </button>
        <span className="px-3">{product.quantity}</span>
        <button
          className="bg-gray-300 px-2 py-1 rounded-r hover:bg-gray-400"
          onClick={() => handleUpdateQuantity(product.quantity + 1)}
        >
          +
        </button>
      </td>
      <td className="p-3 flex justify-center">
        <button
          className="bg-red-400 text-white px-2 py-1 rounded hover:bg-red-500"
          onClick={handleDelete}
        >
          Xóa
        </button>
      </td>
    </tr>
  );
}