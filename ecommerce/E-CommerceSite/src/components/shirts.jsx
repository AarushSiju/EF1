import React from "react";
import { ProductPage } from "./ProductPage";
import { collections } from "./productData";

export default function Shirts() {
  return <ProductPage collection={collections.shirts} />;
}
