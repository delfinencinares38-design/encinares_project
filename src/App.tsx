import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import ProductSelection from "./ProductSelection";
import AddOnsSelection from "./Adds-On";
import Meals from "./Meals";

export interface Item {
  name: string;
  unitCost: number;
  quantity: number;
  totalCost: number;
}
  
const App: React.FC = () => {
  const [selectedItems, setSelectedItems] = useState<Item[]>([]);

  return (
    <Router>
      <Routes>
        {/* Landing Page Route */}
        <Route path="/" element={<LandingPage />} />

        {/* Product (Venue) Selection Page */}
        <Route
          path="/products"
          element={
            <ProductSelection
              selectedItems={selectedItems}
              setSelectedItems={setSelectedItems}
            />
          }
        />

        {/* Add-ons Page */}
        <Route
          path="/addons"
          element={
            <AddOnsSelection
              selectedItems={selectedItems}
              setSelectedItems={setSelectedItems}
            />
          }
        />

        {/* Meals Page */}
        <Route
          path="/meals"
          element={
            <Meals
              selectedItems={selectedItems}
              setSelectedItems={setSelectedItems}
            />
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
