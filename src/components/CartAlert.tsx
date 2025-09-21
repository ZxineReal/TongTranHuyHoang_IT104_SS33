import React, { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "../hooks/useRedux";

export default function CartAlert() {
  const dispatch = useAppDispatch();
  const showAlert = useAppSelector((state) => state.cart.showAlert);

  useEffect(() => {
    if (showAlert) {
      const timer = setTimeout(() => {
        dispatch({ type: "HIDE_ALERT" });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showAlert, dispatch]); 

  if (!showAlert) return null;

  return (
    <div className="p-3">
      <p className="bg-green-200 text-green-800 p-2 rounded text-center">
        Thêm vào giỏ hàng thành công
      </p>
    </div>
  );
}