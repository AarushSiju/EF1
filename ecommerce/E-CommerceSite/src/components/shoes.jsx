import React from "react";
import { ProductPage } from "./ProductPage";
import { collections } from "./productData";

export default function Shoes() {
  return <ProductPage collection={collections.shoes} />;
}
