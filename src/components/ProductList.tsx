import React from "react";
import { useAppSelector } from "../hooks/useRedux";
import ProductItem from "./ProductItem";

export default function ProductList() {
  const productList = useAppSelector((state) => state.products);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="bg-blue-400 p-3 text-white text-lg font-semibold rounded-t">
          Danh sách sản phẩm
        </p>
      </div>
      <div className="flex flex-col gap-3">
        {productList.map((p) => (
          <ProductItem product={p} key={p.id} />
        ))}
      </div>
    </div>
  );
}