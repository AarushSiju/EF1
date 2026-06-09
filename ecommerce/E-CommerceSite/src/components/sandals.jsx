import React from "react";
import { ProductPage } from "./ProductPage";
import { collections } from "./productData";

export default function Sandals() {
  return <ProductPage collection={collections.sandals} />;
}
