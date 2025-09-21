import React from "react";
import type { Product } from "../assets/interfaces/product.interface";
import { useAppDispatch } from "../hooks/useRedux";

type ProductTypes = {
  product: Product;
};

export default function ProductItem({ product }: ProductTypes) {
  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  return (
    <div className="flex p-3 shadow-md rounded-lg bg-white">
      <div>
        <img
          className="shadow-lg rounded-md hover:scale-105 transition-transform"
          style={{ width: "200px", height: "100px", objectFit: "cover" }}
          src={product.imageUrl}
          alt={product.name}
        />
      </div>
      <div className="flex justify-between w-full ml-3 p-3">
        <div>
          <p className="font-semibold text-lg">{product.name}</p>
          <p className="text-gray-600">{product.description}</p>
        </div>
        <div className="flex flex-col justify-between items-end">
          <p className="border px-3 py-1 rounded text-center text-gray-700">
            Tồn kho: {product.quantity}
          </p>
          <p
            onClick={handleAddToCart}
            className="bg-orange-500 px-3 py-1 text-white text-center rounded cursor-pointer hover:bg-orange-400 transition-colors"
          >
            ${product.price} USD
          </p>
        </div>
      </div>
    </div>
  );
}