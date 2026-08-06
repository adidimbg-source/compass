import { Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import SelectInventoryPage from "./pages/SelectInventoryPage";
import InventoryPage from "./pages/InventoryPage";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<LoginPage />}
      />

      <Route
        path="/inventory-select"
        element={<SelectInventoryPage />}
      />

      <Route
        path="/inventory"
        element={<InventoryPage />}
      />
    </Routes>
  );
}

export default App;