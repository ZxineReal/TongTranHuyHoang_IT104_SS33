import React from "react";
import CartList from "./CartList";
import { useAppSelector } from "../hooks/useRedux";

export default function Cart() {
  const cart = useAppSelector((state) => state.cart.cart);
  const totalItems = cart.length;
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="flex flex-col gap-4">
      <div className="w-full">
        <p className="p-3 bg-red-200 text-red-600 text-lg font-semibold">Giỏ hàng của bạn</p>
      </div>
      {cart.length === 0 ? (
        <p className="text-center text-gray-600">Giỏ hàng của bạn trống</p>
      ) : (
        <>
          <div>
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b bg-gray-100">
                  <th className="p-3">STT</th>
                  <th className="p-3">Tên sản phẩm</th>
                  <th className="p-3">Giá</th>
                  <th className="p-3">Số lượng</th>
                  <th className="p-3">Hành động</th>
                </tr>
              </thead>
              <tbody className="text-center">
                <CartList />
              </tbody>
            </table>
          </div>
          <div className="p-3">
            <p className="text-gray-800">
              Có <span className="font-bold">{totalItems}</span> sản phẩm trong giỏ hàng của bạn
            </p>
            <p className="text-gray-800 font-semibold">
              Tổng cộng: <span className="text-green-600">${totalPrice.toFixed(2)} USD</span>
            </p>
          </div>
        </>
      )}
    </div>
  );
}