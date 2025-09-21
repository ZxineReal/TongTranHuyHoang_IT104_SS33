import type { Product } from "../interfaces/product.interface";

export const products: Product[] = [
  {
    imageUrl:
      "https://pizza4ps.com/wp-content/uploads/2024/04/BYO_Garlic-Shrimp-Pizza-1-360x360.jpg",
    id: 1,
    name: "Pizza Tôm Tỏi",
    description: "Pizza thơm ngon với tôm tỏi và thảo mộc tươi.",
    price: 30,
    quantity: 30,
  },
  {
    imageUrl:
      "https://junger.vn/medias/jungerb/images/hamburger-thit-heo-nuong.jpg",
    id: 2,
    name: "Hamburger Heo Nướng",
    description: "Hamburger với thịt heo nướng ngon ngọt và rau tươi.",
    price: 20,
    quantity: 30,
  },
  {
    imageUrl:
      "https://cdn-i2.congthuong.vn/stores/news_dataimages/2024/032024/16/09/top-1-mon-sandwich-ngon-nhat-the-gioi-goi-ten-banh-my-viet-nam1710498007-182420240316092132.jpg?rt=20240316092204",
    id: 3,
    name: "Bánh Mì Việt Nam",
    description: "Bánh mì truyền thống Việt Nam với pate và rau củ ngâm.",
    price: 10,
    quantity: 30,
  },
];

export const productReducer = (state = products) => {
  return state;
};