import React from "react";
import { ProductPage } from "./ProductPage";
import { collections } from "./productData";

export default function Tshirts() {
  return <ProductPage collection={collections.tshirts} />;
}
