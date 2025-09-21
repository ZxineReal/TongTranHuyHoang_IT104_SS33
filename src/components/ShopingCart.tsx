import React, { Component } from "react";
import ProductList from "./ProductList";
import Cart from "./Cart";
import CartAlert from "./CartAlert";

class ErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return <h1>Có lỗi xảy ra. Vui lòng thử lại.</h1>;
    return this.props.children;
  }
}

export default function ShoppingCart() {
  return (
    <div className="container mx-auto flex gap-4 p-5">
      <div className="w-1/2 p-5 shadow-md bg-white rounded-lg">
        <ProductList />
      </div>
      <div className="w-1/2 p-5 shadow-md bg-white rounded-lg">
        <Cart />
        <ErrorBoundary>
          <CartAlert />
        </ErrorBoundary>
      </div>
    </div>
  );
}