import React from "react";
import { Route, Routes } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Home } from "./Home";
import Sandals from "./sandals";
import Shoes from "./shoes";
import Floaters from "./floaters";
import Tshirts from "./tshirts";
import Shirts from "./shirts";
import Jeans from "./jeans";
import "./App.css";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sandals" element={<Sandals />} />
        <Route path="/shoes" element={<Shoes />} />
        <Route path="/floaters" element={<Floaters />} />
        <Route path="/tshirts" element={<Tshirts />} />
        <Route path="/shirts" element={<Shirts />} />
        <Route path="/jeans" element={<Jeans />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}
