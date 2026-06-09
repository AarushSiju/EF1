import React from "react";
import { ProductPage } from "./ProductPage";
import { collections } from "./productData";

export default function Floaters() {
  return <ProductPage collection={collections.floaters} />;
}
