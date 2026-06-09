import React from "react";
import { ProductPage } from "./ProductPage";
import { collections } from "./productData";

export default function Jeans() {
  return <ProductPage collection={collections.jeans} />;
}
